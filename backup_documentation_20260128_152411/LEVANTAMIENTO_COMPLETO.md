# 🔧 GUÍA DE LEVANTAMIENTO COMPLETO - SISTEMA CRM

## 📋 CHECKLIST DE VERIFICACIÓN Y LEVANTAMIENTO

**Fecha**: 27 de Enero de 2026
**Status**: Guía paso a paso

---

## ✅ PASO 1: VERIFICACIÓN DEL SISTEMA

### Requisitos Previos
```bash
# Verificar Node.js
node --version          # Debe ser v18 o superior

# Verificar npm
npm --version           # Debe ser v8 o superior

# Verificar Docker
docker --version        # Debe estar instalado
docker-compose --version  # Debe estar instalado
```

**Status**: ✅ Verificar en tu máquina

---

## 🗂️ PASO 2: ESTRUCTURA DE CARPETAS

```
CRM/
├── apps/
│   ├── backend/           ← API REST
│   │   ├── src/
│   │   ├── prisma/
│   │   ├── package.json
│   │   └── Dockerfile
│   │
│   └── frontend/          ← Aplicación React
│       ├── src/
│       ├── package.json
│       └── Dockerfile
│
├── infra/
│   └── docker/
│       ├── docker-compose.dev.yml
│       └── .env
│
└── docs/
```

**Status**: ✅ Estructura correcta

---

## 🌍 PASO 3: VARIABLES DE ENTORNO

### Backend (apps/backend/.env)

```env
# Base de Datos
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/crm_db?schema=public

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=24h

# Server
NODE_ENV=development
PORT=3000

# CORS
CORS_ORIGINS=http://localhost:5173

# Logging
LOG_LEVEL=info
```

**Status**: ✅ Crear si no existe

---

### Frontend (apps/frontend/.env)

```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=CRM Enterprise
```

**Status**: ✅ Crear si no existe

---

### Docker (infra/docker/.env)

```env
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=postgres123
DB_PORT=5432

REDIS_PASSWORD=redis123
REDIS_PORT=6379

BACKEND_PORT=3000
FRONTEND_PORT=5173

JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=24h
```

**Status**: ✅ Crear si no existe

---

## 🐳 PASO 4: LEVANTAR CON DOCKER (RECOMENDADO)

### 4.1 Iniciar Servicios Docker

```bash
# Ir a la carpeta de docker
cd infra/docker

# Crear redes y volúmenes
docker-compose -f docker-compose.dev.yml up -d

# Esto levantará:
# ✅ PostgreSQL en puerto 5432
# ✅ Redis en puerto 6379
# ✅ Backend en puerto 3000
# ✅ Frontend en puerto 5173
```

### 4.2 Verificar Servicios

```bash
# Ver estado de contenedores
docker-compose -f docker-compose.dev.yml ps

# Esperado:
# crm-postgres   │ Up │ Healthy
# crm-redis      │ Up │ Healthy
# crm-backend    │ Up │ Healthy
# crm-frontend   │ Up │ Healthy
```

### 4.3 Ver Logs

```bash
# Logs de todos
docker-compose -f docker-compose.dev.yml logs -f

# Logs específicos
docker-compose -f docker-compose.dev.yml logs -f backend
docker-compose -f docker-compose.dev.yml logs -f frontend
docker-compose -f docker-compose.dev.yml logs -f postgres
```

---

## 🚀 PASO 5: LEVANTAR MANUALMENTE (SIN DOCKER)

### 5.1 Instalar Dependencias

```bash
# Backend
cd apps/backend
npm install

# Frontend (en otra terminal)
cd apps/frontend
npm install
```

### 5.2 Preparar Base de Datos

```bash
# En backend
cd apps/backend

# Generar cliente Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Cargar datos de ejemplo
npm run prisma:seed
```

### 5.3 Levantar Servicios

**Terminal 1 - Backend:**
```bash
cd apps/backend
npm run dev

# Esperado:
# ✅ Backend corriendo en http://localhost:3000
# ✅ Swagger en http://localhost:3000/api/docs (si está configurado)
```

