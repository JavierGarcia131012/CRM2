# Script para levantar el CRM con Docker en Windows (PowerShell)

Write-Host ""
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "🚀 Iniciando CRM Enterprise con Docker" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Yellow
Write-Host ""

# Verificar si Docker está instalado
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Error: Docker no está instalado o no está en el PATH" -ForegroundColor Red
    Write-Host "Por favor instala Docker Desktop desde https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Docker encontrado" -ForegroundColor Green
Write-Host ""

# Ir a la carpeta de Docker
Write-Host "ℹ️  Navegando a infra/docker..." -ForegroundColor Yellow
Set-Location -Path "infra\docker" -ErrorAction SilentlyContinue

# Verificar que estamos en el lugar correcto
if (-not (Test-Path ".env")) {
    Write-Host "❌ Error: No se encontró .env en infra/docker" -ForegroundColor Red
    Write-Host "Por favor asegúrate de ejecutar este script desde la raíz del proyecto" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Archivo .env encontrado" -ForegroundColor Green
Write-Host ""

# Levantar servicios
Write-Host "ℹ️  Levantando servicios Docker..." -ForegroundColor Yellow
Write-Host "   - PostgreSQL (puerto 5432)" -ForegroundColor Cyan
Write-Host "   - Redis (puerto 6379)" -ForegroundColor Cyan
Write-Host "   - Backend (puerto 3000)" -ForegroundColor Cyan
Write-Host "   - Frontend (puerto 5173)" -ForegroundColor Cyan
Write-Host ""

docker-compose -f docker-compose.dev.yml up -d

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error levantando servicios Docker" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ Servicios levantados" -ForegroundColor Green
Write-Host ""

# Esperar a que PostgreSQL esté listo
Write-Host "⏳ Esperando a que PostgreSQL esté listo (30 segundos)..." -ForegroundColor Yellow
Start-Sleep -Seconds 30

# Ejecutar migraciones
Write-Host "ℹ️  Ejecutando migraciones..." -ForegroundColor Yellow
docker-compose -f docker-compose.dev.yml exec -T backend npx prisma migrate dev --name init

Write-Host ""

# Cargar datos de ejemplo
Write-Host "ℹ️  Cargando datos de ejemplo..." -ForegroundColor Yellow
docker-compose -f docker-compose.dev.yml exec -T backend npm run prisma:seed

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "✅ Setup completado exitosamente!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "URLs:" -ForegroundColor Cyan
Write-Host "  📱 Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "  🔌 Backend:  http://localhost:3000" -ForegroundColor White
Write-Host "  📡 API:      http://localhost:3000/api" -ForegroundColor White
Write-Host "  🗄️  Postgres: localhost:5432" -ForegroundColor White
Write-Host "  💾 Redis:    localhost:6379" -ForegroundColor White
Write-Host ""
Write-Host "Credenciales de ejemplo:" -ForegroundColor Cyan
Write-Host "  📧 Email:    admin@miempresa.com" -ForegroundColor White
Write-Host "  🔑 Password: Admin123!" -ForegroundColor White
Write-Host ""
Write-Host "Comandos útiles:" -ForegroundColor Cyan
Write-Host "  Ver logs: docker-compose -f docker-compose.dev.yml logs -f" -ForegroundColor Gray
Write-Host "  Parar:    docker-compose -f docker-compose.dev.yml down" -ForegroundColor Gray
Write-Host "  Limpiar:  docker-compose -f docker-compose.dev.yml down -v" -ForegroundColor Gray
Write-Host ""
