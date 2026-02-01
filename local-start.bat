@echo off
REM Script para levantar el CRM localmente sin Docker (Batch)

setlocal enabledelayedexpansion

echo.
echo ================================================
echo 🚀 Iniciando CRM Enterprise ^(Sin Docker^)
echo ================================================
echo.

REM Verificar Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Node.js no está instalado
    pause
    exit /b 1
)

echo ✅ Node.js encontrado
echo.

REM 1. Backend
echo ========================================
echo 📦 Configurando Backend
echo ========================================
echo.

cd apps\backend

echo ℹ️  Instalando dependencias...
call npm install

if errorlevel 1 (
    echo ❌ Error instalando dependencias del backend
    pause
    exit /b 1
)

echo ✅ Dependencias instaladas
echo.

echo ℹ️  Generando cliente Prisma...
call npx prisma generate

if errorlevel 1 (
    echo ❌ Error generando Prisma
    pause
    exit /b 1
)

echo ✅ Cliente Prisma generado
echo.

echo ℹ️  Ejecutando migraciones...
call npx prisma migrate dev --name init

if errorlevel 1 (
    echo ❌ Error ejecutando migraciones
    pause
    exit /b 1
)

echo ✅ Migraciones completadas
echo.

echo ℹ️  Cargando datos de ejemplo...
call npm run prisma:seed

echo ✅ Datos de ejemplo listos
echo.

REM 2. Frontend
echo ========================================
echo 🎨 Configurando Frontend
echo ========================================
echo.

cd ..\..\apps\frontend

echo ℹ️  Instalando dependencias...
call npm install

if errorlevel 1 (
    echo ❌ Error instalando dependencias del frontend
    pause
    exit /b 1
)

echo ✅ Dependencias instaladas
echo.

cd ..\..\

echo.
echo ================================================
echo ✅ Setup completado exitosamente!
echo ================================================
echo.
echo Para iniciar los servicios, abre DOS TERMINALES diferentes:
echo.
echo Terminal 1 - Backend:
echo   cd apps\backend
echo   npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd apps\frontend
echo   npm run dev
echo.
echo URLs:
echo   📱 Frontend: http://localhost:5173
echo   🔌 Backend:  http://localhost:3000
echo   📡 API:      http://localhost:3000/api
echo.
echo Credenciales de ejemplo:
echo   📧 Email:    admin@miempresa.com
echo   🔑 Password: Admin123!
echo.
echo Requisitos previos ^(asegúrate que corren^):
echo   ✓ PostgreSQL en localhost:5432
echo   ✓ Redis en localhost:6379
echo.
pause
