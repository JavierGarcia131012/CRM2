@echo off
echo ========================================
echo   CRM ENTERPRISE - FRONTEND
echo ========================================
echo.
echo Iniciando servidor de desarrollo...
echo.
echo URL: http://localhost:5173
echo.
echo Presiona Ctrl+C para detener
echo ========================================
echo.

cd /d "%~dp0"
npm run dev
