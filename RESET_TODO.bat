@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul

echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.
echo         RESET COMPLETO DE BD Y MIGRACIONES - CRM v2.0
echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.

REM Cambiar a carpeta del proyecto
cd /d D:\Github\CRM || (
    echo ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

REM ===== PASO 1: Borrar BD =====
echo.
echo [1/6] Eliminando base de datos corrupta...
echo.
psql -U postgres -d postgres -c "DROP DATABASE IF EXISTS crm_db;" 2>nul
if errorlevel 1 (
    echo ⚠️  Advertencia: No se pudo dropar BD (puede estar en uso o no existir)
) else (
    echo ✅ Base de datos eliminada
)

REM ===== PASO 2: Crear BD nueva =====
echo.
echo [2/6] Creando base de datos nueva...
echo.
psql -U postgres -d postgres -c "CREATE DATABASE crm_db;" || (
    echo ERROR: No se pudo crear la BD
    pause
    exit /b 1
)
echo ✅ Base de datos creada

REM ===== PASO 3: Ir a backend =====
cd /d D:\Github\CRM\apps\backend || (
    echo ERROR: No se puede acceder a backend
    pause
    exit /b 1
)

REM ===== PASO 4: Borrar migraciones =====
echo.
echo [3/6] Eliminando carpeta de migraciones...
echo.
if exist "prisma\migrations" (
    rmdir /s /q prisma\migrations
    echo ✅ Carpeta eliminada
)
mkdir prisma\migrations
echo ✅ Carpeta recreada

REM ===== PASO 5: Reset de BD =====
echo.
echo [4/6] Aplicando migraciones y seed...
echo.
call npm run prisma:migrate reset -- --skip-generate --force || (
    echo ERROR: Fallo la migración
    echo.
    echo Intenta manualmente:
    echo   npm run prisma:migrate reset --workspace=apps/backend
    pause
    exit /b 1
)

REM ===== PASO 6: Completado =====
echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.
echo                    ✅ RESET COMPLETADO EXITOSAMENTE
echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.
echo PRÓXIMOS PASOS:
echo.
echo 1. Abre PRIMERA terminal en D:\Github\CRM y ejecuta:
echo    npm run dev:backend
echo.
echo 2. Abre SEGUNDA terminal en D:\Github\CRM y ejecuta:
echo    npm run dev:frontend
echo.
echo 3. Abre navegador en:
echo    http://localhost:5173
echo.
echo 4. Login con:
echo    Email: superadmin@siemprende.com.mx
echo    Password: Test123!
echo.
pause
