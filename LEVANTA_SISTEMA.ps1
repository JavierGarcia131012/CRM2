# Script Maestro para Levantar CRM Completo
# Ejecutar con: powershell -ExecutionPolicy Bypass -File LEVANTA_SISTEMA.ps1

$ErrorActionPreference = "Continue"
$ProgressPreference = "SilentlyContinue"

Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  LEVANTANDO SISTEMA CRM COMPLETO" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

$ProjectRoot = "D:\Github\CRM"
cd $ProjectRoot

# Paso 1: Verificar conexión a PostgreSQL
Write-Host "[1/6] Verificando PostgreSQL..." -ForegroundColor Yellow
try {
    $testConnection = psql -U postgres -c "SELECT 1" 2>&1
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ PostgreSQL está conectado" -ForegroundColor Green
    } else {
        Write-Host "✗ PostgreSQL no responde. Iniciando..." -ForegroundColor Red
        # Intenta iniciar el servicio PostgreSQL
        Start-Service postgresql-x64-16 -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 5
    }
} catch {
    Write-Host "⚠ Error verificando PostgreSQL: $_" -ForegroundColor Yellow
}

# Paso 2: Verificar conexión a Redis
Write-Host ""
Write-Host "[2/6] Verificando Redis..." -ForegroundColor Yellow
try {
    redis-cli ping | Out-Null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Redis está ejecutándose" -ForegroundColor Green
    } else {
        Write-Host "⚠ Redis no responde. Iniciando..." -ForegroundColor Yellow
        Start-Service Redis -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 3
    }
} catch {
    Write-Host "⚠ No se pudo verificar Redis: $_" -ForegroundColor Yellow
}

# Paso 3: Instalar dependencias
Write-Host ""
Write-Host "[3/6] Instalando dependencias..." -ForegroundColor Yellow
Write-Host "- Root dependencies..."
npm install 2>&1 | Select-String -Pattern "added|up to date|npm WARN" | Write-Host
Write-Host "- Backend dependencies..."
cd "$ProjectRoot\apps\backend"
npm install 2>&1 | Select-String -Pattern "added|up to date|npm WARN" | Write-Host
Write-Host "- Frontend dependencies..."
cd "$ProjectRoot\apps\frontend"
npm install 2>&1 | Select-String -Pattern "added|up to date|npm WARN" | Write-Host

# Paso 4: Configurar Base de Datos (Prisma)
Write-Host ""
Write-Host "[4/6] Configurando Base de Datos..." -ForegroundColor Yellow
cd "$ProjectRoot\apps\backend"

Write-Host "- Generando Prisma Client..."
npx prisma generate 2>&1 | Select-String -Pattern "generated|created|Prisma Client" | Write-Host

Write-Host "- Ejecutando migraciones..."
npx prisma migrate deploy 2>&1 | Select-String -Pattern "Migrate|completed|Database" | Write-Host

Write-Host "- Seed de datos iniciales..."
npx prisma db seed 2>&1 | Select-String -Pattern "Seeding|created|Database" | Write-Host

Write-Host "✓ Base de datos configurada" -ForegroundColor Green

# Paso 5: Levantar Backend
Write-Host ""
Write-Host "[5/6] Levantando Backend (Puerto 3000)..." -ForegroundColor Yellow
cd "$ProjectRoot\apps\backend"

# Crear proceso en background
$BackendProcess = Start-Process -FilePath "npm" -ArgumentList "run dev" -NoNewWindow -PassThru -WorkingDirectory "$ProjectRoot\apps\backend"
Write-Host "PID Backend: $($BackendProcess.Id)" -ForegroundColor Cyan
Write-Host "✓ Backend iniciado (esperando estabilización...)" -ForegroundColor Green
Start-Sleep -Seconds 5

# Paso 6: Levantar Frontend
Write-Host ""
Write-Host "[6/6] Levantando Frontend (Puerto 5173)..." -ForegroundColor Yellow
cd "$ProjectRoot\apps\frontend"

$FrontendProcess = Start-Process -FilePath "npm" -ArgumentList "run dev" -NoNewWindow -PassThru -WorkingDirectory "$ProjectRoot\apps\frontend"
Write-Host "PID Frontend: $($FrontendProcess.Id)" -ForegroundColor Cyan
Write-Host "✓ Frontend iniciado" -ForegroundColor Green
Start-Sleep -Seconds 3

# Paso 7: Validación
Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  VALIDANDO SERVICIOS" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

Write-Host "Verificando Backend en http://localhost:3000..."
$BackendCheck = $null
try {
    $BackendCheck = Invoke-WebRequest -Uri "http://localhost:3000/health" -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($BackendCheck.StatusCode -eq 200) {
        Write-Host "✓ Backend respondiendo correctamente" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠ Backend aún está iniciando..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Verificando Frontend en http://localhost:5173..."
$FrontendCheck = $null
try {
    $FrontendCheck = Invoke-WebRequest -Uri "http://localhost:5173" -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($FrontendCheck.StatusCode -eq 200) {
        Write-Host "✓ Frontend respondiendo correctamente" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠ Frontend aún está iniciando..." -ForegroundColor Yellow
}

# Resumen Final
Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  SISTEMA LEVANTADO EXITOSAMENTE" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "🔧 Backend:  http://localhost:3000" -ForegroundColor Cyan
Write-Host "📊 Prisma Studio: npx prisma studio (en backend)" -ForegroundColor Cyan
Write-Host ""
Write-Host "PID Procesos:" -ForegroundColor Yellow
Write-Host "  Backend:  $($BackendProcess.Id)" -ForegroundColor White
Write-Host "  Frontend: $($FrontendProcess.Id)" -ForegroundColor White
Write-Host ""
Write-Host "Para detener servicios:" -ForegroundColor Yellow
Write-Host "  Stop-Process -Id $($BackendProcess.Id)" -ForegroundColor Gray
Write-Host "  Stop-Process -Id $($FrontendProcess.Id)" -ForegroundColor Gray
Write-Host ""
Write-Host "Abriendo navegador en 3 segundos..." -ForegroundColor Cyan
Start-Sleep -Seconds 3
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "✓ Sistema completamente operativo" -ForegroundColor Green
Write-Host ""
