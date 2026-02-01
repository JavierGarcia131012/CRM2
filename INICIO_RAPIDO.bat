@echo off
echo ========================================
echo    INICIANDO CRM - SISTEMA COMPLETO
echo ========================================
echo.

echo [1/4] Verificando directorios...
if not exist "apps\backend" (
    echo ERROR: No se encuentra el directorio backend
    pause
    exit /b 1
)
if not exist "apps\frontend" (
    echo ERROR: No se encuentra el directorio frontend
    pause
    exit /b 1
)

echo [2/4] Iniciando Backend en puerto 3000...
start "CRM Backend" cmd /k "cd /d %~dp0apps\backend && echo Iniciando backend... && npx tsx watch src/main.ts"
timeout /t 5 /nobreak > nul

echo [3/4] Iniciando Frontend en puerto 5173...
start "CRM Frontend" cmd /k "cd /d %~dp0apps\frontend && echo Iniciando frontend... && npm run dev"
timeout /t 3 /nobreak > nul

echo [4/4] Sistema iniciado correctamente!
echo.
echo ========================================
echo    URLS DEL SISTEMA:
echo ========================================
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo ========================================
echo.
echo Presiona cualquier tecla para abrir el navegador...
pause > nul

start http://localhost:5173

echo.
echo Sistema en ejecucion. Cierra las ventanas del backend y frontend para detener el sistema.
echo.
pause
