# 📚 Módulos del Sistema

## Overview

El CRM está dividido en **7 módulos principales** más **sistema de autenticación** y **dashboard**. Cada módulo es independiente pero integrado.

---

## 1. 📦 Inventory Management (Gestión de Inventario)

### Funcionalidades
- ✅ Catálogo completo de productos
- ✅ Seguimiento por SKU y código de barras
- ✅ Monitoreo de niveles de stock
- ✅ Alertas de bajo stock
- ✅ Gestión de costos y precios de venta
- ✅ Categorización de productos

### Endpoints API

```
GET    /api/inventory/products              # Listar todos
POST   /api/inventory/products              # Crear producto
GET    /api/inventory/products/:id          # Obtener detalles
PUT    /api/inventory/products/:id          # Actualizar
DELETE /api/inventory/products/:id          # Eliminar
GET    /api/inventory/products/low-stock    # Alertas de bajo stock
PATCH  /api/inventory/products/:id/stock    # Ajustar stock
```

### Modelo de Datos

```typescript
interface Product {
  id: number;
  name: string;
  sku: string;
  description?: string;
  costPrice: decimal;
  salePrice: decimal;
  stockQuantity: number;
  lowStockAlert: number;
  categoryId: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 2. 👥 Customer Management (Gestión de Clientes)

### Funcionalidades
- ✅ Base de datos de clientes
- ✅ Dos tipos de clientes: Persona Individual y Empresa
- ✅ Historial de contactos
- ✅ Gestión de límites de crédito
- ✅ Seguimiento de saldos
- ✅ Búsqueda y filtrado avanzado

### Endpoints API

```
GET    /api/crm/customers                   # Listar todos
POST   /api/crm/customers                   # Crear cliente
GET    /api/crm/customers/:id               # Obtener detalles
PUT    /api/crm/customers/:id               # Actualizar
DELETE /api/crm/customers/:id               # Eliminar
GET    /api/crm/customers/search/:query     # Búsqueda
GET    /api/crm/customers/:id/history       # Historial de transacciones
```

### Modelo de Datos

```typescript
interface Customer {
  id: number;
  type: 'INDIVIDUAL' | 'BUSINESS';
  name: string;
  email?: string;
  phone: string;
  creditLimit?: decimal;
  currentBalance: decimal;
  taxId?: string;
  address?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 3. 🎯 Leads Management (Pipeline de Ventas)

### Funcionalidades
- ✅ Seguimiento de oportunidades de venta
- ✅ Workflow basado en estados (NEW → CONTACTED → QUALIFIED → PROPOSAL → WON/LOST)
- ✅ Niveles de prioridad (Low, Medium, High, Urgent)
- ✅ Seguimiento de valor estimado
- ✅ Atribución de fuente (Web, Referral, Direct, etc.)
- ✅ Gestión de contacto

### Endpoints API

```
GET    /api/crm/leads                       # Listar todos
POST   /api/crm/leads                       # Crear lead
GET    /api/crm/leads/:id                   # Obtener detalles
PUT    /api/crm/leads/:id                   # Actualizar
DELETE /api/crm/leads/:id                   # Eliminar
PATCH  /api/crm/leads/:id/status            # Cambiar estado
GET    /api/crm/leads/pipeline/summary      # Resumen del pipeline
```

### Estados del Lead

```
NEW → CONTACTED → QUALIFIED → PROPOSAL → WON
                                       → LOST
```

### Modelo de Datos

```typescript
interface Lead {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL' | 'WON' | 'LOST';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  estimatedValue?: decimal;
  source?: string;
  notes?: string;
  assignedTo?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## 4. 💰 Cash Register (Gestión de Caja)

### Funcionalidades
- ✅ Múltiples cajas registradoras
- ✅ Seguimiento de movimientos (Income/Expense)
- ✅ Registro de fechas y conceptos
- ✅ Cálculos de balance
- ✅ Historial de transacciones
- ✅ Métodos de pago (Cash, Card, Check)

### Endpoints API

```
GET    /api/cash-register/movements         # Listar movimientos
POST   /api/cash-register/movements         # Crear movimiento
GET    /api/cash-register/movements/:id     # Obtener detalles
DELETE /api/cash-register/movements/:id     # Eliminar
GET    /api/cash-register/balance           # Saldo actual
GET    /api/cash-register/balance/:date     # Saldo histórico
```

### Tipos de Movimientos

| Tipo | Descripción | Métodos |
|------|-------------|---------|
| **Income** | Dinero que entra | Cash, Card, Check, Transfer |
| **Expense** | Dinero que sale | Cash, Card, Check |

### Modelo de Datos

```typescript
interface CashMovement {
  id: number;
  type: 'INCOME' | 'EXPENSE';
  concept: string;
  amount: decimal;
  method: 'CASH' | 'CARD' | 'CHECK' | 'TRANSFER';
  reference?: string;
  notes?: string;
  registeredBy: number;
  registeredAt: Date;
}
```

---

## 5. 📊 Accounting (Contabilidad)

### Funcionalidades
- ✅ Catálogo de cuentas (100+ cuentas predefinidas)
- ✅ Generación de Estado de Resultados
- ✅ Reporte de Balance General
- ✅ Reportes por período
- ✅ Jerarquía de cuentas

### Endpoints API

```
GET    /api/accounting/accounts              # Listar cuentas
GET    /api/accounting/accounts/:id          # Detalles de cuenta
GET    /api/accounting/income-statement      # Estado de resultados
GET    /api/accounting/balance-sheet         # Balance general
GET    /api/accounting/trial-balance         # Balance de comprobación
GET    /api/accounting/reports               # Reportes personalizados
```

### Estructura de Cuentas

```
ACTIVOS (1000-1900)
├─ Activos Circulantes (1000-1400)
│  ├─ Caja y Bancos
│  ├─ Cuentas por Cobrar
│  └─ Inventario
├─ Activos No Circulantes (1500-1900)
│  ├─ Propiedad, Planta y Equipo
│  └─ Activos Intangibles

PASIVOS (2000-2900)
├─ Pasivos Circulantes (2000-2400)
│  ├─ Cuentas por Pagar
│  └─ Porción Circulante de Deuda LP
└─ Pasivos No Circulantes (2500-2900)
   └─ Deuda a Largo Plazo

PATRIMONIO (3000-3900)
├─ Capital Social
├─ Ganancias Acumuladas
└─ Ganancias del Período

INGRESOS (4000-4900)
├─ Ventas de Productos
└─ Ingresos por Servicios

GASTOS (5000-5900)
├─ Costo de Ventas
├─ Gastos Operacionales
└─ Otros Gastos
```

### Modelo de Datos

```typescript
interface ChartOfAccount {
  id: number;
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'INCOME' | 'EXPENSE';
  parentId?: number;
  balance: decimal;
  active: boolean;
}
```

---

## 6. 🛒 Point of Sale (POS)

### Funcionalidades
- ✅ Procesamiento rápido de transacciones
- ✅ Búsqueda de productos
- ✅ Carrrito de compras dinámico
- ✅ Múltiples métodos de pago
- ✅ Generación de recibos
- ✅ Seguimiento de ventas

### Endpoints API

```
POST   /api/pos/transactions                 # Crear transacción
GET    /api/pos/transactions                 # Listar transacciones
GET    /api/pos/transactions/:id             # Obtener detalles
POST   /api/pos/transactions/:id/receipt     # Generar recibo
GET    /api/pos/daily-summary                # Resumen del día
```

### Workflow POS

```
1. Escanear/buscar producto
2. Agregar a carrito
3. Repetir pasos 1-2
4. Seleccionar método de pago
5. Procesar pago
6. Generar recibo
7. Registrar transacción
```

### Modelo de Datos

```typescript
interface POSTransaction {
  id: number;
  items: TransactionItem[];
  subtotal: decimal;
  tax: decimal;
  total: decimal;
  paymentMethod: 'CASH' | 'CARD' | 'CHECK';
  customerName?: string;
  notes?: string;
  cashier: number;
  createdAt: Date;
}

interface TransactionItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: decimal;
  lineTotal: decimal;
}
```

---

## 7. 🔐 Authentication & Authorization

### Funcionalidades
- ✅ Autenticación basada en JWT
- ✅ Control de acceso basado en roles (RBAC)
- ✅ Tokens de 24 horas
- ✅ Renovación automática de tokens
- ✅ Funcionalidad de logout

### Endpoints API

```
POST   /api/auth/login                      # Iniciar sesión
POST   /api/auth/logout                     # Cerrar sesión
POST   /api/auth/refresh                    # Renovar token
GET    /api/auth/me                         # Obtener usuario actual
```

### Roles y Permisos

| Rol | Permisos |
|-----|----------|
| **ADMIN** | Acceso total a todos los módulos |
| **CASHIER** | POS, Inventory (lectura), Dashboard |
| **MANAGER** | Todos excepto configuración |

### Modelo de Datos

```typescript
interface User {
  id: number;
  email: string;
  passwordHash: string;
  role: 'ADMIN' | 'CASHIER' | 'MANAGER';
  active: boolean;
  lastLogin?: Date;
  createdAt: Date;
}

