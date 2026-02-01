@echo off
echo ========================================
echo DIAGNOSTICO DEL BACKEND - CRM ENTERPRISE
echo ========================================
echo.

echo 1. Estado de contenedores Docker:
docker-compose -f docker-compose.dev.yml ps
echo.

echo 2. Verificar si el backend responde:
curl http://localhost:3000/health
echo.

echo 3. Ultimos logs del backend:
docker-compose -f docker-compose.dev.yml logs --tail=50 backend
echo.

echo ========================================
echo DIAGNOSTICO COMPLETADO
echo ========================================
echo.
echo Presiona cualquier tecla para ver logs en tiempo real (Ctrl+C para salir)...
pause > nul

docker-compose -f docker-compose.dev.yml logs -f backend
