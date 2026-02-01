# 🚀 GUÍA DE LEVANTAMIENTO PASO A PASO

**Generada**: 28 de Enero de 2026  
**Versión**: 2.0.0  
**Duración estimada**: 10-15 minutos

---

## 📋 PRE-REQUISITOS VERIFICADOS ✅

- ✅ Node.js v23.11.0
- ✅ npm 10.9.2
- ✅ Backend código listo
- ✅ Frontend código listo
- ✅ Prisma schema válido
- ✅ 4 migraciones disponibles
- ✅ Seed data completo

**FALTANTES (instalar ahora)**:
- ❌ PostgreSQL 16
- ❌ Redis 7
- ❌ Docker o instalación local

---

## 🔧 OPCIÓN A: LEVANTAMIENTO CON DOCKER (Recomendado)

### Paso 1: Iniciar PostgreSQL

```bash
# Ejecutar en PowerShell/CMD
docker run -d --name crm_postgres ^
  -e POSTGRES_PASSWORD=postgres123 ^
  -e POSTGRES_USER=postgres ^
  -e POSTGRES_DB=crm_db ^
  -p 5432:5432 ^
  postgres:16

# Esperar 10 segundos...
timeout /t 10

# Verificar que está corriendo
docker ps | findstr postgres
# Debe mostrar: crm_postgres con estado "Up"
```

### Paso 2: Iniciar Redis

```bash
docker run -d --name crm_redis ^
  -p 6379:6379 ^
  redis:7-alpine

# Verificar
docker ps | findstr redis
# Debe mostrar: crm_redis con estado "Up"
```

### Paso 3: Ejecutar Migraciones

```bash
cd d:\Github\CRM\apps\backend

# Generar cliente Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Verificar estado
npx prisma migrate status
```

### Paso 4: Cargar Datos Iniciales (IMPORTANTE)

```bash
# Seguir en apps/backend
npm run prisma:seed

# Salida esperada:
# ✓ Roles creados
# ✓ Admin user creado
# ✓ Productos creados
# ✓ Cuentas contables creadas
# ✓ Seed completado
```

### Paso 5: Levantar Backend

```bash
# Seguir en apps/backend
npm run dev

# Salida esperada:
# ✓ Server running on http://localhost:3000
# ✓ Connected to database
# ✓ Connected to Redis
```

**⚠️ Mantener esta ventana abierta**

### Paso 6: Levantar Frontend (Nueva Terminal)

```bash
# Abrir nueva PowerShell
cd d:\Github\CRM\apps\frontend
npm run dev

# Salida esperada:
# ✓ VITE v5.x
# ✓ Local: http://127.0.0.1:5173
# ✓ Network: use --host to access
```

### Paso 7: Acceder a la Aplicación

```
Abrir navegador:
URL: http://127.0.0.1:5173

Login con:
Email: admin@demo-empresa.com
Password: Admin123!
```

**✅ Sistema listo para usar**

---

## 🔧 OPCIÓN B: LEVANTAMIENTO LOCAL (Sin Docker)

### Paso 1: Instalar PostgreSQL Local

**Windows**:
1. Descargar: https://www.postgresql.org/download/windows/
2. Ejecutar instalador
3. Usuario: postgres
4. Contraseña: postgres123
5. Puerto: 5432
6. Database: crear "crm_db"

**Verificar instalación**:
```bash
psql -U postgres -h localhost -d crm_db -c "SELECT 1;"
# Debe retornar: 1
```

### Paso 2: Instalar Redis Local

**Windows (WSL2)**:
```bash
# Instalar WSL si no lo tiene
wsl --install

# En WSL:
wsl sudo apt-get update
wsl sudo apt-get install redis-server
wsl redis-server

# Verificar (otra terminal WSL)
wsl redis-cli ping
# Debe retornar: PONG
```

### Paso 3 - 7: Idem a Opción A

```bash
cd d:\Github\CRM\apps\backend
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

---

## ✅ VERIFICACIÓN POST-LEVANTAMIENTO

### Test 1: PostgreSQL Conectado

```bash
# Terminal donde corre backend
# Debe ver en logs:
# ✓ Connected to PostgreSQL
# ✓ All migrations applied
```

### Test 2: Redis Conectado

```bash
# Terminal donde corre backend
# Debe ver en logs:
# ✓ Connected to Redis
```

### Test 3: API Health

```bash
# Terminal de comandos
curl http://localhost:3000/health
# Respuesta: 200 OK con { status: "ok" }
```

### Test 4: Login Funciona

```bash
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\": \"admin@demo-empresa.com\", \"password\": \"Admin123!\"}"

# Respuesta esperada:
# {
#   "accessToken": "eyJhbGc...",
#   "user": {
#     "id": "...",
#     "email": "admin@demo-empresa.com",
#     "role": "SUPER_ADMIN"
#   }
# }
```

### Test 5: Base de Datos Tiene Datos

```bash
psql -U postgres -h localhost -d crm_db -c "SELECT COUNT(*) FROM \"User\";"
# Debe retornar: 1 (al menos el admin)

psql -U postgres -h localhost -d crm_db -c "SELECT COUNT(*) FROM \"Role\";"
# Debe retornar: 8 (SUPER_ADMIN, ADMIN, etc.)

