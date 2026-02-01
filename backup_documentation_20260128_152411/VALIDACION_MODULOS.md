# ✅ VALIDACIÓN DE MÓDULOS - GUÍA INTERACTIVA

## 📋 Validación Completa del Sistema

Después de levantar el sistema, sigue esta guía paso a paso para validar que todos los módulos funcionan correctamente.

---

## 🚀 Requisitos Previos

- [ ] Sistema levantado (Backend + Frontend + BD)
- [ ] Frontend accesible en http://localhost:5173
- [ ] Backend accesible en http://localhost:3000
- [ ] Terminal con acceso a comandos curl o Postman

---

## 1️⃣ AUTENTICACIÓN - Login/Logout

### ✅ Test en Frontend

1. **Abrir** http://localhost:5173
2. **Deberías ver** página de login
3. **Llenar credenciales**:
   - Email: `admin@crm.local`
   - Password: `Password123!`
4. **Click en Login**
5. **Verificar**: Dashboard debe cargar ✅

### ✅ Test en Backend

```bash
# Obtener token
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@crm.local\",\"password\":\"Password123!\"}"

# Esperado:
# {
#   "success": true,
#   "data": {
#     "token": "eyJhbGciOiJIUzI1NiIs...",
#     "user": { "id": "...", "email": "admin@crm.local", "role": "ADMIN" }
#   }
# }

# Guardar el token para los siguientes tests
TOKEN="tu_token_aqui"
```

### ✅ Checklist
- [ ] Login exitoso
- [ ] Token JWT generado
- [ ] Usuario redirigido a Dashboard
- [ ] Logout funciona

---

## 2️⃣ DASHBOARD - Visualización General

### ✅ Test en Frontend

1. **Estar logueado**
2. **Ir a** http://localhost:5173/dashboard
3. **Verificar elementos**:
   - [ ] Widgets de estadísticas visibles
   - [ ] Gráficos cargando
   - [ ] Números actualizándose
   - [ ] Responsive en móvil

### ✅ Elementos Esperados

```
Dashboard
├── Tarjeta: Total de Ventas
├── Tarjeta: Ingresos del Mes
├── Tarjeta: Productos Bajo Stock
├── Gráfico: Ventas por Mes
├── Tabla: Últimas Transacciones
└── Estado: Leads por Etapa
```

### ✅ Checklist
- [ ] Dashboard carga
- [ ] Todos los widgets visibles
- [ ] Gráficos interactivos
- [ ] Números realistas

---

## 3️⃣ INVENTARIO - Gestión de Productos

### ✅ Test en Frontend

**Navegar a Inventario:**

```
1. Menú Lateral → Inventario
2. URL: http://localhost:5173/inventory
```

**Crear Producto:**

```
1. Click "Nuevo Producto" o botón +
2. Llenar formulario:
   - Nombre: "Laptop HP"
   - SKU: "LAP-001"
   - Barcode: "123456789"
   - Precio: "1200"
   - Stock: "50"
   - Categoría: "Electrónica"
3. Click "Guardar"
4. Verificar: Producto aparece en lista ✅
```

**Editar Producto:**

```
1. Seleccionar producto de la lista
2. Click "Editar"
3. Cambiar precio a "1150"
4. Click "Guardar"
5. Verificar: Precio actualizado ✅
```

**Eliminar Producto:**

```
1. Seleccionar producto
2. Click "Eliminar"
3. Confirmar
4. Verificar: Producto desaparece de lista ✅
```

### ✅ Test en Backend

```bash
TOKEN="tu_token"

# Listar productos
curl -X GET http://localhost:3000/api/inventory/products \
  -H "Authorization: Bearer $TOKEN"

# Crear producto
curl -X POST http://localhost:3000/api/inventory/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Monitor Dell",
    "sku": "MON-001",
    "barcode": "987654321",
    "price": 299,
    "stock": 20,
    "category": "Electrónica"
  }'

# Esperado: {success: true, data: {id: "...", ...}}

# Obtener un producto
curl -X GET http://localhost:3000/api/inventory/products/PRODUCT_ID \
  -H "Authorization: Bearer $TOKEN"

# Actualizar
curl -X PUT http://localhost:3000/api/inventory/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"price": 279}'

# Eliminar
curl -X DELETE http://localhost:3000/api/inventory/products/PRODUCT_ID \
  -H "Authorization: Bearer $TOKEN"
```

