#!/usr/bin/env pwsh

# Script de validación completa del CRM
# Verifica que todos los archivos estén en su lugar y las configuraciones sean válidas

Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   🔍 VALIDACIÓN COMPLETA DEL CRM - 28 ENERO 2026" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Colores para estados
$checkMark = "✅"
$crossMark = "❌"
$warnMark = "⚠️"

# Función para verificar archivo
function Test-FileExists {
    param([string]$Path)
    if (Test-Path -Path $Path -PathType Leaf) {
        Write-Host "$checkMark $Path" -ForegroundColor Green
        return $true
    } else {
        Write-Host "$crossMark $Path (FALTANTE)" -ForegroundColor Red
        return $false
    }
}

# Función para verificar directorio
function Test-DirExists {
    param([string]$Path)
    if (Test-Path -Path $Path -PathType Container) {
        Write-Host "$checkMark $Path" -ForegroundColor Green
        return $true
    } else {
        Write-Host "$crossMark $Path (FALTANTE)" -ForegroundColor Red
        return $false
    }
}

# Contador de errores
$errors = 0

# 1. VERIFICAR ESTRUCTURA DE CARPETAS
Write-Host ""
Write-Host "📁 1. ESTRUCTURA DE CARPETAS" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-DirExists "D:\Github\CRM\apps")
$errors += -not (Test-DirExists "D:\Github\CRM\apps\backend")
$errors += -not (Test-DirExists "D:\Github\CRM\apps\frontend")
$errors += -not (Test-DirExists "D:\Github\CRM\apps\backend\src")
$errors += -not (Test-DirExists "D:\Github\CRM\apps\backend\prisma")

# 2. VERIFICAR ARCHIVOS RAÍZ
Write-Host ""
Write-Host "📄 2. ARCHIVOS EN RAÍZ" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-FileExists "D:\Github\CRM\package.json")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\package.json")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\frontend\package.json")

# 3. VERIFICAR ARCHIVOS DE CONFIGURACIÓN BACKEND
Write-Host ""
Write-Host "🔧 3. CONFIGURACIÓN BACKEND" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\.env")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\tsconfig.json")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\Dockerfile")

# 4. VERIFICAR ARCHIVOS CRÍTICOS CREADOS
Write-Host ""
Write-Host "🔨 4. ARCHIVOS CORREGIDOS (NUEVA CREACIÓN)" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\src\shared\config\redis.ts")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\src\shared\utils\logger.ts")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\src\shared\utils\errors.ts")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\src\shared\routes\audit.routes.ts")

# 5. VERIFICAR MÓDULOS
Write-Host ""
Write-Host "📦 5. MÓDULOS BACKEND" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$modules = @("auth", "leads", "pos", "inventory", "accounting", "cash-register", "crm")
foreach ($module in $modules) {
    $errors += -not (Test-DirExists "D:\Github\CRM\apps\backend\src\modules\$module")
}

# 6. VERIFICAR PRISMA
Write-Host ""
Write-Host "🗄️  6. CONFIGURACIÓN PRISMA" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-FileExists "D:\Github\CRM\apps\backend\prisma\schema.prisma")
$errors += -not (Test-DirExists "D:\Github\CRM\apps\backend\prisma\migrations")

# 7. VERIFICAR FRONTEND
Write-Host ""
Write-Host "🎨 7. CONFIGURACIÓN FRONTEND" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

$errors += -not (Test-FileExists "D:\Github\CRM\apps\frontend\.env")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\frontend\vite.config.ts")
$errors += -not (Test-FileExists "D:\Github\CRM\apps\frontend\tailwind.config.js")

# 8. VERIFICAR DEPENDENCIAS
Write-Host ""
Write-Host "📚 8. DEPENDENCIAS INSTALADAS" -ForegroundColor Yellow
Write-Host "─────────────────────────────────────────" -ForegroundColor Yellow

if (Test-Path "D:\Github\CRM\apps\backend\node_modules" -PathType Container) {
    Write-Host "$checkMark Backend node_modules" -ForegroundColor Green
} else {
    Write-Host "$warnMark Backend node_modules (pendiente de instalar)" -ForegroundColor Yellow
}

if (Test-Path "D:\Github\CRM\apps\frontend\node_modules" -PathType Container) {
    Write-Host "$checkMark Frontend node_modules" -ForegroundColor Green
} else {
    Write-Host "$warnMark Frontend node_modules (pendiente de instalar)" -ForegroundColor Yellow
}

# RESUMEN
Write-Host ""
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   📊 RESUMEN DE VALIDACIÓN" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════════" -ForegroundColor Cyan

if ($errors -eq 0) {
    Write-Host ""
    Write-Host "✅ VALIDACIÓN COMPLETADA SIN ERRORES" -ForegroundColor Green
    Write-Host ""
    Write-Host "El proyecto está listo para iniciar:" -ForegroundColor Green
    Write-Host "  1. npm install --workspace=apps/backend" -ForegroundColor Cyan
    Write-Host "  2. npm install --workspace=apps/frontend" -ForegroundColor Cyan
    Write-Host "  3. npm run prisma:generate --workspace=apps/backend" -ForegroundColor Cyan
    Write-Host "  4. npm run prisma:migrate --workspace=apps/backend" -ForegroundColor Cyan
    Write-Host "  5. npm run dev:backend" -ForegroundColor Cyan
    Write-Host "  6. npm run dev:frontend (en otra terminal)" -ForegroundColor Cyan
    Write-Host ""
    exit 0
} else {
    Write-Host ""
    Write-Host "❌ VALIDACIÓN ENCONTRÓ $errors ERROR(ES)" -ForegroundColor Red
    Write-Host ""
    Write-Host "⚠️  Revisa los errores anteriores y corrígelos antes de proceder." -ForegroundColor Yellow
    Write-Host ""
    exit 1
}
