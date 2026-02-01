@echo off
REM ============================================================================
REM SCRIPT PARA RESETEAR BD Y EJECUTAR CRM
REM ============================================================================

setlocal enabledelayedexpansion

echo.
echo ╔═══════════════════════════════════════════════════════════════════════════╗
echo ║                                                                           ║
echo ║           🚀 INICIALIZANDO CRM - RESET COMPLETO DE BD                   ║
echo ║                                                                           ║
echo ╚═══════════════════════════════════════════════════════════════════════════╝
echo.

REM Ir a carpeta del proyecto
cd /d D:\Github\CRM
if errorlevel 1 (
    echo ❌ ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

echo ✅ En directorio: %cd%
echo.

REM ============================================================================
REM PASO 1: Detener procesos existentes
REM ============================================================================
echo [PASO 1/6] 🛑 Terminando procesos anteriores...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak
echo ✅ Procesos terminados
echo.

REM ============================================================================
REM PASO 2: Borrar BD
REM ============================================================================
echo [PASO 2/6] 🗑️  Eliminando base de datos corrupta...
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'crm_db'" | findstr /r "1" >nul
if errorlevel 1 (
    echo ℹ️  BD no existe, saltando...
) else (
    psql -U postgres -c "DROP DATABASE crm_db;" >nul 2>&1
    if errorlevel 1 (
        echo ⚠️  Error al borrar BD (puede estar en uso)
        echo ℹ️  Intentando con desconexión forzada...
        psql -U postgres -c "SELECT pg_terminate_backend(pg_stat_activity.pid) FROM pg_stat_activity WHERE pg_stat_activity.datname = 'crm_db' AND pid <> pg_backend_pid();" >nul 2>&1
        psql -U postgres -c "DROP DATABASE crm_db;" >nul 2>&1
    )
)
echo ✅ BD eliminada
echo.

REM ============================================================================
REM PASO 3: Crear BD nueva
REM ============================================================================
echo [PASO 3/6] 🆕 Creando base de datos nueva...
psql -U postgres -c "CREATE DATABASE crm_db;" >nul 2>&1
if errorlevel 1 (
    echo ❌ ERROR: No se pudo crear la BD
    echo    Verifica que PostgreSQL esté corriendo
    pause
    exit /b 1
)
echo ✅ BD creada
echo.

REM ============================================================================
REM PASO 4: Limpiar migraciones
REM ============================================================================
echo [PASO 4/6] 🧹 Limpiando migraciones viejas...
cd /d D:\Github\CRM\apps\backend
if exist prisma\migrations (
    rmdir /s /q prisma\migrations
    if errorlevel 1 (
        echo ❌ ERROR: No se pudieron borrar migraciones
        pause
        exit /b 1
    )
)
mkdir prisma\migrations >nul 2>&1
echo ✅ Migraciones limpias
echo.

REM ============================================================================
REM PASO 5: Reset de Prisma y Seed
REM ============================================================================
echo [PASO 5/6] 📊 Ejecutando migraciones y seed...
cd /d D:\Github\CRM
echo Y | npm run prisma:migrate reset --workspace=apps/backend
if errorlevel 1 (
    echo ❌ ERROR: Error en migraciones de Prisma
    pause
    exit /b 1
)
echo ✅ BD migrada y seed aplicado
echo.

REM ============================================================================
REM PASO 6: Confirmar inicio
REM ============================================================================
echo [PASO 6/6] 🚀 Preparando para iniciar aplicación...
echo.
echo ╔═══════════════════════════════════════════════════════════════════════════╗
echo ║                      ✅ TODO ESTÁ LISTO                                  ║
echo ╠═══════════════════════════════════════════════════════════════════════════╣
echo ║                                                                           ║
echo ║ 🎯 PRÓXIMOS PASOS (en 3 NUEVAS VENTANAS/TERMINALES):                    ║
echo ║                                                                           ║
echo ║ VENTANA 1 (Backend):                                                    ║
echo ║   cd D:\Github\CRM                                                      ║
echo ║   npm run dev:backend                                                   ║
echo ║   (Espera a: "🚀 Servidor corriendo en http://localhost:3000")         ║
echo ║                                                                           ║
echo ║ VENTANA 2 (Frontend):                                                   ║
echo ║   cd D:\Github\CRM                                                      ║
echo ║   npm run dev:frontend                                                  ║
echo ║   (Se abrirá http://localhost:5173)                                     ║
echo ║                                                                           ║
echo ║ 👤 CREDENCIALES DE PRUEBA:                                             ║
echo ║   Email:    superadmin@siemprende.com.mx                               ║
echo ║   Password: Test123!                                                    ║
echo ║                                                                           ║
echo ║ 🌐 NAVEGADOR:                                                           ║
echo ║   http://localhost:5173                                                ║
echo ║                                                                           ║
echo ╚═══════════════════════════════════════════════════════════════════════════╝
echo.
pause
