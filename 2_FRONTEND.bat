@echo off
REM ============================================================================
REM SCRIPT PARA INICIAR FRONTEND
REM ============================================================================

setlocal enabledelayedexpansion

echo.
echo ╔═══════════════════════════════════════════════════════════════════════════╗
echo ║                                                                           ║
echo ║                    🎨 INICIANDO FRONTEND (INTERFAZ)                      ║
echo ║                                                                           ║
echo ╚═══════════════════════════════════════════════════════════════════════════╝
echo.

cd /d D:\Github\CRM

if errorlevel 1 (
    echo ❌ ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

echo 🔄 Iniciando aplicación en http://localhost:5173
echo 💡 Se abrirá automáticamente en tu navegador
echo.
echo Para detener: Presiona Ctrl+C
echo.

npm run dev:frontend

pause
