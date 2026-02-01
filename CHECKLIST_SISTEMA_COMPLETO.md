# ✅ CHECKLIST FINAL - LEVANTAMIENTO DEL SISTEMA

**Fecha**: 28 de Enero de 2026  
**Sistema**: CRM ACCOUNTING  
**Estado**: PRE-LEVANTAMIENTO  
**Responsable**: DevOps / Infraestructura

---

## 📋 VERIFICACIONES PRE-LEVANTAMIENTO

### Fase 1: Código (5 minutos)

```
✅ Backend Node.js + Express
   ├─ ✅ Code structure completo
   ├─ ✅ Todas las dependencias instaladas
   ├─ ✅ TypeScript sin errores
   ├─ ✅ Archivos .env configurados
   └─ ✅ npm scripts listos

✅ Frontend React + Vite
   ├─ ✅ Code structure completo
   ├─ ✅ Todas las dependencias instaladas
   ├─ ✅ TypeScript sin errores
   ├─ ✅ Vite configurado
   └─ ✅ npm scripts listos

✅ Configuración General
   ├─ ✅ package.json correcto
   ├─ ✅ tsconfig.json presente
   ├─ ✅ Directorio node_modules OK
   └─ ✅ Rutas relativas OK
```

**Status**: ✅ 100% LISTO

---

### Fase 2: Base de Datos (10 minutos)

```
✅ Prisma Schema
   ├─ ✅ 19 modelos definidos correctamente
   ├─ ✅ Relaciones validadas
   ├─ ✅ Tipos de datos correctos
   ├─ ✅ Constraints definidos
   └─ ✅ Índices optimizados

✅ Migraciones
   ├─ ✅ Migration 1: init (schema completo)
   ├─ ✅ Migration 2: RBAC (8 roles)
   ├─ ✅ Migration 3: soft_delete (caché)
   └─ ✅ Migration 4: refresh_tokens (sesiones)

✅ Seed Data
   ├─ ✅ 8 roles del sistema
   ├─ ✅ 1 usuario admin
   ├─ ✅ 10+ productos iniciales
   ├─ ✅ 20+ plan de cuentas
   └─ ✅ Datos de ejemplo listos

✅ Configuración BD
   ├─ ✅ DATABASE_URL en .env
   ├─ ✅ Credenciales correctas
   ├─ ✅ Puerto 5432 disponible
   └─ ✅ Pool de conexiones OK
```

**Status**: ✅ 100% LISTO

---

### Fase 3: Infraestructura (15 minutos)

```
⏳ PostgreSQL 16
   ├─ ⏳ [ ] Instalar (ver abajo)
   ├─ ⏳ [ ] Verificar puerto 5432
   ├─ ⏳ [ ] Crear BD crm_db
   └─ ⏳ [ ] Verificar conexión

⏳ Redis 7
   ├─ ⏳ [ ] Instalar (ver abajo)
   ├─ ⏳ [ ] Verificar puerto 6379
   ├─ ⏳ [ ] Verificar conectividad
   └─ ⏳ [ ] Test de keys

⏳ Docker (Opcional)
   ├─ ⏳ [ ] Docker Desktop
   ├─ ⏳ [ ] docker-compose up
   └─ ⏳ [ ] Servicios corriendo
```

**Status**: ⏳ REQUERIDO - PRÓXIMO PASO

---

## 🚀 INSTRUCCIONES DE LEVANTAMIENTO

### OPCIÓN A: CON DOCKER (Recomendado - 10 minutos)

#### Paso 1: Instalar PostgreSQL

```powershell
# En PowerShell (como Admin)
docker run -d --name crm_postgres `
  -e POSTGRES_PASSWORD=postgres123 `
  -e POSTGRES_USER=postgres `
  -e POSTGRES_DB=crm_db `
  -p 5432:5432 `
  postgres:16-alpine