interface AuthToken {
  accessToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}
```

---

## 8. 📈 Dashboard

### Funcionalidades
- ✅ Resumen ejecutivo
- ✅ KPIs en tiempo real
- ✅ Gráficos de desempeño
- ✅ Actividad reciente
- ✅ Alertas y notificaciones

### Widgets

```
┌─────────────────────────────────────┐
│ Total Revenue (Mes)    │ Monthly Avg │
├─────────────────────────────────────┤
│ Top Products (Ventas)  │ Leads Gained│
├─────────────────────────────────────┤
│ Cash Status (Hoy)      │ Recent Apps │
├─────────────────────────────────────┤
│ Performance Chart (7 días)           │
└─────────────────────────────────────┘
```

### Métricas Clave

- Total de Ingresos (Mes/Año)
- Transacciones del Día
- Leads Calificados
- Productos en Bajo Stock
- Balance de Caja
- Tasa de Conversión

---

## 🔄 Integraciones entre Módulos

```
┌─────────────────┐
│   Inventory     │─────┐
└─────────────────┘     │
                        ▼
┌─────────────────┐   ┌────────┐
│    Customers    │◄──┤  POS   │
└─────────────────┘   └────────┘
        │                 │
        └─────┬───────────┘
              │
              ▼
        ┌──────────┐
        │ Accounting
        └──────────┘
              │
        ┌─────┴──────┐
        │            │
        ▼            ▼
    ┌────┐      ┌──────────────┐
    │Leads      │ Cash Register│
    └────┘      └──────────────┘
```

---

## 📊 Flujo de Datos Típico

### Ejemplo: Venta Completa

```
1. Inicio en POS
   └─ Buscar producto (Inventory)
      └─ Obtener cliente (Customers)
         └─ Crear transacción (POS)
            └─ Actualizar stock (Inventory)
               └─ Registrar ingreso (Cash Register)
                  └─ Crear asiento contable (Accounting)
                     └─ Generar recibo (POS)
```

---

## 🚀 Próximos Pasos

1. **Consultar [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** para implementar cambios
2. **Revisar [API_REFERENCE.md](API_REFERENCE.md)** para detalles de endpoints
3. **Leer [TROUBLESHOOTING.md](TROUBLESHOOTING.md)** para resolución de problemas

---

**Last Updated**: January 28, 2026
