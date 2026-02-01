# 🏗️ System Architecture

## Overview

CRM Enterprise es un sistema modular diseñado con **separación de capas** y **responsabilidades claras**.

---

## 📐 Arquitectura de Capas

```
┌─────────────────────────────────────────┐
│         FRONTEND (React + Vite)         │
│  ├─ UI Components (Tailwind CSS)        │
│  ├─ State Management (Zustand)          │
│  └─ API Communication (Axios)           │
└──────────────┬──────────────────────────┘
               │ HTTP/JSON
               │
┌──────────────▼──────────────────────────┐
│      BACKEND (Node.js + Express)        │
│  ├─ API Routes & Controllers            │
│  ├─ Business Logic (Services)           │
│  ├─ Database Access (Prisma ORM)        │
│  └─ Authentication (JWT)                │
└──────────────┬──────────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼────────┐    ┌──────▼────────┐
│ PostgreSQL │    │ Redis (Cache) │
│     16     │    │       7       │
└────────────┘    └───────────────┘
```

---

## 🗂️ Estructura de Módulos

### Backend - `apps/backend/src/modules/`

Cada módulo sigue el patrón **Controller → Service → Repository**:

```
├── auth/
│   ├── auth.controller.ts      # Rutas HTTP
│   ├── auth.service.ts         # Lógica de autenticación
│   ├── auth.routes.ts          # Definición de rutas
│   └── types.ts                # Interfaces específicas
│
├── inventory/
│   ├── inventory.controller.ts
│   ├── inventory.service.ts
│   ├── inventory.routes.ts
│   └── types.ts
│
├── crm/
│   ├── leads/
│   │   ├── leads.controller.ts
│   │   ├── leads.service.ts
│   │   └── leads.routes.ts
│   └── customers/
│       ├── customers.controller.ts
│       ├── customers.service.ts
│       └── customers.routes.ts
│
├── accounting/
│   ├── accounting.controller.ts
│   ├── accounting.service.ts
│   ├── accounting.routes.ts
│   └── types.ts
│
├── cash-register/
│   ├── cash-register.controller.ts
│   ├── cash-register.service.ts
│   └── cash-register.routes.ts
│
├── pos/
│   ├── pos.controller.ts
│   ├── pos.service.ts
│   └── pos.routes.ts
│
└── shared/
    ├── middleware/
    │   ├── auth.middleware.ts      # Verificar JWT
    │   ├── role.middleware.ts      # Validar roles
    │   └── error.middleware.ts     # Manejo de errores
    ├── config/
    │   ├── database.ts             # Conexión Prisma
    │   ├── redis.ts                # Conexión Redis
    │   └── env.ts                  # Variables de entorno
    └── types/
        ├── index.ts                # Tipos globales
        └── auth.ts                 # Tipos de autenticación
```

### Frontend - `apps/frontend/src/modules/`

Cada módulo incluye:

```
├── [ModuleName]/
│   ├── pages/
│   │   ├── [Module]Page.tsx        # Página principal
│   │   └── [Module]DetailPage.tsx  # Detalles
│   ├── components/
│   │   ├── [Module]List.tsx        # Listado
│   │   ├── [Module]Form.tsx        # Formulario
│   │   └── [Module]Card.tsx        # Tarjeta
│   ├── hooks/
│   │   ├── use[Module].ts          # Hook personalizado
│   │   └── use[Module]Mutations.ts # Mutaciones
│   ├── store/
│   │   └── [module].store.ts       # Zustand store
│   └── types/
│       └── [module].ts             # Tipos específicos
```

---

## 🔄 Flujo de Datos

### Ejemplo: Crear un Producto

```
1. FRONTEND
   └─ User clicks "Add Product"
      └─ ProductForm component renders
         └─ User fills form
            └─ Submit button clicked

2. API CALL
   └─ axios.post('/api/inventory/products', data)
      └─ HTTP POST request sent

3. BACKEND ROUTING
   └─ Express routes to /api/inventory/products
      └─ Calls InventoryController.createProduct()

4. BUSINESS LOGIC
   └─ InventoryService.createProduct()
      └─ Validates product data
         └─ Checks for duplicates
            └─ Generates SKU if needed

5. DATABASE
   └─ Prisma ORM creates record
      └─ INSERT INTO products VALUES (...)
         └─ PostgreSQL executes query

6. RESPONSE
   └─ Backend returns 201 + product data
      └─ Frontend receives response
         └─ Updates Zustand store
            └─ UI re-renders with new product
```

---

## 🔐 Authentication Flow