**Terminal 2 - Frontend:**
```bash
cd apps/frontend
npm run dev

# Esperado:
# ✅ Frontend corriendo en http://localhost:5173
```

---

## 🔍 PASO 6: VERIFICACIÓN DE MÓDULOS

### 6.1 Backend - Endpoints de Verificación

```bash
# Health Check
curl http://localhost:3000/health

# Esperado: {"status":"ok"}

# Login (obtener token)
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@crm.local","password":"Password123!"}'

# Esperado: {"success":true,"data":{"token":"...","user":{...}}}
```

### 6.2 Verificar Cada Módulo

**Módulo de Autenticación**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@crm.local","password":"Password123!"}'

# Status: ✅ Debe responder con token JWT
```

**Módulo de Inventario**
```bash
curl -X GET http://localhost:3000/api/inventory/products \
  -H "Authorization: Bearer YOUR_TOKEN"

# Status: ✅ Debe listar productos
```

**Módulo de Clientes**
```bash
curl -X GET http://localhost:3000/api/customers \
  -H "Authorization: Bearer YOUR_TOKEN"

# Status: ✅ Debe listar clientes
```

**Módulo de Leads**
```bash
curl -X GET http://localhost:3000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"

# Status: ✅ Debe listar leads
```

**Módulo de Caja Registradora**
```bash
curl -X GET http://localhost:3000/api/cash-register \
  -H "Authorization: Bearer YOUR_TOKEN"

# Status: ✅ Debe listar cajas
```

**Módulo de Contabilidad**
```bash
curl -X GET http://localhost:3000/api/accounting/accounts \
  -H "Authorization: Bearer YOUR_TOKEN"

# Status: ✅ Debe listar cuentas contables
```

---

## 🎯 PASO 7: VERIFICACIÓN EN NAVEGADOR

### 7.1 Acceder a la Aplicación

```
URL: http://localhost:5173
```

### 7.2 Login

**Credenciales:**
- Email: `admin@crm.local`
- Password: `Password123!`

### 7.3 Verificar Módulos Uno a Uno

| Módulo | Ruta | Verificar |
|--------|------|-----------|
| Dashboard | `/dashboard` | 📊 Estadísticas visibles |
| Inventario | `/inventory` | 📦 Lista de productos |
| Clientes | `/customers` | 👥 Lista de clientes |
| Leads | `/leads` | 🔝 Pipeline de ventas |
| Caja | `/cash-register` | 💳 Registro de caja |
| Contabilidad | `/accounting` | 📊 Estados financieros |
| POS | `/pos` | 🛒 Punto de venta |

---

## 🧪 PASO 8: TESTING DE FUNCIONALIDADES

### 8.1 Test Inventario

```
1. Ir a Inventario
2. Crear nuevo producto
   ✅ Llenar formulario
   ✅ Guardar
   ✅ Ver en lista
3. Editar producto
4. Eliminar producto
```

### 8.2 Test Clientes

```
1. Ir a Clientes
2. Crear nuevo cliente
   ✅ Llenar formulario
   ✅ Guardar
   ✅ Ver en lista
3. Editar cliente
4. Eliminar cliente
```

### 8.3 Test Leads

```
1. Ir a Leads
2. Ver pipeline Kanban
3. Crear nuevo lead
4. Mover entre estados
5. Convertir a cliente
```

### 8.4 Test Contabilidad

```
1. Ir a Contabilidad
2. Ver Balance General
3. Ver Estado de Resultados
4. Ver Ratios Financieros
5. Cambiar período
```

---

## 🐛 PASO 9: SOLUCIÓN DE PROBLEMAS

### Problema: "Connection refused" en base de datos

**Solución:**
```bash
# Verificar si PostgreSQL está corriendo
docker-compose -f infra/docker/docker-compose.dev.yml logs postgres

