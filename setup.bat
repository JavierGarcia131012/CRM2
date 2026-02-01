@echo off
REM Script para levantar el CRM localmente sin Docker en Windows

setlocal enabledelayedexpansion

echo.
echo ================================================
echo 🚀 Iniciando Setup de CRM Enterprise
echo ================================================
echo.

REM Verificar que estamos en la carpeta correcta
if not exist "apps\backend\package.json" (
    echo ❌ Error: No se encontro apps\backend\package.json
    echo Por favor ejecuta este script desde la raiz del proyecto
    pause
    exit /b 1
)

REM 1. Instalar dependencias del backend
echo ℹ️  Instalando dependencias del backend...
cd apps\backend
call npm install
if errorlevel 1 (
    echo ❌ Error instalando dependencias del backend
    pause
    exit /b 1
)
echo ✅ Backend dependencias instaladas
echo.

REM 2. Generar cliente Prisma
echo ℹ️  Generando cliente Prisma...
call npx prisma generate
if errorlevel 1 (
    echo ❌ Error generando Prisma
    pause
    exit /b 1
)
echo ✅ Cliente Prisma generado
echo.

REM 3. Ejecutar migraciones
echo ℹ️  Ejecutando migraciones...
call npx prisma migrate dev --name init
if errorlevel 1 (
    echo ❌ Error ejecutando migraciones
    pause
    exit /b 1
)
echo ✅ Migraciones completadas
echo.

REM 4. Instalar dependencias del frontend
cd ..\..
cd apps\frontend
echo ℹ️  Instalando dependencias del frontend...
call npm install
if errorlevel 1 (
    echo ❌ Error instalando dependencias del frontend
    pause
    exit /b 1
)
echo ✅ Frontend dependencias instaladas
echo.

REM 5. Volver a la raiz
cd ..\..

echo.
echo ================================================
echo ✅ Setup completado exitosamente!
echo ================================================
echo.
echo Para iniciar los servicios, en dos terminales diferentes ejecuta:
echo.
echo Terminal 1 ^(Backend^):
echo   cd apps\backend
echo   npm run dev
echo.
echo Terminal 2 ^(Frontend^):
echo   cd apps\frontend
echo   npm run dev
echo.
echo URLs:
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:3000
echo   API:      http://localhost:3000/api
echo.
echo Credenciales de ejemplo:
echo   Email: admin@demo-empresa.com
echo   Password: Admin123!
echo.
pause
