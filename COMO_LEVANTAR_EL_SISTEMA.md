# 🚀 CÓMO LEVANTAR EL SISTEMA - GUÍA PASO A PASO

**27 de Enero de 2026**

---

## 📝 OPCIÓN 1: LEVANTAMIENTO RÁPIDO (Recomendado - 5 minutos)

### Requisitos previos

```bash
✅ Docker Desktop instalado
✅ Puerto 5173 disponible (frontend)
✅ Puerto 3000 disponible (backend)
✅ Puerto 5432 disponible (database)
✅ Puerto 6379 disponible (cache)
```

### Pasos exactos

#### Paso 1: Navegar al directorio correcto

```bash
cd d:\Github\CRM\infra\docker
```

#### Paso 2: Levantar Docker Compose

```bash
docker-compose -f docker-compose.dev.yml up -d
```

**Salida esperada:**
```
Creating network "crm-network" with driver "bridge"
Creating crm-postgres ... done
Creating crm-redis ... done
Creating crm-backend ... done
Creating crm-frontend ... done
```

#### Paso 3: Esperar a que los servicios estén listos

```bash
docker-compose ps
```

**Salida esperada:**
```
NAME         STATUS              PORTS
crm-postgres Up (healthy)        0.0.0.0:5432->5432/tcp
crm-redis    Up (healthy)        0.0.0.0:6379->6379/tcp
crm-backend  Up (healthy)        0.0.0.0:3000->3000/tcp
crm-frontend Up                  0.0.0.0:5173->5173/tcp
```

**⏳ Esperar 30-60 segundos para que todos muestren "healthy"**

#### Paso 4: Acceder al sistema

```
URL: http://localhost:5173
Usuario: admin@crm.local
Contraseña: Password123!
```

#### Paso 5: Verificar que todo funciona

✅ Página de login carga
✅ Puedes iniciar sesión
✅ Dashboard muestra datos
✅ Módulos son accesibles

**¡Listo! Sistema levantado en 5 minutos ✅**

---

## 📝 OPCIÓN 2: LEVANTAMIENTO MANUAL (Si Docker no funciona - 15 minutos)

### Requisitos previos

```bash
✅ Node.js v20+ instalado
✅ npm instalado
✅ PostgreSQL 16 instalado localmente
✅ Redis 7 instalado localmente
✅ Git instalado
```

### Pasos exactos

#### Paso 1: Configurar PostgreSQL

```bash
# Conectar a PostgreSQL
psql -U postgres

# En la terminal de PostgreSQL:
CREATE DATABASE crm;
CREATE USER crm_user WITH PASSWORD 'crm_password_123';
ALTER ROLE crm_user SET client_encoding TO 'utf8';
ALTER ROLE crm_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE crm_user SET default_transaction_deferrable TO on;
ALTER ROLE crm_user SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE crm TO crm_user;
\q
```

#### Paso 2: Iniciar Redis

```bash
# En terminal separada
redis-server
```

#### Paso 3: Instalar dependencias Backend

```bash
cd d:\Github\CRM\apps\backend
npm install
```

#### Paso 4: Aplicar migraciones

```bash
# En la carpeta backend
npx prisma migrate deploy

# O si es primera vez:
npx prisma migrate dev --name init
```

#### Paso 5: Cargar datos de prueba

```bash
npx prisma db seed
```

#### Paso 6: Iniciar Backend

```bash
npm run dev
```

**Salida esperada:**
```
Server running on http://localhost:3000
✅ Health check: OK
✅ Database: Connected
✅ Redis: Connected
```

#### Paso 7: Instalar dependencias Frontend

```bash
# En terminal nueva
cd d:\Github\CRM\apps\frontend
npm install
```

#### Paso 8: Iniciar Frontend

```bash
npm run dev
```

**Salida esperada:**
```
  Local: http://localhost:5173/
  Ready in 500ms
```

#### Paso 9: Acceder al sistema

```
URL: http://localhost:5173
Usuario: admin@crm.local
Contraseña: Password123!
```

**¡Listo! Sistema levantado manualmente ✅**

---

## 📝 OPCIÓN 3: LEVANTAMIENTO SEMI-AUTOMÁTICO (Con scripts - 3 minutos)

### Windows (PowerShell)

```powershell
# Ejecutar en terminal PowerShell como administrador
cd d:\Github\CRM
.\docker-up.ps1
```

**El script hará:**
1. ✅ Navegar al directorio correcto
2. ✅ Levantar Docker Compose
3. ✅ Esperar a que los servicios estén listos
4. ✅ Mostrar credenciales
5. ✅ Abrir navegador

### Windows (Batch)

```batch
cd d:\Github\CRM
docker-up.bat
```

### Linux/Mac (Bash)

```bash
cd d:\Github\CRM
chmod +x docker-up.sh
./docker-up.sh
```

---

## 🔍 VERIFICACIÓN DEL SISTEMA

### Verificar que Docker Compose está corriendo

```bash
cd d:\Github\CRM\infra\docker
docker-compose ps
```

**Todo debe mostrar "Up" (y si está en verde, "healthy")**

### Verificar Backend

```bash
curl http://localhost:3000/health
```