### ✅ Checklist
- [ ] Lista de productos carga
- [ ] Crear producto funciona
- [ ] Editar actualiza datos
- [ ] Eliminar remueve producto
- [ ] Búsqueda funciona
- [ ] Stock se visualiza correctamente

---

## 4️⃣ CLIENTES - Gestión de Contactos

### ✅ Test en Frontend

**Navegar a Clientes:**

```
1. Menú Lateral → Clientes
2. URL: http://localhost:5173/customers
```

**Crear Cliente Individual:**

```
1. Click "Nuevo Cliente"
2. Tipo: Individual
3. Llenar:
   - Nombre: "Juan Pérez"
   - Email: "juan@email.com"
   - Teléfono: "555-1234"
   - Dirección: "Calle 123"
4. Click "Guardar"
5. Verificar: Cliente en lista ✅
```

**Crear Cliente Empresa:**

```
1. Click "Nuevo Cliente"
2. Tipo: Empresa
3. Llenar:
   - Nombre Empresa: "Acme Corp"
   - RIF/NIT: "12345678"
   - Email: "info@acme.com"
   - Representante: "Carlos García"
4. Click "Guardar"
5. Verificar: Empresa en lista ✅
```

### ✅ Test en Backend

```bash
TOKEN="tu_token"

# Listar clientes
curl -X GET http://localhost:3000/api/customers \
  -H "Authorization: Bearer $TOKEN"

# Crear cliente individual
curl -X POST http://localhost:3000/api/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "type": "INDIVIDUAL",
    "firstName": "Maria",
    "lastName": "García",
    "email": "maria@email.com",
    "phone": "555-5678",
    "address": "Avenida 456"
  }'

# Crear cliente empresa
curl -X POST http://localhost:3000/api/customers \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "type": "BUSINESS",
    "name": "TechSolutions Inc",
    "taxId": "98765432",
    "email": "sales@techsolutions.com",
    "phone": "555-9999",
    "address": "Blvd Principal 789"
  }'
```

### ✅ Checklist
- [ ] Clientes se listan
- [ ] Crear cliente funciona
- [ ] Soporta tipos Individual y Empresa
- [ ] Búsqueda filtra
- [ ] Editar actualiza
- [ ] Eliminar remueve

---

## 5️⃣ LEADS - Pipeline de Ventas

### ✅ Test en Frontend

**Navegar a Leads:**

```
1. Menú Lateral → Leads
2. URL: http://localhost:5173/leads
```

**Ver Pipeline Kanban:**

```
1. Deberías ver columnas:
   - Nueva
   - Contactada
   - Interesada
   - Propuesta
   - Negociación
   - Ganada

2. Cada columna debe tener leads (si hay datos)
```

**Crear Lead:**

```
1. Click "Nuevo Lead" o columna "Nueva"
2. Llenar:
   - Nombre: "Prospect ABC"
   - Email: "prospect@abc.com"
   - Teléfono: "555-0000"
   - Empresa: "ABC Corp"
   - Valor: "5000"
   - Prioridad: "Alta"
3. Click "Guardar"
4. Lead aparece en columna "Nueva" ✅
```

**Mover Lead:**

```
1. Arrastra lead a otra columna (ej: "Contactada")
2. Verifica que se actualiza ✅
```

### ✅ Test en Backend

```bash
TOKEN="tu_token"

# Listar leads
curl -X GET http://localhost:3000/api/leads \
  -H "Authorization: Bearer $TOKEN"

# Crear lead
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "New Lead",
    "email": "newlead@company.com",
    "phone": "555-1111",
    "company": "Company XYZ",
    "value": 3000,
    "priority": "MEDIUM",
    "status": "NEW"
  }'

# Actualizar estado
curl -X PUT http://localhost:3000/api/leads/LEAD_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"status": "CONTACTED"}'
```

### ✅ Checklist
- [ ] Pipeline Kanban visible
- [ ] 6 estados presentes
- [ ] Crear lead funciona
- [ ] Mover lead actualiza estado
- [ ] Prioridades asignables
- [ ] Conversión a cliente posible

---

## 6️⃣ CAJA REGISTRADORA - Movimientos de Dinero

