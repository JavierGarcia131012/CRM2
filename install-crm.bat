@echo off
REM Script de instalación rápida del CRM
REM Este script ejecuta todos los pasos necesarios para levantar el CRM

setlocal enabledelayedexpansion

echo.
echo ═══════════════════════════════════════════════════════════
echo.
echo    🚀 INSTALACIÓN RÁPIDA DEL CRM - 28 ENERO 2026
echo.
echo ═══════════════════════════════════════════════════════════
echo.

REM Cambiar a directorio del proyecto
cd /d D:\Github\CRM

if errorlevel 1 (
    echo ❌ ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

echo ✅ Directorio: D:\Github\CRM
echo.

REM Paso 1: Validación
echo 📋 Paso 1: Validando estructura del proyecto...
powershell -NoProfile -ExecutionPolicy Bypass -File ".\validate-setup.ps1"

if errorlevel 1 (
    echo.
    echo ❌ La validación encontró errores. Corrígelos antes de continuar.
    pause
    exit /b 1
)

echo.
echo ✅ Validación completada sin errores
echo.

REM Paso 2: Instalar dependencias backend
echo 📦 Paso 2: Instalando dependencias del backend...
call npm install --workspace=apps/backend

if errorlevel 1 (
    echo ❌ ERROR en npm install backend
    pause
    exit /b 1
)

echo ✅ Backend instalado
echo.

REM Paso 3: Instalar dependencias frontend
echo 📦 Paso 3: Instalando dependencias del frontend...
call npm install --workspace=apps/frontend

if errorlevel 1 (
    echo ❌ ERROR en npm install frontend
    pause
    exit /b 1
)

echo ✅ Frontend instalado
echo.

REM Paso 4: Generar Prisma Client
echo 🔧 Paso 4: Generando Prisma Client...
call npm run prisma:generate --workspace=apps/backend

if errorlevel 1 (
    echo ❌ ERROR al generar Prisma
    pause
    exit /b 1
)

echo ✅ Prisma Client generado
echo.

REM Paso 5: Ejecutar migraciones
echo 🗄️  Paso 5: Ejecutando migraciones de base de datos...
echo.
echo IMPORTANTE: Asegúrate de que PostgreSQL esté ejecutándose
echo y que la base de datos "crm_db" esté creada.
echo.
echo Si no, corre primero en PostgreSQL:
echo   CREATE DATABASE crm_db;
echo.
pause

call npm run prisma:migrate --workspace=apps/backend

if errorlevel 1 (
    echo ❌ ERROR en migraciones
    echo Verifica que:
    echo   - PostgreSQL está ejecutándose
    echo   - Las credenciales en .env son correctas
    echo   - La base de datos existe
    pause
    exit /b 1
)

echo ✅ Migraciones completadas
echo.

REM Paso 6: Resumen
echo ═══════════════════════════════════════════════════════════
echo.
echo    ✅ INSTALACIÓN COMPLETADA CON ÉXITO
echo.
echo ═══════════════════════════════════════════════════════════
echo.
echo 🚀 PRÓXIMOS PASOS:
echo.
echo 1. Abre PowerShell en D:\Github\CRM y ejecuta:
echo    npm run dev:backend
echo.
echo 2. En otra PowerShell, ejecuta:
echo    npm run dev:frontend
echo.
echo 3. Abre tu navegador en:
echo    http://localhost:5173
echo.
echo 📖 Documentación: LEVANTAMIENTO_COMPLETO_PASO_A_PASO.md
echo.
echo ═══════════════════════════════════════════════════════════
echo.

pause
