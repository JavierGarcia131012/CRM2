# 🚀 GUÍA COMPLETA - CÓMO LEVANTAR EL CRM ENTERPRISE

## Opciones de Inicio

Tienes 2 opciones para levantar el CRM:

### ✅ OPCIÓN 1: CON DOCKER (RECOMENDADO - MÁS FÁCIL)

**Requisitos:**
- Docker Desktop instalado
- Mínimo 4GB RAM disponible

**Pasos:**

1. **En Windows (Batch):**
   ```batch
   # Abre CMD o PowerShell y ejecuta:
   docker-up.bat
   ```

2. **En Windows (PowerShell):**
   ```powershell
   # Abre PowerShell y ejecuta:
   .\docker-up.ps1
   ```

3. **En Mac/Linux (Bash):**
   ```bash
   bash docker-up.sh
   ```

**¡Eso es todo!** El script hará:
- ✅ Levantar PostgreSQL
- ✅ Levantar Redis
- ✅ Levantar Backend
- ✅ Levantar Frontend
- ✅ Ejecutar migraciones
- ✅ Cargar datos de ejemplo

Luego accede a: **http://localhost:5173**

---

### ✅ OPCIÓN 2: SIN DOCKER (LOCAL)

**Requisitos:**
- Node.js 18+ instalado
- PostgreSQL 14+ corriendo en localhost:5432
- Redis corriendo en localhost:6379
- npm 9+ instalado

**Pasos:**

1. **En Windows (Batch):**
   ```batch
   local-start.bat
   ```

2. **En Windows (PowerShell):**
   ```powershell
   .\local-start.ps1
   ```

3. **En Mac/Linux (Bash):**
   ```bash
   bash local-start.sh
   ```

**El script hará:**
- ✅ Instalar dependencias del backend
- ✅ Generar cliente Prisma
- ✅ Ejecutar migraciones
- ✅ Cargar datos de ejemplo
- ✅ Instalar dependencias del frontend

**Luego, en DOS terminales diferentes ejecuta:**

Terminal 1 (Backend):
```bash
cd apps/backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd apps/frontend
npm run dev
```

---

## 📱 Acceso a la Aplicación

| Servicio | URL | Puerto |
|----------|-----|--------|
| **Frontend** | http://localhost:5173 | 5173 |
| **Backend/API** | http://localhost:3000 | 3000 |
| **Health Check** | http://localhost:3000/health | 3000 |
| **PostgreSQL** | localhost | 5432 |
| **Redis** | localhost | 6379 |

---

## 🔐 Credenciales de Ejemplo

```
Email:    admin@miempresa.com
Password: Admin123!
```

---

## 📦 Módulos Disponibles

El CRM Enterprise incluye:

1. **Dashboard** 📊
   - Estadísticas generales
   - Ventas por período
   - Top productos
   - Clientes principales

2. **Punto de Venta (POS)** 🛒
   - Venta rápida
   - Búsqueda de productos
   - Carrito interactivo
   - Múltiples métodos de pago
   - Recibos personalizados

3. **Inventario** 📦
   - Gestión de productos
   - Control de stock
   - Alertas de stock bajo
   - Categorías y códigos de barras

4. **Clientes** 👥
   - Listado de clientes
   - Información de contacto
   - Historial de compras
   - Crédito disponible

5. **CRM / Leads** 🎯
   - Pipeline de ventas
   - Gestión de leads
   - Estados personalizables
   - Seguimiento de oportunidades

6. **Caja Registradora** 🏪
   - Apertura/Cierre de caja
   - Arqueo automático
   - Reportes de movimientos
   - Cuadratura de caja

7. **Contabilidad** 📄
   - Libro mayor
   - Partida doble
   - Reportes financieros
   - Balances

---

## 🛠️ Comandos Útiles

### Docker