### ✅ Test en Frontend

**Navegar a Caja:**

```
1. Menú Lateral → Caja Registradora
2. URL: http://localhost:5173/cash-register
```

**Abrir Caja:**

```
1. Click "Abrir Caja"
2. Saldo inicial: "500"
3. Notas: "Caja del día 27"
4. Click "Abrir"
5. Estado debe cambiar a "ABIERTA" ✅
```

**Registrar Movimiento:**

```
1. Click "Nuevo Movimiento"
2. Tipo: "ENTRADA"
3. Monto: "100"
4. Concepto: "Venta contado"
5. Click "Registrar"
6. Movimiento aparece en historial ✅
```

**Arqueo de Caja:**

```
1. Click "Arqueo"
2. Saldo esperado debe ser: 500 (inicial) + 100 (entrada)
3. Saldo físico: "600"
4. Click "Validar"
5. Resultado: Cuadrado ✅
```

**Cierre de Caja:**

```
1. Click "Cerrar Caja"
2. Confirmar
3. Estado debe cambiar a "CERRADA" ✅
```

### ✅ Test en Backend

```bash
TOKEN="tu_token"

# Abrir caja
curl -X POST http://localhost:3000/api/cash-register/open \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "initialBalance": 500,
    "notes": "Caja principal"
  }'

# Registrar movimiento
curl -X POST http://localhost:3000/api/cash-register/movements \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "type": "IN",
    "amount": 150,
    "concept": "Venta",
    "reference": "INV-001"
  }'

# Listar movimientos
curl -X GET http://localhost:3000/api/cash-register/movements \
  -H "Authorization: Bearer $TOKEN"

# Cerrar caja
curl -X POST http://localhost:3000/api/cash-register/close \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"finalBalance": 650}'
```

### ✅ Checklist
- [ ] Abrir caja funciona
- [ ] Registrar movimientos funciona
- [ ] Historial se visualiza
- [ ] Arqueo calcula correctamente
- [ ] Cierre funciona
- [ ] Balance cuadra

---

## 7️⃣ CONTABILIDAD - Estados Financieros

### ✅ Test en Frontend

**Navegar a Contabilidad:**

```
1. Menú Lateral → Contabilidad
2. URL: http://localhost:5173/accounting
```

**Tab 1: Balance General**

```
Deberías ver:
├── Activos
│   ├── Activos Circulantes (suma)
│   └── Activos Fijos (suma)
├── Pasivos
│   ├── Pasivos Circulantes
│   └── Pasivos Largo Plazo
└── Patrimonio

Verificar: Activos = Pasivos + Patrimonio ✅
```

**Tab 2: Estado de Resultados**

```
Deberías ver:
├── Ingresos
├── Costo de Ventas
├── Ganancias Brutas
├── Gastos Operativos
├── EBIT
└── Utilidad Neta

Números deben ser realistas ✅
```

**Tab 3: Ratios Financieros**

```
Deberías ver 8 ratios:
1. Razón Corriente (Current Ratio)
2. Prueba Ácida (Quick Ratio)
3. Razón de Deuda (Debt Ratio)
4. ROA (Return on Assets)
5. ROE (Return on Equity)
6. Rotación de Activos (Asset Turnover)
7. Cobertura de Intereses (Interest Coverage)
8. Margen de Ganancia (Profit Margin)

Cada uno debe tener:
- Valor calculado
- Interpretación
- Benchmark (si aplica)
```

**Tab 4: Flujo de Caja**

```
Deberías ver:
├── Flujo Operacional
├── Flujo de Inversión
├── Flujo de Financiamiento
└── Cambio Neto en Caja

Con gráfico temporal ✅
```

**Tab 5: Balance de Comprobación**

```
Deberías ver tabla con:
├── Cuentas (todas las contables)
├── Débitos
├── Créditos
└── Saldo (Debit o Credit)

Verificar: Total Débitos = Total Créditos ✅
```

### ✅ Test en Backend

