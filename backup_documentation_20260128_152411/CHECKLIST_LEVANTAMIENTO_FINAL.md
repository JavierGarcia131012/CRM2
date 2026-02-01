# ✅ CHECKLIST FINAL DE LEVANTAMIENTO

**Sistema CRM - 27 de Enero de 2026**

---

## 📋 ANTES DE LEVANTAR

### Verificaciones Previas

```
ENTORNO
─────────────────────────────────
☐ Node.js v18+ instalado
☐ npm v8+ instalado
☐ Docker instalado
☐ Docker Compose instalado
☐ Git instalado (opcional)
☐ 8GB RAM disponibles (mínimo)
☐ 2GB espacio en disco
☐ Puerto 3000 disponible (Backend)
☐ Puerto 5173 disponible (Frontend)
☐ Puerto 5432 disponible (PostgreSQL)
☐ Puerto 6379 disponible (Redis)

VERIFICAR COMANDO (Windows PowerShell):
───────────────────────────────────────
node --version
npm --version
docker --version
docker-compose --version
```

### Configuración

```
VARIABLES DE ENTORNO
─────────────────────────────────
☐ infra/docker/.env creado
☐ apps/backend/.env creado
☐ apps/frontend/.env creado
☐ DATABASE_URL configurada
☐ REDIS_HOST configurada
☐ JWT_SECRET configurada
☐ NODE_ENV = development
☐ CORS_ORIGINS configurado

ARCHIVOS CLAVE
─────────────────────────────────
☐ docker-compose.dev.yml existe
☐ prisma/schema.prisma existe
☐ backend/package.json existe
☐ frontend/package.json existe
☐ Dockerfile (backend) existe
☐ Dockerfile (frontend) existe
```

---

## 🚀 OPCIÓN 1: LEVANTAMIENTO CON DOCKER (Recomendado)

### Paso 1: Preparación

```
☐ Abrir PowerShell o CMD
☐ Navegar a: D:\Github\CRM
☐ Validar estructura correcta

Comando:
cd D:\Github\CRM
ls infra/docker/docker-compose.dev.yml
```

### Paso 2: Levantar Servicios

```
Comando:
───────
cd infra/docker
docker-compose -f docker-compose.dev.yml up -d

Esperado:
────────
✓ Creating crm-postgres
✓ Creating crm-redis
✓ Creating crm-backend
✓ Creating crm-frontend
✓ Done
```

### Paso 3: Esperar Health Checks

```
Tiempo: 30-60 segundos

Los contenedores deben estar HEALTHY

Comando para verificar:
──────────────────────
docker-compose -f docker-compose.dev.yml ps

Esperado:
────────
CONTAINER       STATUS         PORTS
crm-postgres    Up, Healthy    0.0.0.0:5432
crm-redis       Up, Healthy    0.0.0.0:6379
crm-backend     Up, Healthy    0.0.0.0:3000
crm-frontend    Up, Healthy    0.0.0.0:5173
```

### Paso 4: Verificar Servicios

```
☐ Backend responde
   curl http://localhost:3000/health
   Esperado: {"status":"ok"}

☐ Frontend carga
   curl http://localhost:5173
   Esperado: HTML response

☐ Base de datos conecta
   docker exec crm-postgres pg_isready -U postgres
   Esperado: accepting connections

☐ Redis responde
   docker exec crm-redis redis-cli PING
   Esperado: PONG
```

---

## 🚀 OPCIÓN 2: LEVANTAMIENTO MANUAL

### Paso 1: Backend - Instalar y Configurar

```
Terminal 1:
───────────
cd D:\Github\CRM\apps\backend

☐ npm install
  └─ Instala todas las dependencias

☐ npm run prisma:generate
  └─ Genera cliente Prisma

☐ npm run prisma:migrate
  └─ Aplica migraciones a BD

☐ npm run prisma:seed
  └─ Carga datos iniciales

☐ npm run dev
  └─ Inicia servidor en puerto 3000

Esperado:
────────
✓ Backend corriendo en http://localhost:3000
✓ Prisma Studio disponible en http://localhost:5555
```

