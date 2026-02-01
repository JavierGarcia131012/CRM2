@echo off
echo ========================================
echo CORRECCION RAPIDA - CRM ENTERPRISE
echo ========================================
echo.

echo [1/5] Deteniendo contenedores...
docker-compose -f docker-compose.dev.yml down
echo.

echo [2/5] Reconstruyendo backend SIN cache...
docker-compose -f docker-compose.dev.yml build --no-cache backend
echo.

echo [3/5] Iniciando servicios...
docker-compose -f docker-compose.dev.yml up -d
echo.

echo [4/5] Esperando 10 segundos para que inicie...
timeout /t 10 /nobreak > nul
echo.

echo [5/5] Verificando que el backend responda...
curl http://localhost:3000/health
echo.

echo ========================================
echo Si ves "status": "ok" arriba, todo funciona!
echo Abre en el navegador: http://localhost:5173
echo ========================================
echo.

echo Presiona cualquier tecla para ver logs en tiempo real...
pause > nul

docker-compose -f docker-compose.dev.yml logs -f backend
