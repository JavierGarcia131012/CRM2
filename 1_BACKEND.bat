@echo off
REM ============================================================================
REM SCRIPT PARA INICIAR BACKEND
REM ============================================================================

setlocal enabledelayedexpansion

echo.
echo ╔═══════════════════════════════════════════════════════════════════════════╗
echo ║                                                                           ║
echo ║                    🚀 INICIANDO BACKEND (SERVIDOR)                       ║
echo ║                                                                           ║
echo ╚═══════════════════════════════════════════════════════════════════════════╝
echo.

cd /d D:\Github\CRM

if errorlevel 1 (
    echo ❌ ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

echo 🔄 Iniciando servidor en http://localhost:3000
echo 💡 Espera a que aparezca: "🚀 Servidor corriendo en http://localhost:3000"
echo.
echo Para detener: Presiona Ctrl+C
echo.

npm run dev:backend

pause