### Paso 2: Frontend - Instalar y Ejecutar

```
Terminal 2:
───────────
cd D:\Github\CRM\apps\frontend

☐ npm install
  └─ Instala todas las dependencias

☐ npm run dev
  └─ Inicia servidor en puerto 5173

Esperado:
────────
✓ Frontend corriendo en http://localhost:5173
✓ Hot reload activo
```

### Paso 3: Verificar Base de Datos

```
Terminal 3 (Opcional):
──────────────────────
☐ Acceder a PostgreSQL:
   docker exec -it crm-postgres psql -U postgres -d crm_db

☐ Ver tablas:
   \dt

☐ Contar registros:
   SELECT COUNT(*) FROM users;

Esperado:
────────
✓ 10+ tablas presentes
✓ Datos cargados (usuarios de prueba)
✓ Migraciones aplicadas
```

---

## ✅ PRUEBAS DE CONECTIVIDAD

### Test 1: Backend Health

```bash
curl -X GET http://localhost:3000/health

Respuesta esperada:
{
  "status": "ok",
  "timestamp": "2026-01-27T...",
  "uptime": "..."
}

Status: ✅ PASA si responde 200
```

### Test 2: Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@crm.local",
    "password": "Password123!"
  }'

Respuesta esperada:
{
  "success": true,
  "data": {
    "token": "eyJhbGc...",
    "user": {
      "id": "...",
      "email": "admin@crm.local",
      "role": "ADMIN"
    }
  }
}

Status: ✅ PASA si responde 200 con token
```

### Test 3: API Acceso Protegido

```bash
# Usar token del test anterior
TOKEN="tu_token_aqui"

curl -X GET http://localhost:3000/api/inventory/products \
  -H "Authorization: Bearer $TOKEN"

Respuesta esperada:
{
  "success": true,
  "data": [
    {"id": "...", "name": "...", "price": 0, "stock": 0}
  ]
}

Status: ✅ PASA si responde 200
```

---

## 🌐 ACCESO FRONTEND

### Test 1: Cargar Página

```
Navegar a: http://localhost:5173

Elementos esperados:
────────────────────
☐ Página de login carga
☐ Logo visible
☐ Campo email
☐ Campo password
☐ Botón login
☐ Sin errores en consola
```

### Test 2: Login

```
☐ Ingresar email:    admin@crm.local
☐ Ingresar password: Password123!
☐ Hacer clic en Login
☐ Dashboard debe cargar

Esperado:
────────
✓ Redirecciona a dashboard
✓ Token guardado en localStorage
✓ Usuario mostrado en header
✓ Navegación visible
```

### Test 3: Navegación

```
Verificar que todos los módulos sean accesibles:
───────────────────────────────────────────────

☐ Dashboard: http://localhost:5173/dashboard
☐ Inventario: http://localhost:5173/inventory
☐ Clientes: http://localhost:5173/customers
☐ Leads: http://localhost:5173/leads
☐ Caja: http://localhost:5173/cash-register
☐ Contabilidad: http://localhost:5173/accounting
☐ POS: http://localhost:5173/pos

Esperado:
────────
✓ Todos cargan sin errores
✓ Sin 404
✓ Layout consistente
```

---

## 📊 VALIDACIÓN DE MÓDULOS

### Módulo 1: Inventario

```
☐ Página carga
☐ Listar productos funciona
☐ Crear producto:
  ├─ Abrir modal
  ├─ Llenar datos
  ├─ Guardar
  └─ Aparece en lista
☐ Editar producto funciona
☐ Eliminar producto funciona
☐ Búsqueda filtra correctamente

Status: ☐ PASA / ☐ FALLA
```

### Módulo 2: Clientes

```
☐ Página carga
☐ Listar clientes funciona
☐ Crear cliente individual:
  ├─ Abrir modal
  ├─ Seleccionar "Individual"
  ├─ Llenar datos
  ├─ Guardar
  └─ Aparece en lista
