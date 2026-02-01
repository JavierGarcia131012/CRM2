@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul

echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.
echo                    INICIAR BACKEND Y FRONTEND
echo.
echo ════════════════════════════════════════════════════════════════════════════
echo.

cd /d D:\Github\CRM || (
    echo ERROR: No se puede acceder a D:\Github\CRM
    pause
    exit /b 1
)

echo.
echo Abre 2 terminales Command Prompt:
echo.
echo TERMINAL 1:
echo ===========
echo cd D:\Github\CRM
echo npm run dev:backend
echo.
echo TERMINAL 2:
echo ===========
echo cd D:\Github\CRM
echo npm run dev:frontend
echo.
echo LUEGO ABRE NAVEGADOR:
echo ====================
echo http://localhost:5173
echo.
echo Login:
echo   Email: superadmin@siemprende.com.mx
echo   Password: Test123!
echo.
pause
