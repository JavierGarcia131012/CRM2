# 🚀 GUÍA COMPLETA DE LEVANTAMIENTO DEL CRM
**Versión:** 2.0.0  
**Fecha:** 28 de Enero 2026  
**Estado:** ✅ LISTO PARA PRODUCCIÓN

---

## 📋 PRE-REQUISITOS

Antes de empezar, asegúrate de tener instalado:

- **Node.js** v18+ ([descargar aquí](https://nodejs.org/))
- **PostgreSQL** 14+ ([descargar aquí](https://www.postgresql.org/download/))
- **Redis** ([descargar aquí](https://redis.io/download)) - opcional pero recomendado
- **Git** ([descargar aquí](https://git-scm.com/))

**Verificar instalación:**
```powershell
node --version
npm --version
psql --version
redis-cli --version  # opcional
```

---

## 🔧 PASO 1: VALIDACIÓN DEL PROYECTO

Primero, valida que toda la estructura sea correcta:

```powershell
cd D:\Github\CRM
.\validate-setup.ps1
```

**Salida esperada:**
```
✅ VALIDACIÓN COMPLETADA SIN ERRORES
```

Si hay errores, revisa los mensajes y asegúrate de que todos los archivos existan.

---

## 🗄️ PASO 2: CONFIGURAR BASE DE DATOS

### 2.1 Crear base de datos PostgreSQL

```powershell
# Conectar a PostgreSQL
psql -U postgres

# En la consola psql:
CREATE DATABASE crm_db;
CREATE USER crm_user WITH PASSWORD 'crm_password_secure';
ALTER ROLE crm_user SET client_encoding TO 'utf8';
ALTER ROLE crm_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE crm_user SET default_transaction_deferrable TO on;
ALTER ROLE crm_user SET default_transaction_level TO 'read committed';
GRANT ALL PRIVILEGES ON DATABASE crm_db TO crm_user;
\q
```

### 2.2 Actualizar variables de entorno

**Edita:** `D:\Github\CRM\apps\backend\.env`

```env
# Database
DATABASE_URL="postgresql://crm_user:crm_password_secure@localhost:5432/crm_db?schema=public"

# Redis (si lo tienes instalado)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123  # o déjalo vacío si no tiene contraseña

# Server
PORT=3000
NODE_ENV=development

# JWT (cambia estas claves en producción)
JWT_SECRET=tu-super-clave-secreta-muy-segura-en-produccion
JWT_EXPIRES_IN=24h

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173,http://127.0.0.1:3000
```

---

## 📦 PASO 3: INSTALAR DEPENDENCIAS

```powershell
cd D:\Github\CRM

# Instalar dependencias del backend
npm install --workspace=apps/backend

# Instalar dependencias del frontend
npm install --workspace=apps/frontend

# Verificar que se instalaron correctamente
npm --version
npm list --workspace=apps/backend | head -20
```

---

## 🗂️ PASO 4: CONFIGURAR PRISMA

### 4.1 Generar Prisma Client

```powershell
npm run prisma:generate --workspace=apps/backend
```

**Salida esperada:**
```
✔ Generated Prisma Client
```

### 4.2 Ejecutar migraciones (crear tablas)

```powershell
npm run prisma:migrate --workspace=apps/backend
```

Cuando te pida nombre de migración, escribe algo como:
```
init
```

**Salida esperada:**
```
✅ Your database has been successfully migrated
```

### 4.3 (Opcional) Cargar datos de prueba

```powershell
npm run prisma:seed --workspace=apps/backend
```

---

## 🚀 PASO 5: INICIAR EL PROYECTO

### OPCIÓN A: Terminal única (desarrollo rápido)

```powershell
# Backend en primer plano
npm run dev:backend

# En otra terminal PowerShell
npm run dev:frontend
```

### OPCIÓN B: Docker (recomendado para producción)

```powershell
# Construir imágenes
docker-compose build

# Iniciar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f
```

### Esperar a que el servidor esté listo

```
✅ Servidor corriendo en http://localhost:3000
```

---

## 🌐 PASO 6: ACCEDER A LA APLICACIÓN

### Frontend
```
http://localhost:5173
```

### Backend API
```
http://localhost:3000/api
http://localhost:3000/health  # Health check
```

### Prisma Studio (opcional, para ver BD)
```powershell
npm run prisma:studio --workspace=apps/backend
```

Se abrirá automáticamente en `http://localhost:5555`

---

## 🧪 PASO 7: PRUEBAS Y VALIDACIÓN

### Verificar salud del API

```powershell
curl http://localhost:3000/health
```

**Respuesta esperada:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-28T22:45:30.123Z",
  "version": "2.0.0",
  "modules": ["auth", "pos", "inventory", "accounting", "cash-register", "crm", "leads"]
}
```

### Crear usuario de prueba

```powershell
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "AdminPassword123!",
    "firstName": "Admin",
    "lastName": "User",
    "organizationName": "Mi Empresa"
  }'
```

### Listar leads

```powershell
# Primero, obtén el token del login
$token = "tu-jwt-token-aqui"

curl -X GET http://localhost:3000/api/leads \
  -H "Authorization: Bearer $token"
```

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### Error: "Cannot find module"

**Solución:**
```powershell
# Limpiar e reinstalar
rm -r apps/backend/node_modules
rm -r apps/frontend/node_modules
npm install --workspace=apps/backend
npm install --workspace=apps/frontend
```

### Error: "Database connection failed"

**Verificar:**
```powershell
# Comprobar que PostgreSQL está corriendo
psql -U postgres -c "SELECT 1"

# Verifica las credenciales en .env
cat apps/backend/.env | findstr DATABASE_URL
```

### Error: "Port 3000 already in use"

**Solución:**
```powershell
# Encontrar qué proceso usa el puerto
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID)
taskkill /PID <PID> /F
```

### Error: "Redis connection refused"

**Solución (si no tienes Redis):**
- El sistema funciona sin Redis
- Comenta la línea de REDIS_PASSWORD en .env o déjala en blanco

---

## 📊 ESTRUCTURA DEL PROYECTO

```
D:\Github\CRM\
├── apps/
│   ├── backend/          # API REST con Express + Prisma
│   │   ├── src/
│   │   │   ├── modules/  # Módulos del CRM (leads, pos, etc)
│   │   │   └── shared/   # Configuración, middleware, utilidades
│   │   ├── prisma/       # Schema y migraciones
│   │   └── .env          # Variables de entorno
│   └── frontend/         # React + TypeScript + Tailwind
│       ├── src/
│       ├── public/
│       └── .env          # Variables de entorno
├── package.json          # Root monorepo
└── README.md
```

---

## 📡 MÓDULOS DISPONIBLES

| Módulo | Endpoint | Descripción |
|--------|----------|-------------|
| **Auth** | `/api/auth` | Autenticación y JWT |
| **Leads** | `/api/leads` | Gestión de prospectos |
| **CRM** | `/api/crm` | Gestión de clientes |
| **POS** | `/api/pos` | Punto de venta |
| **Inventory** | `/api/inventory` | Control de inventario |
| **Accounting** | `/api/accounting` | Contabilidad |
| **Cash Register** | `/api/cash-register` | Caja registradora |
| **Audit** | `/api/audit-logs` | Logs de auditoría |

---

## 🔒 SEGURIDAD EN PRODUCCIÓN

Antes de desplegar a producción:

1. **Cambiar JWT_SECRET en .env:**
   ```env
   JWT_SECRET=genera-una-clave-aleatoria-muy-segura
   ```

2. **Cambiar contraseñas de BD:**
   ```env
   DATABASE_URL="postgresql://new_user:new_secure_password@prod-host:5432/crm_db"
   ```

3. **Habilitar HTTPS:**
   - Instalar certificados SSL
   - Actualizar CORS_ORIGINS con dominio real

4. **Validar CORS:**
   ```env
   CORS_ORIGINS=https://tu-dominio.com,https://www.tu-dominio.com
   ```

5. **Rate limiting:**
   - Ajustar en `src/shared/middleware/rate-limit.middleware.ts`

---

## 📚 DOCUMENTACIÓN ADICIONAL

- [API Reference](./ARCHITECTURE_CONSOLIDATED.md)
- [Developer Guide](./DEVELOPER_GUIDE.md)
- [Troubleshooting](./TROUBLESHOOTING_CONSOLIDATED.md)

---

## ✅ CHECKLIST FINAL

- [ ] Validación completada sin errores
- [ ] PostgreSQL instalado y ejecutándose
- [ ] Base de datos `crm_db` creada
- [ ] Variables de .env configuradas
- [ ] Dependencias instaladas
- [ ] Prisma generado y migrado
- [ ] Backend ejecutándose en puerto 3000
- [ ] Frontend ejecutándose en puerto 5173
- [ ] Health check respondiendo correctamente
- [ ] Registrar usuario de prueba funcionando

---

## 🎉 ¡ÉXITO!

Si llegaste aquí, ¡tu CRM está listo para usar!

**Próximos pasos:**
1. Crear usuarios en el frontend
2. Cargar productos en inventario
3. Crear leads en CRM
4. Realizar primeras transacciones en POS
5. Revisar reportes de contabilidad

**Soporte:**
- Revisa los logs en `D:\Github\CRM\apps\backend\logs\`
- Abre una terminal de Prisma con `npm run prisma:studio`
- Consulta la documentación en `./docs/`

---

**¡Que disfrutes usando tu CRM! 🚀**