☐ Crear cliente empresa:
  ├─ Abrir modal
  ├─ Seleccionar "Empresa"
  ├─ Llenar datos
  ├─ Guardar
  └─ Aparece en lista
☐ Editar cliente funciona
☐ Eliminar cliente funciona

Status: ☐ PASA / ☐ FALLA
```

### Módulo 3: Leads

```
☐ Página carga
☐ Kanban board visible con 6 columnas:
  ├─ Nueva
  ├─ Contactada
  ├─ Interesada
  ├─ Propuesta
  ├─ Negociación
  └─ Ganada
☐ Crear lead en columna "Nueva"
☐ Mover lead entre columnas (drag & drop)
☐ Lead se actualiza en BD
☐ Eliminar lead funciona

Status: ☐ PASA / ☐ FALLA
```

### Módulo 4: Caja Registradora

```
☐ Página carga
☐ Abrir caja:
  ├─ Ingresar saldo inicial
  ├─ Guardar
  └─ Estado = ABIERTA
☐ Registrar movimiento:
  ├─ Tipo: IN
  ├─ Monto: 100
  ├─ Concepto: Venta
  ├─ Guardar
  └─ Aparece en historial
☐ Cierre de caja:
  ├─ Ingresar saldo final
  ├─ Verificar que cuadra
  ├─ Guardar
  └─ Estado = CERRADA

Status: ☐ PASA / ☐ FALLA
```

### Módulo 5: Contabilidad

```
Tabs principales:
─────────────────

TAB 1: Balance General
☐ Activos visible
☐ Pasivos visible
☐ Patrimonio visible
☐ Validación: A = P + E
☐ Período seleccionable

TAB 2: Estado de Resultados
☐ Ingresos visible
☐ Costo de Ventas visible
☐ Gastos Operativos visible
☐ Utilidad Neta calculada
☐ Números realistas

TAB 3: Ratios Financieros
☐ 8 ratios visibles:
  ├─ Razón Corriente
  ├─ Prueba Ácida
  ├─ Razón de Deuda
  ├─ ROA
  ├─ ROE
  ├─ Rotación Activos
  ├─ Cobertura Intereses
  └─ Margen Ganancia
☐ Cada ratio tiene:
  ├─ Valor numérico
  ├─ Interpretación
  └─ Benchmark

TAB 4: Flujo de Caja
☐ Flujo Operacional visible
☐ Flujo de Inversión visible
☐ Flujo Financiamiento visible
☐ Gráfico temporal visible

TAB 5: Trial Balance
☐ Tabla de cuentas completa
☐ Débitos = Créditos
☐ Balance cuadrado

Status: ☐ PASA / ☐ FALLA
```

### Módulo 6: Dashboard

```
☐ Página carga
☐ KPI cards visibles
☐ Gráficos interactivos
☐ Datos reflejan módulos
☐ Timestamps actualizados
☐ Responsivo

Status: ☐ PASA / ☐ FALLA
```

---

## 🔍 VERIFICACIONES FINALES

### Performance

```
☐ Frontend load time < 3s
  └─ Verificar: DevTools → Network

☐ API response time < 100ms
  └─ Verificar: DevTools → Network

☐ Base de datos responsiva
  └─ Verificar: Logs del backend

☐ Sin memory leaks
  └─ Verificar: DevTools → Memory

Status: ☐ ACEPTABLE / ☐ REQUIERE OPTIMIZACIÓN
```

### Errores

```
☐ NO hay errores en Frontend (Console)
☐ NO hay errores en Backend (Logs)
☐ NO hay errores en BD (Logs)
☐ NO hay warnings críticos

Comando para verificar logs:
──────────────────────────
docker-compose logs -f | grep ERROR

Esperado: Sin resultados
```

### Datos

```
☐ Usuario admin existe y puede loguearse
☐ Datos de prueba cargados
☐ Migraciones completadas
☐ Índices de BD creados

Comando para verificar:
──────────────────────
docker exec crm-postgres psql -U postgres -d crm_db -c "SELECT COUNT(*) FROM users;"

