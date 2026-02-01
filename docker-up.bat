@echo off
REM Script para levantar el CRM con Docker en Windows (Batch)

setlocal enabledelayedexpansion

echo.
echo ================================================
echo 🚀 Iniciando CRM Enterprise con Docker
echo ================================================
echo.

REM Verificar que Docker está instalado
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: Docker no está instalado o no está en el PATH
    echo Por favor instala Docker Desktop desde https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo ✅ Docker encontrado
echo.

REM Ir a la carpeta de Docker
echo ℹ️  Navegando a infra\docker...
cd infra\docker

REM Verificar que estamos en el lugar correcto
if not exist ".env" (
    echo ❌ Error: No se encontró .env en infra\docker
    echo Por favor asegúrate de ejecutar este script desde la raiz del proyecto
    pause
    exit /b 1
)

echo ✅ Archivo .env encontrado
echo.

REM Levantar servicios
echo ℹ️  Levantando servicios Docker...
echo    - PostgreSQL ^(puerto 5432^)
echo    - Redis ^(puerto 6379^)
echo    - Backend ^(puerto 3000^)
echo    - Frontend ^(puerto 5173^)
echo.

docker-compose -f docker-compose.dev.yml up -d

if errorlevel 1 (
    echo ❌ Error levantando servicios Docker
    pause
    exit /b 1
)

echo.
echo ✅ Servicios levantados
echo.

REM Esperar a que PostgreSQL esté listo
echo ⏳ Esperando a que PostgreSQL esté listo ^(30 segundos^)...
timeout /t 30 /nobreak

REM Ejecutar migraciones
echo ℹ️  Ejecutando migraciones...
docker-compose -f docker-compose.dev.yml exec -T backend npx prisma migrate dev --name init

echo.

REM Cargar datos de ejemplo
echo ℹ️  Cargando datos de ejemplo...
docker-compose -f docker-compose.dev.yml exec -T backend npm run prisma:seed

echo.
echo ================================================
echo ✅ Setup completado exitosamente!
echo ================================================
echo.
echo URLs:
echo   📱 Frontend: http://localhost:5173
echo   🔌 Backend:  http://localhost:3000
echo   📡 API:      http://localhost:3000/api
echo   🗄️  Postgres: localhost:5432
echo   💾 Redis:    localhost:6379
echo.
echo Credenciales de ejemplo:
echo   📧 Email:    admin@miempresa.com
echo   🔑 Password: Admin123!
echo.
echo Comandos útiles:
echo   Ver logs: docker-compose -f docker-compose.dev.yml logs -f
echo   Parar:    docker-compose -f docker-compose.dev.yml down
echo   Limpiar:  docker-compose -f docker-compose.dev.yml down -v
echo.
pause