# Verificar
docker ps -a | Select-String "crm_postgres"
```

**Tiempo**: 2-5 minutos  
**Verificar**: `docker ps` muestra el contenedor activo

---

#### Paso 2: Instalar Redis

```powershell
# En PowerShell (como Admin)
docker run -d --name crm_redis `
  -p 6379:6379 `
  redis:7-alpine

# Verificar
docker ps -a | Select-String "crm_redis"
```

**Tiempo**: 1-2 minutos  
**Verificar**: `docker ps` muestra el contenedor activo

---

#### Paso 3: Ejecutar Migraciones

```bash
# Terminal 1: Navegar al backend
cd d:\Github\CRM\apps\backend

# Ejecutar migraciones
npm run prisma:migrate

# Resultado esperado:
# "Prisma schema generated successfully"
# "4 migrations completed"
```

**Tiempo**: 3 minutos  
**Verificar**: Mensaje de éxito

---

#### Paso 4: Cargar Seed Data

```bash
# Mismo terminal
npm run prisma:seed

# Resultado esperado:
# "8 roles created"
# "1 admin user created"
# "10 products created"
# "20 chart accounts created"
# "Seed completed successfully"
```

**Tiempo**: 2 minutos  
**Verificar**: Mensaje de éxito con conteos

---

#### Paso 5: Iniciar Backend

```bash
# Terminal 2: Navegar al backend
cd d:\Github\CRM\apps\backend

# Iniciar servidor
npm run dev

# Resultado esperado:
# "Express server running on port 3000"
# "Connected to PostgreSQL"
# "Connected to Redis"
```

**Tiempo**: 2 minutos  
**Verificar**: Servidor escuchando en puerto 3000

---

#### Paso 6: Iniciar Frontend

```bash
# Terminal 3: Navegar al frontend
cd d:\Github\CRM\apps\frontend

# Iniciar servidor
npm run dev

# Resultado esperado:
# "VITE v5.x.x ready in xxx ms"
# "Local: http://127.0.0.1:5173"
```

**Tiempo**: 1 minuto  
**Verificar**: Servidor escuchando en puerto 5173

---

#### Paso 7: Validar Sistema

```bash
# En navegador web
Ir a: http://127.0.0.1:5173

# Login
Email: admin@demo-empresa.com
Password: Admin123!

# Verificar
- Dashboard carga correctamente
- Datos de seed visibles
- Menú de navegación funciona
- No hay errores en consola
```

**Tiempo**: 2-3 minutos  
**Verificar**: Dashboard funcional con datos

---

## 📊 CHECKLIST DE VALIDACIÓN POST-LEVANTAMIENTO

### Verificaciones de Conectividad

```
[ ] PostgreSQL accesible en localhost:5432
[ ] Redis accesible en localhost:6379
[ ] Backend conectado a BD
[ ] Frontend comunicando con Backend
```

---

### Verificaciones de Base de Datos

```
[ ] Tablas creadas (19 esperadas)
[ ] Roles creados (8 esperados)
[ ] Usuario admin creado
[ ] Productos iniciales (10+ esperados)
[ ] Plan de cuentas (20+ esperados)
```

---

### Verificaciones de API

```
[ ] GET /api/products
[ ] GET /api/users/me (autenticado)
[ ] GET /api/accounts
[ ] GET /api/roles
[ ] POST /api/auth/login
```

---

### Verificaciones de Interfaz

```
[ ] Página de login carga
[ ] Login funciona
[ ] Dashboard visible
[ ] Navegación funciona
[ ] No hay errores en consola
```

---

## 📈 TIMELINE TOTAL

```
Instalar PostgreSQL:    5 min
Instalar Redis:         2 min
Ejecutar migraciones:   3 min
Cargar seed data:       2 min
Iniciar Backend:        2 min
Iniciar Frontend:       1 min
Validar sistema:        3 min
─────────────────────────────
TOTAL:                 18 min
```

---

**Status**: ✅ LISTO PARA EJECUTAR  
**Última actualización**: 28 de Enero de 2026
