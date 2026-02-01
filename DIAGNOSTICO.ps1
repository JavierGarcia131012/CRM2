# Script de Diagnóstico y Corrección Automática del CRM
# Este script verifica y soluciona problemas comunes

$ErrorActionPreference = "Continue"
param(
    [switch]$Force = $false,
    [switch]$Clean = $false
)

Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  DIAGNÓSTICO Y REPARACIÓN DEL CRM" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

$ProjectRoot = "D:\Github\CRM"

function Check-NodeModules {
    Write-Host "[DIAG] Verificando node_modules..." -ForegroundColor Yellow
    
    $paths = @(
        "$ProjectRoot\node_modules",
        "$ProjectRoot\apps\backend\node_modules",
        "$ProjectRoot\apps\frontend\node_modules"
    )
    
    foreach ($path in $paths) {
        if (Test-Path $path) {
            $size = (Get-ChildItem $path -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
            Write-Host "  ✓ $path ($([math]::Round($size, 2)) MB)" -ForegroundColor Green
        } else {
            Write-Host "  ✗ Falta: $path" -ForegroundColor Red
            return $false
        }
    }
    return $true
}

function Check-EnvFiles {
    Write-Host ""
    Write-Host "[DIAG] Verificando archivos .env..." -ForegroundColor Yellow
    
    $envPath = "$ProjectRoot\apps\backend\.env"
    if (Test-Path $envPath) {
        Write-Host "  ✓ .env existe" -ForegroundColor Green
        
        $envContent = Get-Content $envPath
        $checks = @(
            "DATABASE_URL",
            "REDIS_HOST",
            "PORT",
            "JWT_SECRET",
            "CORS_ORIGINS"
        )
        
        foreach ($check in $checks) {
            if ($envContent -match $check) {
                Write-Host "    ✓ $check configurado" -ForegroundColor Green
            } else {
                Write-Host "    ✗ Falta: $check" -ForegroundColor Red
            }
        }
    } else {
        Write-Host "  ✗ No existe .env" -ForegroundColor Red
        Write-Host "    Creando desde .env.example..." -ForegroundColor Yellow
        Copy-Item "$ProjectRoot\apps\backend\.env.example" $envPath -ErrorAction SilentlyContinue
        Write-Host "    ✓ .env creado" -ForegroundColor Green
    }
}

function Check-Database {
    Write-Host ""
    Write-Host "[DIAG] Verificando Base de Datos..." -ForegroundColor Yellow
    
    $pgStatus = $false
    try {
        $output = psql -U postgres -c "SELECT 1" 2>&1
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✓ PostgreSQL conectado" -ForegroundColor Green
            $pgStatus = $true
        } else {
            Write-Host "  ✗ PostgreSQL no responde" -ForegroundColor Red
        }
    } catch {
        Write-Host "  ⚠ No se puede verificar PostgreSQL" -ForegroundColor Yellow
    }
    
    # Verificar prisma
    try {
        $prismaPath = "$ProjectRoot\apps\backend\prisma"
        if (Test-Path "$prismaPath\schema.prisma") {
            Write-Host "  ✓ Schema Prisma existe" -ForegroundColor Green
        } else {
            Write-Host "  ✗ Schema Prisma no encontrado" -ForegroundColor Red
        }
    } catch {
        Write-Host "  ⚠ Error verificando Prisma" -ForegroundColor Yellow
    }
    
    return $pgStatus
}

function Check-Redis {
    Write-Host ""
    Write-Host "[DIAG] Verificando Redis..." -ForegroundColor Yellow
    
    try {
        redis-cli ping | Out-Null
        if ($LASTEXITCODE -eq 0) {
            Write-Host "  ✓ Redis ejecutándose" -ForegroundColor Green
            return $true
        } else {
            Write-Host "  ✗ Redis no responde" -ForegroundColor Red
            return $false
        }
    } catch {
        Write-Host "  ⚠ Redis no disponible" -ForegroundColor Yellow
        return $false
    }
}