```bash
# Ver estado de servicios
docker-compose -f infra/docker/docker-compose.dev.yml ps

# Ver logs en tiempo real
docker-compose -f infra/docker/docker-compose.dev.yml logs -f

# Parar servicios
docker-compose -f infra/docker/docker-compose.dev.yml down

# Parar y limpiar volúmenes
docker-compose -f infra/docker/docker-compose.dev.yml down -v

# Reiniciar un servicio
docker-compose -f infra/docker/docker-compose.dev.yml restart backend
```

### Backend

```bash
cd apps/backend

# Iniciar en desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar migraciones
npx prisma migrate dev

# Abrir Prisma Studio (GUI)
npx prisma studio

# Cargar datos de ejemplo
npm run prisma:seed

# Linter
npm run lint
```

### Frontend

```bash
cd apps/frontend

# Iniciar en desarrollo
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview

# Linter
npm run lint
```

---

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
# Reinstala dependencias
npm install

# O si usas Docker:
docker-compose -f infra/docker/docker-compose.dev.yml exec backend npm install
docker-compose -f infra/docker/docker-compose.dev.yml exec frontend npm install
```

### Error: "Connection refused" (Base de datos)
- Verifica que PostgreSQL esté corriendo
- Verifica que el puerto 5432 esté disponible
- Revisa el .env con la URL correcta

### Error: "Redis connection failed"
- Verifica que Redis esté corriendo
- Verifica que el puerto 6379 esté disponible
- Revisa el .env con la configuración correcta

### Error: "Port already in use"
- Backend (3000):
  ```bash
  # Windows
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:3000 | xargs kill -9
  ```

- Frontend (5173):
  ```bash
  # Windows
  netstat -ano | findstr :5173
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:5173 | xargs kill -9
  ```

### Error: "Prisma migration failed"
```bash
# Resetea la base de datos (CUIDADO - Elimina datos)
npx prisma migrate reset
```

---

## 📊 Estructura del Proyecto

```
CRM/
├── apps/
│   ├── backend/          # API Express + Prisma
│   │   ├── src/
│   │   │   ├── modules/  # Auth, POS, Inventory, etc.
│   │   │   ├── shared/   # Config, middleware, utils
│   │   │   └── main.ts   # Punto de entrada
│   │   ├── prisma/       # Schema y migraciones
│   │   └── package.json
│   └── frontend/         # React + Vite
│       ├── src/
│       │   ├── modules/  # Pages de cada módulo
│       │   ├── shared/   # Componentes, hooks, stores
│       │   └── App.tsx
│       └── package.json
├── infra/
│   └── docker/          # Docker Compose
├── docs/                # Documentación
└── README.md
```

---

## 🔑 Variables de Entorno

### Backend (.env)

```dotenv
# Database
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/crm_db?schema=public

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=super-secret-jwt-key-change-in-production-12345
JWT_EXPIRES_IN=24h

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend (.env)

```dotenv
VITE_API_URL=http://localhost:3000/api
```

### Docker (.env en infra/docker/)

```dotenv
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=postgres123
REDIS_PASSWORD=redis123
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-characters
JWT_EXPIRATION=24h
```

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa los logs:
   ```bash
   docker-compose -f infra/docker/docker-compose.dev.yml logs -f backend
   docker-compose -f infra/docker/docker-compose.dev.yml logs -f frontend
   ```

2. Verifica que todos los servicios estén corriendo:
   ```bash
   docker-compose -f infra/docker/docker-compose.dev.yml ps
   ```

3. Reinicia los servicios:
   ```bash
   docker-compose -f infra/docker/docker-compose.dev.yml restart
   ```

---

## 🎯 Próximos Pasos

Una vez que el CRM esté corriendo:

1. ✅ Accede a http://localhost:5173
2. ✅ Inicia sesión con las credenciales de ejemplo
3. ✅ Explora los módulos disponibles
4. ✅ Crea tus primeros datos (productos, clientes, etc.)
5. ✅ Realiza una venta de prueba en POS
6. ✅ Revisa reportes en Contabilidad

¡Disfruta del CRM Enterprise! 🚀
