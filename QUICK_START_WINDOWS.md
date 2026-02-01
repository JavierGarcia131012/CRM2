# 🚀 QUICK START - LEVANTAMIENTO RÁPIDO (WINDOWS)

## 5 Minutos para Levantar el Sistema

---

## ⚡ Opción 1: Docker Compose (RECOMENDADO)

### Paso 1: Abrir PowerShell o CMD

```powershell
# Navegar a la carpeta del proyecto
cd D:\Github\CRM
```

### Paso 2: Levanta los Servicios

```powershell
# Ir a Docker
cd infra\docker

# Levantar
docker-compose -f docker-compose.dev.yml up -d

# Esperar 30-60 segundos...
```

### Paso 3: Verificar Estado

```powershell
# Ver estado
docker-compose -f docker-compose.dev.yml ps

# Esperado:
# STATUS    CONTAINER          PORTS
# Up        crm-postgres       5432
# Up        crm-redis          6379
# Up        crm-backend        3000
# Up        crm-frontend       5173
```

### Paso 4: Acceder

```
Frontend: http://localhost:5173
Backend:  http://localhost:3000/api
```

### Paso 5: Login

```
Email:    admin@crm.local
Password: Password123!
```

---

## 📝 Opción 2: Manual (SIN DOCKER)

### Terminal 1 - Backend

```powershell
cd D:\Github\CRM\apps\backend

# Instalar dependencias
npm install

# Generar Prisma
npm run prisma:generate

# Migraciones (asegúrate de tener PostgreSQL corriendo localmente)
npm run prisma:migrate

# Cargar datos
npm run prisma:seed

# Levantar
npm run dev

# Esperado: Backend corriendo en http://localhost:3000
```

### Terminal 2 - Frontend

```powershell
cd D:\Github\CRM\apps\frontend

# Instalar dependencias
npm install

# Levantar
npm run dev

# Esperado: Frontend corriendo en http://localhost:5173
```

---

## 🔍 Verificaciones Rápidas

### Verificar Node.js

```powershell
node --version    # Debe ser v18+
npm --version     # Debe ser v8+
```

### Verificar Docker

```powershell
docker --version
docker-compose --version
docker ps         # Ver contenedores activos
```

### Verificar Conectividad

```powershell
# Backend
curl http://localhost:3000/health

# Frontend
curl http://localhost:5173

# Esperado: respuestas sin errores
```

---

## 🛑 Detener Servicios

```powershell
# Docker
cd D:\Github\CRM\infra\docker
docker-compose -f docker-compose.dev.yml down

# O para limpiar completamente
docker-compose -f docker-compose.dev.yml down -v
```

---

## 🔄 Reiniciar Servicios

```powershell
# Todo
docker-compose -f docker-compose.dev.yml restart

# Solo Backend
docker-compose -f docker-compose.dev.yml restart crm-backend

# Solo Frontend
docker-compose -f docker-compose.dev.yml restart crm-frontend

# Solo Base de Datos
docker-compose -f docker-compose.dev.yml restart crm-postgres
```

---

## 📊 Ver Logs

```powershell
# Todos los servicios
docker-compose -f docker-compose.dev.yml logs -f

# Solo Backend
docker-compose -f docker-compose.dev.yml logs -f backend

# Solo Frontend
docker-compose -f docker-compose.dev.yml logs -f frontend

# Solo Base de Datos
docker-compose -f docker-compose.dev.yml logs -f postgres

# Últimas 50 líneas
docker-compose -f docker-compose.dev.yml logs --tail=50
```

---

## 🔧 Solución de Problemas

### Error: "Port already in use"

```powershell
# Windows - Ver qué usa el puerto 3000
netstat -ano | findstr :3000

# Matar el proceso
taskkill /PID <PID> /F

# O cambiar el puerto en docker-compose.dev.yml
```

### Error: "Connection refused"

```powershell
# Asegurate que Docker está corriendo
docker ps

# Si no, reinicia Docker

# O chequea los logs
docker-compose -f docker-compose.dev.yml logs
```

### Error: "Module not found"

```powershell
# Backend
cd apps\backend
rm -r node_modules
npm install

# Frontend
cd apps\frontend
rm -r node_modules
npm install
```

### Base de Datos No Sincroniza

```powershell
cd apps\backend

# Ver estado
npx prisma migrate status

# Resetear (CUIDADO: BORRA DATOS)
npx prisma migrate reset

# O ejecutar manualmente
npm run prisma:migrate
npm run prisma:seed
```

---

## 📱 Accesos Rápidos

| Servicio | URL/Host | Usuario | Contraseña |
|----------|----------|---------|------------|
| Frontend | http://localhost:5173 | admin@crm.local | Password123! |
| Backend API | http://localhost:3000/api | - | - |
| PostgreSQL | localhost:5432 | postgres | postgres123 |
| Redis | localhost:6379 | - | redis123 |
| Prisma Studio | http://localhost:5555 | - | - |

---

## 📚 Documentos Relacionados

- [LEVANTAMIENTO_COMPLETO.md](./LEVANTAMIENTO_COMPLETO.md) - Guía detallada
- [ESTADO_SISTEMA_ENERO_27.md](./ESTADO_SISTEMA_ENERO_27.md) - Estado actual
- [QUICK_START.md](./QUICK_START.md) - Quick start original

---

## 🎯 Próximos Pasos Después de Levantar

1. ✅ Login en http://localhost:5173
2. ✅ Explorar Dashboard
3. ✅ Verificar Inventario
4. ✅ Crear un cliente de prueba
5. ✅ Ver módulo de Contabilidad
6. ✅ Testear todos los módulos

---

## 💡 Tips

- Usa `docker-compose logs -f` para debuggear en tiempo real
- Todos los servicios tienen health checks automáticos
- Los datos persisten en volúmenes Docker
- Acceso a BD: `docker exec -it crm-postgres psql -U postgres -d crm_db`
- Redis CLI: `docker exec -it crm-redis redis-cli`

---

**Tiempo estimado**: 5-10 minutos

**Status**: ✅ TODO LISTO