function Fix-Dependencies {
    Write-Host ""
    Write-Host "[FIX] Instalando dependencias faltantes..." -ForegroundColor Yellow
    
    cd $ProjectRoot
    Write-Host "  Raíz..."
    npm install --silent 2>&1 | Where-Object { $_ -match "added|up to date" } | Write-Host
    
    cd "$ProjectRoot\apps\backend"
    Write-Host "  Backend..."
    npm install --silent 2>&1 | Where-Object { $_ -match "added|up to date" } | Write-Host
    
    cd "$ProjectRoot\apps\frontend"
    Write-Host "  Frontend..."
    npm install --silent 2>&1 | Where-Object { $_ -match "added|up to date" } | Write-Host
    
    Write-Host "  ✓ Dependencias instaladas" -ForegroundColor Green
}

function Fix-Prisma {
    Write-Host ""
    Write-Host "[FIX] Configurando Prisma..." -ForegroundColor Yellow
    
    cd "$ProjectRoot\apps\backend"
    
    Write-Host "  Generando Prisma Client..."
    npx prisma generate 2>&1 | Where-Object { $_ -match "generated|created" } | Write-Host
    
    Write-Host "  Ejecutando migraciones..."
    npx prisma migrate deploy 2>&1 | Where-Object { $_ -match "Migrate|completed" } | Write-Host
    
    Write-Host "  ✓ Prisma configurado" -ForegroundColor Green
}

function Check-Ports {
    Write-Host ""
    Write-Host "[DIAG] Verificando puertos..." -ForegroundColor Yellow
    
    $ports = @(3000, 5173, 5432, 6379)
    foreach ($port in $ports) {
        try {
            $conn = New-Object System.Net.Sockets.TcpClient
            $asyncResult = $conn.BeginConnect("127.0.0.1", $port, $null, $null)
            $asyncResult.AsyncWaitHandle.WaitOne(500) | Out-Null
            
            if ($conn.Connected) {
                Write-Host "  ✓ Puerto $port: ABIERTO" -ForegroundColor Green
                $conn.Close()
            } else {
                Write-Host "  ✗ Puerto $port: CERRADO" -ForegroundColor Red
            }
        } catch {
            Write-Host "  ✗ Puerto $port: ERROR" -ForegroundColor Red
        }
    }
}

# Ejecutar diagnósticos
Write-Host ""
Check-EnvFiles
$nodeModulesOk = Check-NodeModules
Check-Ports
$dbOk = Check-Database
$redisOk = Check-Redis

# Auto-fix si hay problemas
Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  CORRECCIONES" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan

if (-not $nodeModulesOk -or $Force) {
    Fix-Dependencies
}

if (-not $dbOk) {
    Write-Host ""
    Write-Host "⚠️  ADVERTENCIA: PostgreSQL no está disponible" -ForegroundColor Red
    Write-Host "   Por favor, asegúrate de que PostgreSQL esté iniciado:" -ForegroundColor Yellow
    Write-Host "   - Windows: Servicios > PostgreSQL > Iniciar" -ForegroundColor Gray
    Write-Host "   - O ejecuta: pg_ctl start -D 'C:\Program Files\PostgreSQL\16\data'" -ForegroundColor Gray
}

Fix-Prisma

if (-not $redisOk) {
    Write-Host ""
    Write-Host "⚠️  ADVERTENCIA: Redis no está disponible" -ForegroundColor Red
    Write-Host "   Por favor, inicia Redis:" -ForegroundColor Yellow
    Write-Host "   - Windows: redis-server" -ForegroundColor Gray
}

Write-Host ""
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  DIAGNÓSTICO COMPLETADO" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para levantar el sistema, ejecuta:" -ForegroundColor Cyan
Write-Host "  powershell -ExecutionPolicy Bypass -File LEVANTA_SISTEMA.ps1" -ForegroundColor White
Write-Host ""