```
┌─────────────┐
│ Login Page  │
└──────┬──────┘
       │
       └──▶ POST /api/auth/login
           │
           ├─ Verify email exists
           ├─ Hash password match
           └─ Generate JWT token (24h expiry)
               │
               └──▶ Return token + user data
                   │
                   └──▶ Store in localStorage
                       │
                       ├─ Include in API headers
                       │  Authorization: Bearer <token>
                       │
                       └─ On each request:
                          ├─ Verify token validity
                          ├─ Extract user ID + role
                          └─ Enforce role permissions
```

---

## 💾 Database Schema Highlights

### Users Table
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  role ENUM ('ADMIN', 'CASHIER') DEFAULT 'CASHIER',
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Products Table
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  sku VARCHAR UNIQUE NOT NULL,
  description TEXT,
  cost_price DECIMAL(10,2),
  sale_price DECIMAL(10,2),
  stock_quantity INT DEFAULT 0,
  low_stock_alert INT,
  category_id INT REFERENCES categories(id),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Leads Table
```sql
CREATE TABLE leads (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR,
  phone VARCHAR,
  status ENUM ('NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'WON', 'LOST'),
  priority ENUM ('LOW', 'MEDIUM', 'HIGH', 'URGENT'),
  estimated_value DECIMAL(10,2),
  source VARCHAR,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎨 Frontend Component Hierarchy

```
App.tsx
├── Layout
│   ├── Header
│   ├── Sidebar (Navigation)
│   └── MainContent
│       └── Router
│           ├── DashboardPage
│           │   ├── StatsCard (reusable)
│           │   ├── ChartCard (reusable)
│           │   └── RecentActivityCard
│           │
│           ├── InventoryPage
│           │   ├── PageHeader
│           │   ├── FilterBar
│           │   └── ProductsList
│           │       └─ ProductCard[]
│           │
│           ├── LeadsPage
│           │   ├── PageHeader
│           │   └── KanbanBoard
│           │       └─ LeadCard[]
│           │
│           └── ... otros módulos
```

---

## 🚀 Performance Optimization

### Backend
- **JWT caching** - Validar tokens en memoria
- **Database indexing** - Índices en columnas frecuentes
- **Redis caching** - Cachear consultas costosas
- **Connection pooling** - Reutilizar conexiones BD

### Frontend
- **Code splitting** - Lazy loading de módulos
- **Component memoization** - React.memo para componentes
- **State management** - Zustand para estado ligero
- **Image optimization** - Compresión y formatos modernos

---

## 📡 API Design Principles

### RESTful Conventions

```
GET    /api/inventory/products          # Listar
POST   /api/inventory/products          # Crear
GET    /api/inventory/products/:id      # Obtener
PUT    /api/inventory/products/:id      # Actualizar
DELETE /api/inventory/products/:id      # Eliminar
```

### Response Format

```json
{
  "status": "success",
  "code": 200,
  "data": { /* result */ },
  "message": "Operation completed"
}
```

### Error Handling

```json
{
  "status": "error",
  "code": 400,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

---

## 🔄 Deployment Architecture

```
┌──────────────────────────────────┐
│     Internet / Users             │
└────────────────┬─────────────────┘
                 │
         ┌───────▼────────┐
         │  Nginx/Proxy   │
         │  (80, 443)     │
         └───────┬────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
┌───▼──┐    ┌───▼──┐    ┌───▼──┐
│ BE 1 │    │ BE 2 │    │ BE 3 │  (Load Balanced)
└───┬──┘    └───┬──┘    └───┬──┘
    │            │            │
    └────────────┼────────────┘
                 │
         ┌───────▼────────┐
         │  PostgreSQL    │
         │  (Primary)     │
         └───────┬────────┘
                 │
    ┌────────────▼────────────┐
    │  PostgreSQL Replica     │
    │  (Read-only)            │
    └────────────────────────┘
```

---

## 📊 Technology Decision Matrix

| Component | Technology | Razón |
|-----------|-----------|-------|
| **Frontend UI** | React 18 | Componentes reutilizables, gran comunidad |
| **State** | Zustand | Ligero, simple, sin boilerplate |
| **Build** | Vite | Rápido, hot reload, bundling óptimo |
| **Styling** | Tailwind CSS | Utility-first, consistencia |
| **Backend** | Express.js | Minimalista, flexible, Node.js ecosystem |
| **Database** | PostgreSQL | Relacional, ACID, juegos de datos grandes |
| **ORM** | Prisma | Type-safe, migrations automáticas |
| **Cache** | Redis | In-memory, rápido, compatible con Prisma |
| **Auth** | JWT | Stateless, escalable, estándar |
| **Deployment** | Docker | Consistencia dev/prod, fácil escalado |

---

**Last Updated**: January 28, 2026
