# 🆘 Troubleshooting & Common Issues

## 🚨 Problemas Comunes

### 1. Puerto ya está en uso

**Síntoma**: `Error: listen EADDRINUSE: address already in use :::3000`

**Solución**:

```powershell
# Encontrar proceso usando puerto 3000
netstat -ano | findstr :3000

# Si encuentra algo, terminar el proceso (reemplazar 12345 con el PID)
taskkill /PID 12345 /F

# Para port 5173 (Frontend)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Para port 5432 (PostgreSQL)
netstat -ano | findstr :5432
```

---

### 2. Error: No puede conectar a la base de datos

**Síntoma**:
```
Error: connect ECONNREFUSED 127.0.0.1:5432
or
Error: Client connection failed (ECONNREFUSED)
```

**Soluciones**:

#### Con Docker:
```bash
# Verificar que el contenedor PostgreSQL está corriendo
docker ps | findstr postgres

# Si no está, reiniciar Docker Compose
docker-compose -f infra/docker/docker-compose.dev.yml down
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# Esperar 30-60 segundos a que PostgreSQL esté listo
# Verificar logs
docker-compose logs postgres
```

#### Local:
```bash
# Verificar PostgreSQL está instalado y corriendo
# En Windows, revisar Services (services.msc)

# Verificar conexión
psql -U postgres -h localhost -c "SELECT version();"

# Si falla, instalar PostgreSQL desde: https://www.postgresql.org/download/
```

#### Verificar credenciales en `.env`:
```env
DATABASE_URL=postgresql://crm_user:YourPassword@localhost:5432/crm_production
# Asegurar que:
# - Usuario existe: crm_user
# - Contraseña es correcta
# - Database existe: crm_production
# - Host/Puerto son correctos
```

---

### 3. Error: Redis connection refused

**Síntoma**:
```
Error: connect ECONNREFUSED 127.0.0.1:6379
or
Error: ERR Client sent AUTH, but no password is set
```

**Soluciones**:

#### Con Docker:
```bash
# Verificar contenedor Redis
docker ps | findstr redis

# Ver logs
docker-compose logs redis

# Reiniciar
docker-compose restart redis
```

#### Local:
```bash
# Instalar Redis desde: https://github.com/microsoftarchive/redis/releases

# Iniciar Redis
redis-server

# O con WSL2:
wsl redis-server

# Verificar conexión
redis-cli ping
# Debe retornar: PONG
```

#### Verificar en `.env`:
```env
REDIS_URL=redis://:YourPassword@localhost:6379/0
# Si falta contraseña, comentar la línea REDIS_PASSWORD
```

---

### 4. Error de Autenticación: Token inválido o expirado

**Síntoma**:
```
401 Unauthorized
or
"Token expired" message
```

**Soluciones**:

```bash
# 1. Limpiar localStorage en el navegador
# - Abrir DevTools (F12)
# - Ir a Application/Storage → LocalStorage
# - Eliminar todos los items

# 2. Volver a hacer login

# 3. Si persiste, verificar JWT_SECRET en .env
# - Debe tener mínimo 32 caracteres
# - Debe ser único por ambiente
```

---

### 5. Error: "Cant find module" o "Cannot find file"

**Síntoma**:
```
Cannot find module '@/components'
or
ENOENT: no such file or directory
```

**Soluciones**:

#### Backend:
```bash
cd apps/backend
npm install
npm run build

# Si usa TypeScript paths, verificar tsconfig.json
cat tsconfig.json | grep "baseUrl\|paths"
```

#### Frontend:
```bash
cd apps/frontend
npm install
npm run dev

# Verificar vite.config.ts tiene alias configurado
cat vite.config.ts | grep "@/"
```

---

### 6. Error: Node version incompatible

**Síntoma**:
```
Error: The engine "node" is incompatible with this module
```

**Solución**:

```bash
# Verificar versión actual
node --version
# Debe ser 20.x o superior

# Actualizar Node
# Windows: Descargar de https://nodejs.org/
# WSL/Linux: nvm install 20

# Verificar npm también
npm --version
# Debe ser 10.x o superior
```

---

### 7. Error: Docker build falla

**Síntoma**:
```
Error processing tar file(exit status 1): open /path/to/file: no such file
or
Step X/Y : FROM node:20 - image not found
```

**Soluciones**:

```bash
# Reconstruir sin cache
docker-compose -f infra/docker/docker-compose.dev.yml build --no-cache

# O eliminar todo y empezar fresh
docker-compose -f infra/docker/docker-compose.dev.yml down -v
docker system prune -a --volumes
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# Verificar Docker está actualizado
docker --version
docker-compose --version
```

---

### 8. Error: CORS (Cross-Origin Request Blocked)

**Síntoma**:
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solución**:

Verificar en backend `apps/backend/src/main.ts`:

```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://127.0.0.1:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

Verificar en `.env`:
```env
FRONTEND_URL=http://127.0.0.1:5173
API_HOST=http://localhost:3000
```

---

### 9. Error: Base de datos vacía o faltan datos

**Síntoma**:
```
No products showing in Inventory
or
Cannot login (no admin user)
```

**Soluciones**:

```bash
# Con Docker:
cd apps/backend
docker-compose -f infra/docker/docker-compose.dev.yml exec backend npm run seed

# Local:
npx prisma migrate dev
npm run seed

# Verificar datos en BD
psql -U crm_user -d crm_production -c "SELECT * FROM users LIMIT 5;"
```

---

### 10. Error: Prisma migration conflictos

**Síntoma**:
```
The current database schema is not in sync with your migrations
```

**Soluciones**:

```bash
# Opción 1: Reset database (pierde datos)
npx prisma migrate reset

# Opción 2: Crear migration de reconciliación
npx prisma migrate dev --name fix_schema

# Opción 3: Ver estado
npx prisma migrate status

# Opción 4: Manual
npx prisma db push --skip-generate
```

---

## 🔍 Debugging

### Habilitar logs detallados

```bash
# Backend (Node.js)
set DEBUG=*
npm run dev

# Frontend (Vite)
npm run dev -- --debug

# Docker
docker-compose logs -f --all
```

### Verificar conectividad

```bash
# Ping a backend
curl http://localhost:3000/health

# Ping a frontend
curl http://127.0.0.1:5173

# Test API endpoint
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:3000/api/inventory/products
```

---

## 📋 Checklist de Diagnóstico

- [ ] ¿Node.js 20.x está instalado?
- [ ] ¿PostgreSQL está corriendo?
- [ ] ¿Redis está disponible?
- [ ] ¿Puertos (3000, 5173, 5432, 6379) están libres?
- [ ] ¿.env tiene todas las variables requeridas?
- [ ] ¿npm dependencies están instaladas?
- [ ] ¿Migraciones de base de datos ejecutadas?
- [ ] ¿Docker daemon está corriendo (si usa Docker)?

---

## 📞 Información de Diagnóstico

Cuando reporten un issue, incluir:

```bash
# Información del sistema
node --version
npm --version
docker --version
docker-compose --version

# Logs del error
# Backend: npm run dev output
# Frontend: npm run dev output
# Docker: docker-compose logs

# Conectividad
curl -v http://localhost:3000
curl -v http://127.0.0.1:5173
```

---

## 🔗 Recursos Útiles

- **Node.js Docs**: https://nodejs.org/docs/
- **Express Documentation**: https://expressjs.com/
- **React Documentation**: https://react.dev/
- **Prisma Docs**: https://www.prisma.io/docs/
- **PostgreSQL Docs**: https://www.postgresql.org/docs/
- **Redis Docs**: https://redis.io/documentation/
- **Docker Docs**: https://docs.docker.com/

---

**Last Updated**: January 28, 2026