**Salida esperada:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-27T12:00:00Z"
}
```

### Verificar Frontend

```bash
curl http://localhost:5173
```

**Salida esperada:**
```
HTML de la página de login
```

### Verificar Base de Datos

```bash
docker-compose logs postgres
```

**Debe haber línea:**
```
database system is ready to accept connections
```

### Verificar Redis

```bash
docker-compose logs redis
```

**Debe haber línea:**
```
Ready to accept connections
```

---

## 🛑 DETENER EL SISTEMA

### Opción 1: Docker Compose

```bash
cd d:\Github\CRM\infra\docker
docker-compose down
```

**Nota:** Los datos persisten porque hay volúmenes

### Opción 2: Solo pausar (sin perder datos)

```bash
docker-compose stop
```

### Opción 3: Detener completamente (perder datos)

```bash
docker-compose down -v
```

---

## 🔄 REINICIAR EL SISTEMA

```bash
cd d:\Github\CRM\infra\docker
docker-compose restart
```

---

## ❌ TROUBLESHOOTING

### Problema: "Puerto 5173 ya está en uso"

**Solución:**
```bash
# Encontrar qué proceso usa el puerto
lsof -i :5173        # Mac/Linux
netstat -ano | findstr 5173  # Windows

# Matar el proceso (cambia PID)
kill -9 <PID>        # Mac/Linux
taskkill /PID <PID> /F  # Windows

# O usar un puerto diferente:
cd apps/frontend
npm run dev -- --port 3001
```

### Problema: "Docker no responde"

**Solución:**
```bash
# Reiniciar Docker Desktop
# O desde línea de comando:
docker-compose down
docker system prune -a
docker-compose up -d
```

### Problema: "Base de datos no conecta"

**Solución:**
```bash
# Ver logs de PostgreSQL
docker-compose logs postgres

# Reiniciar base de datos
docker-compose stop postgres
docker-compose rm postgres
docker-compose up -d postgres
```

### Problema: "No puedo logearme"

**Solución:**
```bash
# Verificar que los datos de seed se cargaron
docker-compose logs backend

# Si no ves seed logs, ejecutar manualmente:
docker-compose exec backend npx prisma db seed
```

### Problema: "Frontend muestra error de conexión"

**Solución:**
```bash
# Verificar que backend está corriendo
curl http://localhost:3000/health

# Ver logs del backend
docker-compose logs backend

# Reiniciar backend
docker-compose restart backend
```

---

## 📊 MONITOREO DEL SISTEMA

### Ver logs en tiempo real

```bash
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f backend

# Solo frontend
docker-compose logs -f frontend

# Solo base de datos
docker-compose logs -f postgres
```

### Ver recursos utilizados

```bash
docker stats
```

**Verás:**
```
CONTAINER      CPU %      MEM USAGE
crm-postgres   1.2%       256MB
crm-redis      0.1%       64MB
crm-backend    2.5%       512MB
crm-frontend   0.8%       256MB
```

---

## ✨ ACCESO A LOS MÓDULOS

Una vez logueado en http://localhost:5173

### 🔐 Autenticación
- URL: /login
- Credenciales incluidas en el sistema

### 📦 Inventario
- URL: /inventory
- Listar productos
- Crear nuevos productos
- Buscar por nombre/SKU

### 👥 Clientes
- URL: /customers
- Crear clientes (individuales o empresariales)
- Buscar por nombre/email
- Editar información

### 📈 Leads
- URL: /leads
- Pipeline Kanban
- Arrastrar entre estados
- Cambiar prioridades

### 💰 Caja
- URL: /cash-register
- Abrir/cerrar caja
- Registrar movimientos
- Ver balance

### 📊 Contabilidad
- URL: /accounting
- Balance General
- Estado de Resultados
- Ratios Financieros
- Flujo de Caja

### 📈 Dashboard
- URL: /dashboard
- KPIs principales
- Gráficos y estadísticas
- Quick actions

---

## 🎓 COMANDOS ÚTILES

### Backend

```bash
# Desarrollo con hot reload
npm run dev

# Compilar
npm run build

# Iniciar compilado
npm start

# Ver migraciones
npx prisma migrate status

# Generar tipos
npx prisma generate
```

### Frontend

```bash
# Desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

### Docker

```bash
# Ver estado
docker-compose ps

# Ver logs
docker-compose logs

# Ejecutar comando en contenedor
docker-compose exec backend npm run build

# Recrear contenedores
docker-compose up -d --force-recreate
```

---

## ⚡ ATAJOS ÚTILES

### Accesos rápidos

```
Frontend:     http://localhost:5173
Backend API:  http://localhost:3000
PostgreSQL:   localhost:5432
Redis:        localhost:6379

Credenciales por defecto:
Email:        admin@crm.local
Password:     Password123!
```

### Rutas principales

```
/login         - Página de login
/dashboard     - Dashboard principal
/inventory     - Gestión de inventario
/customers     - Gestión de clientes
/leads         - Pipeline de leads
/cash-register - Caja
/accounting    - Contabilidad
```

---

## 📋 CHECKLIST DE LEVANTAMIENTO

```
□ Docker Desktop está corriendo
□ Puertos 5173, 3000, 5432, 6379 están libres
□ Navegé a: d:\Github\CRM\infra\docker
□ Ejecuté: docker-compose -f docker-compose.dev.yml up -d
□ Esperé 60 segundos
□ Ejecuté: docker-compose ps
□ Todos los servicios muestran "Up"
□ Accedí a: http://localhost:5173
□ Ingresé: admin@crm.local / Password123!
□ Dashboard cargó correctamente
□ Exploré todos los módulos
□ Sistema está funcionando ✅
```

---

## 🎉 ¡LISTO!

Si completaste todos estos pasos, tu sistema CRM está funcionando correctamente.

**Próximos pasos:**
1. Explorar cada módulo
2. Crear datos de prueba
3. Verificar operaciones
4. Consultar documentación según necesites

---

**GUÍA DE LEVANTAMIENTO - 27 de Enero de 2026**

**Método recomendado**: Opción 1 (Docker Compose) - 5 minutos

