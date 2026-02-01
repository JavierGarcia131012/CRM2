# 🚀 Quick Start Guide - 5 Minutos

## ✅ Requisitos Previos

- **Node.js** 20.x o superior
- **Docker & Docker Compose**
- **Git**
- Puertos disponibles: `3000` (Backend), `5173` (Frontend), `5432` (PostgreSQL), `6379` (Redis)

---

## 📋 Opción A: Con Docker (Recomendado)

### Paso 1: Configuración Inicial

```bash
# 1. Ir a la carpeta del proyecto
cd d:\Github\CRM

# 2. Copiar variables de entorno
cd infra\docker
copy .env.example .env

# 3. Editar .env con credenciales seguras
# (Cambiar contraseñas de BD, Redis y JWT_SECRET)
```

### Paso 2: Iniciar Servicios

```bash
# Volver a la raíz del proyecto
cd ..\..

# Levantar todos los servicios
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# Esperar 30-60 segundos a que PostgreSQL esté listo
```

### Paso 3: Acceder a la Aplicación

```
Frontend:  http://127.0.0.1:5173
API:       http://localhost:3000/api
```

**Credenciales Demo:**
- Email: `admin@demo-empresa.com`
- Password: `Admin123!`

---

## 💻 Opción B: Desarrollo Local (Sin Docker)

### Paso 1: Instalar Dependencias

```bash
# Backend
cd apps/backend
npm install

# Frontend (nueva terminal)
cd apps/frontend
npm install

# Volver a raíz
cd ..\..\
```

### Paso 2: Configurar Bases de Datos

Necesitas tener PostgreSQL 16 y Redis 7 instalados localmente.

```env
# Crear archivo .env en apps/backend/
DATABASE_URL=postgresql://user:password@localhost:5432/crm_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your_secure_secret_key_32_chars_minimum
```

### Paso 3: Ejecutar Migraciones

```bash
cd apps/backend
npx prisma migrate dev
npm run seed  # Cargar datos de ejemplo
```

### Paso 4: Iniciar Aplicaciones

```bash
# Terminal 1: Backend
cd apps/backend
npm run dev
# Backend corriendo en http://localhost:3000

# Terminal 2: Frontend
cd apps/frontend
npm run dev
# Frontend corriendo en http://127.0.0.1:5173
```

---

## 🔍 Verificar Instalación

### Con Docker

```bash
# Ver estado de contenedores
docker-compose -f infra/docker/docker-compose.dev.yml ps

# Ver logs
docker-compose -f infra/docker/docker-compose.dev.yml logs -f backend
docker-compose -f infra/docker/docker-compose.dev.yml logs -f frontend
```

### Local

```bash
# Backend debe responder
curl http://localhost:3000/api/health

# Frontend accesible
curl http://127.0.0.1:5173
```

---

## 🆘 Solución de Problemas

### Puerto en Uso

```powershell
# Encontrar proceso en puerto 3000
netstat -ano | findstr :3000

# Terminar proceso (reemplazar PID)
taskkill /PID <PID> /F
```

### Error de Conexión a Base de Datos

1. Verificar que PostgreSQL está corriendo
2. Confirmar credenciales en .env
3. Verificar DATABASE_URL

### Docker no Inicia

```bash
# Limpiar y reconstruir
docker-compose -f infra/docker/docker-compose.dev.yml down
docker-compose -f infra/docker/docker-compose.dev.yml build --no-cache
docker-compose -f infra/docker/docker-compose.dev.yml up -d
```

---

## 📊 Interfaz de Aplicación

### Menú Principal
- 📦 **Inventory** - Gestión de productos
- 👥 **Customers** - Base de clientes
- 🎯 **Leads** - Pipeline de ventas
- 🛒 **POS** - Punto de venta
- 💰 **Cash Register** - Movimientos de caja
- 📊 **Accounting** - Estados financieros
- 📈 **Dashboard** - Resumen ejecutivo

---

## 🔄 Comandos Útiles

```bash
# Detener servicios
docker-compose -f infra/docker/docker-compose.dev.yml down

# Reiniciar servicios
docker-compose -f infra/docker/docker-compose.dev.yml restart

# Eliminar volúmenes (cuidado: borra datos)
docker-compose -f infra/docker/docker-compose.dev.yml down -v

# Ver base de datos
docker exec -it crm_postgres psql -U crm_user -d crm_production

# Limpiar caché Redis
docker exec -it crm_redis redis-cli FLUSHALL
```

---

## 📚 Próximos Pasos

1. **Leer [ARCHITECTURE.md](ARCHITECTURE.md)** - Entender el diseño
2. **Revisar [MODULES.md](MODULES.md)** - Conocer módulos disponibles
3. **Consultar [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** - Para desarrollo

---

## 🆘 Soporte

Si encuentras problemas:

1. Consultar [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
2. Revisar logs: `docker-compose logs -f`
3. Verificar el directorio `backup_documentation_*` con documentación anterior

**Last Updated**: January 28, 2026