psql -U postgres -h localhost -d crm_db -c "SELECT COUNT(*) FROM \"Product\";"
# Debe retornar: 5+ productos de ejemplo
```

### Test 6: Frontend Carga

```
Acceder a: http://127.0.0.1:5173
Debe ver: Página de login con logo
Login con: admin@demo-empresa.com / Admin123!
Debe ver: Dashboard con datos
```

---

## 🔄 COMANDOS ÚTILES DURANTE DESARROLLO

### Backend

```bash
# Iniciar en modo desarrollo con hot reload
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar versión compilada
npm start

# Abrir Prisma Studio (interfaz gráfica)
npm run prisma:studio
# URL: http://localhost:5555

# Ver estado de migraciones
npx prisma migrate status

# Reset de base de datos (⚠️ borra todo)
npx prisma migrate reset
```

### Frontend

```bash
# Desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview

# Lint de código
npm run lint
```

### Docker

```bash
# Ver contenedores corriendo
docker ps

# Ver logs de PostgreSQL
docker logs crm_postgres -f

# Ver logs de Redis
docker logs crm_redis -f

# Detener servicios
docker stop crm_postgres crm_redis

# Reanudar servicios
docker start crm_postgres crm_redis

# Eliminar contenedores (⚠️ borra datos)
docker rm crm_postgres crm_redis
```

---

## 📊 ESTRUCTURA DE DATOS ESPERADA

### Usuarios
- admin@demo-empresa.com (SUPER_ADMIN)
- Contraseña: Admin123!

### Roles (8)
1. SUPER_ADMIN
2. ADMIN
3. FINANCE
4. HR
5. SALES_MANAGER
6. CASHIER
7. WAREHOUSE
8. SUPPORT

### Productos (5+)
- Laptop Dell XPS
- Mouse Logitech
- Teclado Mecánico
- Monitor LG
- Webcam Logitech

### Cuentas Contables (Chart of Accounts)
- 1000+: Activos
- 2000+: Pasivos
- 3000+: Patrimonio
- 4000+: Ingresos
- 5000+: Gastos

---

## 🆘 SOLUCIÓN RÁPIDA DE PROBLEMAS

### "Connection refused: localhost:5432"
```bash
# PostgreSQL no está corriendo
docker run -d --name crm_postgres \
  -e POSTGRES_PASSWORD=postgres123 \
  -p 5432:5432 postgres:16
```

### "Connection refused: localhost:6379"
```bash
# Redis no está corriendo
docker run -d --name crm_redis \
  -p 6379:6379 redis:7-alpine
```

### "Migración falla"
```bash
# Resetear BD (borra datos)
cd apps/backend
npx prisma migrate reset
npm run prisma:seed
```

### "Login falla"
```bash
# Verificar que seed fue ejecutado
npm run prisma:seed

# Ver usuarios en BD
psql -U postgres -h localhost -d crm_db \
  -c "SELECT email FROM \"User\";"
```

### "Puerto 3000 ya en uso"
```bash
# Buscar proceso en puerto 3000
netstat -ano | findstr :3000

# Terminar proceso (cambiar PID)
taskkill /PID <PID> /F
```

### "Frontend no carga estilos"
```bash
# Limpiar caché y reinstalar
cd apps/frontend
rm -r node_modules
npm install
npm run dev
```

---

## 📝 CHECKLIST FINAL

### Antes de iniciar
- [ ] PostgreSQL descargado o Docker instalado
- [ ] Redis descargado o Docker instalado
- [ ] Node.js 20+ instalado
- [ ] .env backend configurado

### Durante levantamiento
- [ ] PostgreSQL corriendo (puerto 5432)
- [ ] Redis corriendo (puerto 6379)
- [ ] Migraciones ejecutadas sin errores
- [ ] Seed insertado correctamente
- [ ] Backend sin errores (puerto 3000)
- [ ] Frontend sin errores (puerto 5173)

### Después de levantar
- [ ] API responde en localhost:3000/health
- [ ] Login exitoso
- [ ] Dashboard carga
- [ ] Datos visibles en tablas
- [ ] Sin errores en consola

---

## 📞 REFERENCIAS ÚTILES

- **Documentación Backend**: [README_CONSOLIDATED.md](README_CONSOLIDATED.md)
- **Documentación Frontend**: [README_CONSOLIDATED.md](README_CONSOLIDATED.md)
- **API Reference**: [API_REFERENCE_CONSOLIDATED.md](API_REFERENCE_CONSOLIDATED.md)
- **Troubleshooting**: [TROUBLESHOOTING_CONSOLIDATED.md](TROUBLESHOOTING_CONSOLIDATED.md)
- **Architecture**: [ARCHITECTURE_CONSOLIDATED.md](ARCHITECTURE_CONSOLIDATED.md)

---

## ⏱️ TIMELINE ESTIMADO

```
Paso 1 (PostgreSQL):   2 min
Paso 2 (Redis):        1 min
Paso 3 (Migraciones):  3 min
Paso 4 (Seed):         2 min
Paso 5 (Backend):      2 min
Paso 6 (Frontend):     2 min
Paso 7 (Test):         1 min
━━━━━━━━━━━━━━━━━━━━━━━━
TOTAL:                 15 min
```

---

**Guía generada**: 28 de Enero de 2026  
**Sistema**: CRM Enterprise v2.0.0  
**Estado**: ✅ Listo para levantar