```bash
TOKEN="tu_token"

# 1. Obtener Balance General
curl -X GET "http://localhost:3000/api/accounting/balance-sheet?period=2026-01" \
  -H "Authorization: Bearer $TOKEN"

# Esperado:
# {
#   "period": "2026-01",
#   "assets": { "current": X, "fixed": Y, "total": Z },
#   "liabilities": { "current": A, "longTerm": B, "total": C },
#   "equity": { "total": D },
#   "validations": { "balanced": true }
# }

# 2. Obtener Estado de Resultados
curl -X GET "http://localhost:3000/api/accounting/income-statement?period=2026-01" \
  -H "Authorization: Bearer $TOKEN"

# Esperado:
# {
#   "period": "2026-01",
#   "revenue": X,
#   "costOfGoodsSold": Y,
#   "grossProfit": Z,
#   "operatingExpenses": A,
#   "operatingIncome": B,
#   "netIncome": C
# }

# 3. Obtener Ratios Financieros
curl -X GET "http://localhost:3000/api/accounting/ratios?period=2026-01" \
  -H "Authorization: Bearer $TOKEN"

# Esperado:
# {
#   "period": "2026-01",
#   "liquidity": {
#     "currentRatio": 1.5,
#     "quickRatio": 1.2
#   },
#   "solvency": {
#     "debtRatio": 0.4,
#     "interestCoverage": 3.5
#   },
#   "profitability": {
#     "roa": 0.15,
#     "roe": 0.25,
#     "profitMargin": 0.20
#   },
#   "efficiency": {
#     "assetTurnover": 2.5
#   }
# }

# 4. Obtener Trial Balance
curl -X GET "http://localhost:3000/api/accounting/trial-balance?period=2026-01" \
  -H "Authorization: Bearer $TOKEN"

# Esperado:
# {
#   "period": "2026-01",
#   "accounts": [
#     { "code": "1001", "name": "Caja", "debit": 5000, "credit": 0, "balance": "DEBIT" },
#     ...
#   ],
#   "totals": { "debit": X, "credit": X },
#   "balanced": true
# }

# 5. Obtener Flujo de Caja
curl -X GET "http://localhost:3000/api/accounting/cash-flow?period=2026-01" \
  -H "Authorization: Bearer $TOKEN"
```

### ✅ Checklist
- [ ] Balance General carga
- [ ] Balance cuadra (A = P + E)
- [ ] Estado de Resultados correcto
- [ ] 8 Ratios calculados
- [ ] Ratios tienen valores realistas
- [ ] Flujo de Caja visible
- [ ] Trial Balance cuadra
- [ ] Cambiar período funciona

---

## 8️⃣ POS - Punto de Venta (Opcional)

### ✅ Test en Frontend

**Navegar a POS:**

```
1. Menú Lateral → POS (si está habilitado)
2. URL: http://localhost:5173/pos
```

**Estado Esperado:**
- [ ] Interfaz cargable
- [ ] Búsqueda de productos funciona
- [ ] Carrito visible
- [ ] Totales calculan
- [ ] Métodos de pago disponibles

---

## 📊 RESUMEN DE VALIDACIÓN

Completa después de verificar todos los módulos:

```
✅ Autenticación:     [PASÓ / FALLÓ]
✅ Dashboard:         [PASÓ / FALLÓ]
✅ Inventario:        [PASÓ / FALLÓ]
✅ Clientes:          [PASÓ / FALLÓ]
✅ Leads:             [PASÓ / FALLÓ]
✅ Caja Registradora: [PASÓ / FALLÓ]
✅ Contabilidad:      [PASÓ / FALLÓ]
✅ POS:               [PASÓ / FALLÓ]

RESULTADO GENERAL: [COMPLETAMENTE FUNCIONAL / REQUIERE AJUSTES]
```

---

## 🐛 Logs para Debugging

Si algo falla, chequea los logs:

```bash
# Backend
docker-compose -f docker-compose.dev.yml logs backend

# Frontend
docker-compose -f docker-compose.dev.yml logs frontend

# BD
docker-compose -f docker-compose.dev.yml logs postgres

# Todo
docker-compose -f docker-compose.dev.yml logs -f
```

---

## 🎯 Próximos Pasos

1. ✅ Validación completa exitosa
2. 🚀 Carga de datos reales
3. 📊 Testing de performance
4. 🔐 Auditoria de seguridad
5. 📱 Testing en móvil
6. 👥 Testing multi-usuario

---

**Estado**: ✅ GUÍA COMPLETA

**Última actualización**: 27 de Enero de 2026

