# Script para levantar el CRM localmente sin Docker (PowerShell)

Write-Host ""
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "🚀 Iniciando CRM Enterprise (Sin Docker)" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Yellow
Write-Host ""

# Verificar Node.js
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Error: Node.js no está instalado" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Node.js $(node -v) encontrado" -ForegroundColor Green

# Verificar npm
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Error: npm no está instalado" -ForegroundColor Red
    exit 1
}

Write-Host "✅ npm $(npm -v) encontrado" -ForegroundColor Green
Write-Host ""

# 1. Backend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "📦 Configurando Backend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location -Path "apps\backend"

Write-Host "ℹ️  Instalando dependencias..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error instalando dependencias del backend" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependencias instaladas" -ForegroundColor Green
Write-Host ""

Write-Host "ℹ️  Generando cliente Prisma..." -ForegroundColor Yellow
npx prisma generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error generando Prisma" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Cliente Prisma generado" -ForegroundColor Green
Write-Host ""

Write-Host "ℹ️  Ejecutando migraciones..." -ForegroundColor Yellow
npx prisma migrate dev --name init

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error ejecutando migraciones" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Migraciones completadas" -ForegroundColor Green
Write-Host ""

Write-Host "ℹ️  Cargando datos de ejemplo..." -ForegroundColor Yellow
npm run prisma:seed

if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Advertencia: Error cargando seed (puede continuar)" -ForegroundColor Yellow
}

Write-Host "✅ Datos de ejemplo listos" -ForegroundColor Green
Write-Host ""

# 2. Frontend
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "🎨 Configurando Frontend" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location -Path "..\..\apps\frontend"

Write-Host "ℹ️  Instalando dependencias..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error instalando dependencias del frontend" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependencias instaladas" -ForegroundColor Green
Write-Host ""

# Volver a raíz
Set-Location -Path "..\.."

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "✅ Setup completado exitosamente!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Para iniciar los servicios, abre DOS TERMINALES diferentes:" -ForegroundColor Cyan
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor Cyan
Write-Host "  cd apps/backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor Cyan
Write-Host "  cd apps/frontend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "URLs:" -ForegroundColor Cyan
Write-Host "  📱 Frontend: http://localhost:5173" -ForegroundColor White
Write-Host "  🔌 Backend:  http://localhost:3000" -ForegroundColor White
Write-Host "  📡 API:      http://localhost:3000/api" -ForegroundColor White
Write-Host ""
Write-Host "Credenciales de ejemplo:" -ForegroundColor Cyan
Write-Host "  📧 Email:    admin@miempresa.com" -ForegroundColor White
Write-Host "  🔑 Password: Admin123!" -ForegroundColor White
Write-Host ""
Write-Host "Requisitos previos (asegúrate que corren):" -ForegroundColor Yellow
Write-Host "  ✓ PostgreSQL en localhost:5432" -ForegroundColor Gray
Write-Host "  ✓ Redis en localhost:6379" -ForegroundColor Gray
Write-Host ""