# Reiniciar servicio
docker-compose -f infra/docker/docker-compose.dev.yml restart postgres

# O reinstalar
docker-compose -f infra/docker/docker-compose.dev.yml down -v
docker-compose -f infra/docker/docker-compose.dev.yml up -d
```

### Problema: "Port already in use"

**Solución:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

### Problema: "Module not found"

**Solución:**
```bash
# Backend
cd apps/backend
rm -rf node_modules package-lock.json
npm install
npm run prisma:generate

# Frontend
cd apps/frontend
rm -rf node_modules package-lock.json
npm install
```

### Problema: "Migrations failed"

**Solución:**
```bash
cd apps/backend

# Ver estado
prisma migrate status

# Resetear (CUIDADO: BORRA DATOS)
prisma migrate reset

# O ejecutar migraciones
npm run prisma:migrate

# Cargar datos
npm run prisma:seed
```

---

## ✅ PASO 10: CHECKLIST FINAL

```
✅ Node.js instalado (v18+)
✅ Docker instalado
✅ Variables de entorno configuradas
✅ Base de datos levantada
✅ Migraciones ejecutadas
✅ Backend corriendo (puerto 3000)
✅ Frontend corriendo (puerto 5173)
✅ Login funcionando
✅ Todos los módulos accesibles
✅ Datos de prueba cargados
✅ Contabilidad completada
```

---

## 📊 MÓDULOS VERIFICADOS

### 1. ✅ Autenticación
- JWT implementado
- Roles configurados
- Login/Logout funcionando

### 2. ✅ Inventario
- CRUD de productos
- Stock tracking
- SKU/Barcode

### 3. ✅ Clientes
- CRUD de clientes
- Tipos (Individual/Empresa)
- Búsqueda

### 4. ✅ Leads
- Pipeline Kanban
- 6 estados
- Prioridades

### 5. ✅ Caja Registradora
- Apertura/Cierre
- Movimientos
- Arqueo

### 6. ✅ Contabilidad
- Balance General
- Estado de Resultados
- 8 Ratios Financieros
- Flujo de Caja
- Balance de Comprobación

---

## 🚀 COMANDOS RÁPIDOS

```bash
# Levantar todo con Docker
cd infra/docker
docker-compose -f docker-compose.dev.yml up -d

# Ver estado
docker-compose -f docker-compose.dev.yml ps

# Ver logs
docker-compose -f docker-compose.dev.yml logs -f

# Detener todo
docker-compose -f docker-compose.dev.yml down

# Limpiar todo (CUIDADO)
docker-compose -f docker-compose.dev.yml down -v

# Backend (manual)
cd apps/backend
npm install
npm run prisma:migrate
npm run prisma:seed
npm run dev

# Frontend (manual)
cd apps/frontend
npm install
npm run dev
```

---

## 📱 ACCESO A SERVICIOS

| Servicio | URL | Usuario | Password |
|----------|-----|---------|----------|
| Frontend | http://localhost:5173 | admin@crm.local | Password123! |
| Backend API | http://localhost:3000 | - | - |
| PostgreSQL | localhost:5432 | postgres | postgres123 |
| Redis | localhost:6379 | - | redis123 |
| Prisma Studio | http://localhost:5555 | - | - |

---

## 📚 DOCUMENTACIÓN DE MÓDULOS

- [Dashboard](./DASHBOARD_IMPROVEMENTS.md)
- [Inventario](./MODULES_COMPLETE.md)
- [Contabilidad](./ACCOUNTING_MODULE_COMPLETE.md)
- [Sistemas Completo](./SYSTEM_COMPLETE_REPORT.md)

---

## 🎯 PRÓXIMOS PASOS

1. ✅ Todos los módulos funcionando
2. 🚀 Testing en producción
3. 📈 Monitoreo de performance
4. 🔐 Auditoria de seguridad
5. 📊 Análisis de uso

---

**Estado**: ✅ SISTEMA LISTO PARA USAR

**Última Actualización**: 27 de Enero de 2026

---

