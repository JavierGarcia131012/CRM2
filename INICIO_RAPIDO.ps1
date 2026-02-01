# Script de Inicio Rápido para CRM
# Autor: Claude AI Assistant
# Fecha: 27 Enero 2026

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   INICIANDO CRM - SISTEMA COMPLETO" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Verificar directorios
Write-Host "[1/5] Verificando directorios..." -ForegroundColor Yellow
if (-not (Test-Path "apps\backend")) {
    Write-Host "ERROR: No se encuentra el directorio backend" -ForegroundColor Red
    pause
    exit 1
}
if (-not (Test-Path "apps\frontend")) {
    Write-Host "ERROR: No se encuentra el directorio frontend" -ForegroundColor Red
    pause
    exit 1
}
Write-Host "✓ Directorios verificados" -ForegroundColor Green

# Verificar dependencias del backend
Write-Host ""
Write-Host "[2/5] Verificando dependencias del backend..." -ForegroundColor Yellow
Push-Location "apps\backend"
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias del backend..." -ForegroundColor Yellow
    npm install
}
Pop-Location
Write-Host "✓ Dependencias del backend OK" -ForegroundColor Green

# Verificar dependencias del frontend
Write-Host ""
Write-Host "[3/5] Verificando dependencias del frontend..." -ForegroundColor Yellow
Push-Location "apps\frontend"
if (-not (Test-Path "node_modules")) {
    Write-Host "Instalando dependencias del frontend..." -ForegroundColor Yellow
    npm install
}
Pop-Location
Write-Host "✓ Dependencias del frontend OK" -ForegroundColor Green

# Iniciar Backend
Write-Host ""
Write-Host "[4/5] Iniciando Backend en puerto 3000..." -ForegroundColor Yellow
$backendPath = Join-Path $PSScriptRoot "apps\backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host 'Iniciando Backend CRM...' -ForegroundColor Cyan; npx tsx watch src/main.ts"
Start-Sleep -Seconds 6
Write-Host "✓ Backend iniciado" -ForegroundColor Green

# Iniciar Frontend
Write-Host ""
Write-Host "[5/5] Iniciando Frontend en puerto 5173..." -ForegroundColor Yellow
$frontendPath = Join-Path $PSScriptRoot "apps\frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host 'Iniciando Frontend CRM...' -ForegroundColor Cyan; npm run dev"
Start-Sleep -Seconds 4
Write-Host "✓ Frontend iniciado" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   SISTEMA INICIADO CORRECTAMENTE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "URLs del Sistema:" -ForegroundColor Yellow
Write-Host "  Frontend: " -NoNewline; Write-Host "http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Backend:  " -NoNewline; Write-Host "http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Abriendo navegador en 3 segundos..." -ForegroundColor Yellow
Start-Sleep -Seconds 3
Start-Process "http://localhost:5173"

Write-Host ""
Write-Host "✓ Sistema en ejecución" -ForegroundColor Green
Write-Host ""
Write-Host "NOTA: Para detener el sistema, cierra las ventanas de PowerShell del backend y frontend" -ForegroundColor Yellow
Write-Host ""
Write-Host "Presiona cualquier tecla para cerrar esta ventana..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