Esperado: >= 1
```

---

## 📊 RESUMEN DE VALIDACIÓN

```
BACKEND
───────────────────────────────────
API Health:              ☐ PASA / ☐ FALLA
Login:                   ☐ PASA / ☐ FALLA
Endpoints accesibles:    ☐ PASA / ☐ FALLA
BD conectada:            ☐ PASA / ☐ FALLA
Migraciones OK:          ☐ PASA / ☐ FALLA
Seed data OK:            ☐ PASA / ☐ FALLA

FRONTEND
───────────────────────────────────
Página carga:            ☐ PASA / ☐ FALLA
Login funciona:          ☐ PASA / ☐ FALLA
Dashboard visible:       ☐ PASA / ☐ FALLA
Navegación funciona:     ☐ PASA / ☐ FALLA
Responsive design:       ☐ PASA / ☐ FALLA
Sin errores JS:          ☐ PASA / ☐ FALLA

MÓDULOS
───────────────────────────────────
Inventario:              ☐ PASA / ☐ FALLA
Clientes:                ☐ PASA / ☐ FALLA
Leads:                   ☐ PASA / ☐ FALLA
Caja Registradora:       ☐ PASA / ☐ FALLA
Contabilidad:            ☐ PASA / ☐ FALLA
Dashboard:               ☐ PASA / ☐ FALLA

PERFORMANCE
───────────────────────────────────
Frontend < 3s:           ☐ PASA / ☐ FALLA
API < 100ms:             ☐ PASA / ☐ FALLA
No memory leaks:         ☐ PASA / ☐ FALLA

RESULTADO GENERAL
───────────────────────────────────
☐ TODO PASA - SISTEMA LISTO
☐ ALGUNOS FALLOS - REVISAR LOGS
☐ MÚLTIPLES FALLOS - CONTACTAR SOPORTE
```

---

## 🆘 SI ALGO FALLA

### Error: Connection Refused

```
Problema: Backend no responde

Solución:
─────────
1. Verificar que Docker está corriendo
   docker ps

2. Ver logs del backend
   docker-compose logs backend

3. Reiniciar backend
   docker-compose restart backend

4. O si es manual, restar backend:
   npm run dev
```

### Error: Port Already in Use

```
Problema: Puerto 3000 o 5173 en uso

Solución Windows:
──────────────
netstat -ano | findstr :3000
taskkill /PID <PID> /F

O cambiar puerto en docker-compose.dev.yml:
ports:
  - "3001:3000"  # Cambiar 3000 a 3001
```

### Error: Database Connection Failed

```
Problema: No conecta a PostgreSQL

Solución:
────────
1. Verificar que PostgreSQL está corriendo
   docker-compose ps | grep postgres

2. Ver logs de postgres
   docker-compose logs postgres

3. Reiniciar postgres
   docker-compose down postgres
   docker-compose up -d postgres

4. Resetear base de datos (CUIDADO):
   docker-compose down -v
   docker-compose up -d
```

### Error: Migrations Failed

```
Problema: Migraciones no se aplican

Solución:
────────
cd apps/backend

1. Ver estado
   npx prisma migrate status

2. Aplicar migraciones
   npm run prisma:migrate

3. O resetear (BORRA DATOS):
   npx prisma migrate reset
   npm run prisma:seed
```

---

## ✅ CONCLUSIÓN

```
Si TODOS los checks están ✅:
───────────────────────────────

✨ SISTEMA COMPLETAMENTE FUNCIONAL
✨ LISTO PARA OPERACIÓN
✨ LISTO PARA PRODUCCIÓN

Próximo paso:
────────────
Carga datos reales y comienza a operar
```

---

**Checklist completado**: _________________ (Fecha)
**Responsable**: __________________________ (Nombre)
**Status Final**: ☐ APROBADO / ☐ REQUIERE AJUSTES

**Documento**: CHECKLIST_LEVANTAMIENTO_FINAL.md
**Fecha**: 27 de Enero de 2026

