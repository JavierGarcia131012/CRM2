# ============================================
# SCRIPT DE VERIFICACIÓN DEL SISTEMA CRM (PowerShell)
# ============================================

Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  VERIFICACIÓN DEL SISTEMA CRM - 27 ENE 2026   ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Contadores
$checks = 0
$passed = 0
$failed = 0

# Función para checks
function Test-Check {
    param(
        [string]$name,
        [scriptblock]$test
    )
    
    $script:checks++
    
    try {
        $result = & $test
        if ($result) {
            Write-Host "✓ $name" -ForegroundColor Green
            $script:passed++
        } else {
            Write-Host "✗ $name" -ForegroundColor Red
            $script:failed++
        }
    } catch {
        Write-Host "✗ $name" -ForegroundColor Red
        $script:failed++
    }
}

Write-Host "📋 VERIFICACIONES PREVIAS" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Test-Check "Node.js instalado" { 
    & node --version > $null 2>&1
    $LASTEXITCODE -eq 0 
}

Test-Check "npm instalado" { 
    & npm --version > $null 2>&1
    $LASTEXITCODE -eq 0 
}

Test-Check "Docker instalado" { 
    & docker --version > $null 2>&1
    $LASTEXITCODE -eq 0 
}

Test-Check "Docker Compose instalado" { 
    & docker-compose --version > $null 2>&1
    $LASTEXITCODE -eq 0 
}

Write-Host ""
Write-Host "📁 ESTRUCTURA DEL PROYECTO" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Test-Check "Carpeta apps/backend existe" { 
    Test-Path "apps/backend" -PathType Container 
}

Test-Check "Carpeta apps/frontend existe" { 
    Test-Path "apps/frontend" -PathType Container 
}

Test-Check "Carpeta infra/docker existe" { 
    Test-Path "infra/docker" -PathType Container 
}

Test-Check "Backend package.json existe" { 
    Test-Path "apps/backend/package.json" -PathType Leaf 
}

Test-Check "Frontend package.json existe" { 
    Test-Path "apps/frontend/package.json" -PathType Leaf 
}

Test-Check "Docker Compose existe" { 
    Test-Path "infra/docker/docker-compose.dev.yml" -PathType Leaf 
}

Test-Check "Prisma schema existe" { 
    Test-Path "apps/backend/prisma/schema.prisma" -PathType Leaf 
}

Write-Host ""
Write-Host "🔐 VARIABLES DE ENTORNO" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Test-Check "Backend .env existe" { 
    Test-Path "apps/backend/.env" -PathType Leaf 
}

Test-Check "Frontend .env existe" { 
    Test-Path "apps/frontend/.env" -PathType Leaf 
}

Test-Check "Docker .env existe" { 
    Test-Path "infra/docker/.env" -PathType Leaf 
}

Write-Host ""
Write-Host "📦 DEPENDENCIAS" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Test-Check "Backend node_modules existe" { 
    Test-Path "apps/backend/node_modules" -PathType Container 
}

Test-Check "Frontend node_modules existe" { 
    Test-Path "apps/frontend/node_modules" -PathType Container 
}

Write-Host ""
Write-Host "🐳 DOCKER" -ForegroundColor Yellow
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

Test-Check "Docker daemon está corriendo" { 
    & docker ps > $null 2>&1
    $LASTEXITCODE -eq 0 
}

Test-Check "Contenedor PostgreSQL existe" { 
    & docker ps -a | Select-String "crm-postgres" | Measure-Object | Select-Object -ExpandProperty Count -gt 0
}

Test-Check "Contenedor Redis existe" { 
    & docker ps -a | Select-String "crm-redis" | Measure-Object | Select-Object -ExpandProperty Count -gt 0
}

Test-Check "Contenedor Backend existe" { 
    & docker ps -a | Select-String "crm-backend" | Measure-Object | Select-Object -ExpandProperty Count -gt 0
}

Test-Check "Contenedor Frontend existe" { 
    & docker ps -a | Select-String "crm-frontend" | Measure-Object | Select-Object -ExpandProperty Count -gt 0
}

Write-Host ""
Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  RESUMEN                                       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Cyan

Write-Host ""
Write-Host "Total verificaciones: $checks"
Write-Host "Pasadas: " -NoNewline -ForegroundColor Green; Write-Host "$passed" -ForegroundColor Green
Write-Host "Fallidas: " -NoNewline -ForegroundColor Red; Write-Host "$failed" -ForegroundColor Red

Write-Host ""

if ($failed -eq 0) {
    Write-Host "✓ SISTEMA LISTO PARA LEVANTARSE" -ForegroundColor Green
    Write-Host ""
    Write-Host "Próximos pasos:"
    Write-Host "1. cd infra/docker"
    Write-Host "2. docker-compose -f docker-compose.dev.yml up -d"
    Write-Host "3. Acceder a http://localhost:5173"
} else {
    Write-Host "✗ REVISAR ERRORES ANTES DE LEVANTAR" -ForegroundColor Red
    Write-Host ""
    Write-Host "Resolución:"
    Write-Host "1. Instala dependencias faltantes"
    Write-Host "2. Crea archivos .env requeridos"
    Write-Host "3. Ejecuta: npm install (en backend y frontend)"
}

Write-Host ""
