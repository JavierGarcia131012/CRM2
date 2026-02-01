# 📚 API Reference

## Base URL

```
http://localhost:3000/api
```

## Authentication

Todos los endpoints (excepto `/auth/login`) requieren header:

```
Authorization: Bearer <accessToken>
```

---

## 🔐 Authentication Endpoints

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@demo-empresa.com",
  "password": "Admin123!"
}
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "expiresIn": 86400,
    "user": {
      "id": 1,
      "email": "admin@demo-empresa.com",
      "role": "ADMIN"
    }
  }
}
```

---

### Refresh Token

```http
POST /auth/refresh
Authorization: Bearer <accessToken>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

### Logout

```http
POST /auth/logout
Authorization: Bearer <accessToken>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "message": "Logged out successfully"
}
```

---

## 📦 Inventory Endpoints

### Listar Productos

```http
GET /inventory/products?page=1&limit=20&search=producto
Authorization: Bearer <token>
```

**Query Parameters**:
- `page` (integer) - Número de página (default: 1)
- `limit` (integer) - Resultados por página (default: 20)
- `search` (string) - Buscar por nombre o SKU
- `category` (integer) - Filtrar por categoría
- `lowStock` (boolean) - Solo productos en bajo stock

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "Laptop Dell XPS",
      "sku": "DELL-XPS-001",
      "description": "High-end laptop",
      "costPrice": 800.00,
      "salePrice": 1200.00,
      "stockQuantity": 15,
      "lowStockAlert": 5,
      "categoryId": 1,
      "active": true,
      "createdAt": "2026-01-15T10:30:00Z",
      "updatedAt": "2026-01-28T15:45:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 245,
    "pages": 13
  }
}
```

---

### Obtener Producto

```http
GET /inventory/products/:id
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "Laptop Dell XPS",
    "sku": "DELL-XPS-001",
    "description": "High-end laptop",
    "costPrice": 800.00,
    "salePrice": 1200.00,
    "stockQuantity": 15,
    "lowStockAlert": 5,
    "categoryId": 1,
    "active": true,
    "createdAt": "2026-01-15T10:30:00Z",
    "updatedAt": "2026-01-28T15:45:00Z"
  }
}
```

---

### Crear Producto

```http
POST /inventory/products
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Laptop Dell XPS",
  "sku": "DELL-XPS-001",
  "description": "High-end laptop",
  "costPrice": 800.00,
  "salePrice": 1200.00,
  "stockQuantity": 15,
  "lowStockAlert": 5,
  "categoryId": 1
}
```

**Response**: `201 Created`
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "Laptop Dell XPS",
    "sku": "DELL-XPS-001",
    "description": "High-end laptop",
    "costPrice": 800.00,
    "salePrice": 1200.00,
    "stockQuantity": 15,
    "lowStockAlert": 5,
    "categoryId": 1,
    "active": true,
    "createdAt": "2026-01-28T16:00:00Z",
    "updatedAt": "2026-01-28T16:00:00Z"
  }
}
```

---

### Actualizar Producto

```http
PUT /inventory/products/:id
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Laptop Dell XPS 15",
  "salePrice": 1300.00,
  "stockQuantity": 20
}
```

**Response**: `200 OK`

---

### Eliminar Producto

```http
DELETE /inventory/products/:id
Authorization: Bearer <token>
```

**Response**: `204 No Content`

---

### Ajustar Stock

```http
PATCH /inventory/products/:id/stock
Content-Type: application/json
Authorization: Bearer <token>

{
  "adjustment": 5,
  "reason": "Stock adjustment due to physical count",
  "type": "ADD" // or "SUBTRACT"
}
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "previousStock": 15,
    "currentStock": 20,
    "adjustment": 5
  }
}
```

---

## 👥 Customers Endpoints

### Listar Clientes

```http
GET /crm/customers?page=1&limit=20&type=INDIVIDUAL&search=Juan
Authorization: Bearer <token>
```

**Query Parameters**:
- `page` (integer)
- `limit` (integer)
- `type` ('INDIVIDUAL' | 'BUSINESS')
- `search` (string)
- `active` (boolean)

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "type": "INDIVIDUAL",
      "name": "Juan García",
      "email": "juan@example.com",
      "phone": "+34 666 123 456",
      "creditLimit": 5000.00,
      "currentBalance": 1200.50,
      "taxId": "12345678A",
      "address": "Calle Principal 123, 28000 Madrid",
      "active": true,
      "createdAt": "2026-01-10T12:00:00Z",
      "updatedAt": "2026-01-28T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 450,
    "pages": 23
  }
}
```

---

### Crear Cliente

```http
POST /crm/customers
Content-Type: application/json
Authorization: Bearer <token>

{
  "type": "INDIVIDUAL",
  "name": "Juan García",
  "email": "juan@example.com",
  "phone": "+34 666 123 456",
  "creditLimit": 5000.00,
  "taxId": "12345678A",
  "address": "Calle Principal 123, 28000 Madrid"
}
```

**Response**: `201 Created`

---

## 🎯 Leads Endpoints

### Listar Leads

```http
GET /crm/leads?status=NEW&priority=HIGH&assignedTo=1
Authorization: Bearer <token>
```

**Query Parameters**:
- `status` ('NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL' | 'WON' | 'LOST')
- `priority` ('LOW' | 'MEDIUM' | 'HIGH' | 'URGENT')
- `assignedTo` (integer)
- `search` (string)

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "name": "Acme Corp",
      "email": "contact@acme.com",
      "phone": "+34 91 123 4567",
      "status": "QUALIFIED",
      "priority": "HIGH",
      "estimatedValue": 25000.00,
      "source": "LinkedIn",
      "notes": "Interested in bulk order",
      "assignedTo": 1,
      "createdAt": "2026-01-20T09:30:00Z",
      "updatedAt": "2026-01-28T14:15:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 156,
    "pages": 8
  }
}
```

---

### Crear Lead

```http
POST /crm/leads
Content-Type: application/json
Authorization: Bearer <token>

{
  "name": "Acme Corp",
  "email": "contact@acme.com",
  "phone": "+34 91 123 4567",
  "priority": "HIGH",
  "source": "LinkedIn",
  "notes": "Interested in bulk order"
}
```

**Response**: `201 Created`

---

### Cambiar Estado de Lead

```http
PATCH /crm/leads/:id/status
Content-Type: application/json
Authorization: Bearer <token>

{
  "status": "PROPOSAL",
  "notes": "Sent proposal on 2026-01-28"
}
```

**Response**: `200 OK`

---

## 💰 Cash Register Endpoints

### Listar Movimientos

```http
GET /cash-register/movements?date=2026-01-28&type=INCOME
Authorization: Bearer <token>
```

**Query Parameters**:
- `date` (ISO date)
- `type` ('INCOME' | 'EXPENSE')
- `method` ('CASH' | 'CARD' | 'CHECK' | 'TRANSFER')
- `page` (integer)
- `limit` (integer)

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "type": "INCOME",
      "concept": "POS Sales",
      "amount": 1250.00,
      "method": "CASH",
      "reference": "TXN-001",
      "notes": "Sales from counter",
      "registeredBy": 1,
      "registeredAt": "2026-01-28T10:30:00Z"
    }
  ],
  "currentBalance": 5430.50,
  "dailyIncome": 3200.00,
  "dailyExpense": 450.00,
  "dailyBalance": 2750.00
}
```

---

### Crear Movimiento

```http
POST /cash-register/movements
Content-Type: application/json
Authorization: Bearer <token>

{
  "type": "INCOME",
  "concept": "POS Sales",
  "amount": 1250.00,
  "method": "CASH",
  "reference": "TXN-001",
  "notes": "Sales from counter"
}
```

**Response**: `201 Created`

---

### Saldo Actual

```http
GET /cash-register/balance
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "date": "2026-01-28",
    "openingBalance": 2680.50,
    "income": 3200.00,
    "expense": 450.00,
    "closingBalance": 5430.50
  }
}
```

---

## 📊 Accounting Endpoints

### Listar Cuentas

```http
GET /accounting/accounts?type=ASSET&active=true
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "code": "1010",
      "name": "Caja",
      "type": "ASSET",
      "parentId": null,
      "balance": 5430.50,
      "active": true
    },
    {
      "id": 2,
      "code": "1020",
      "name": "Bancos",
      "type": "ASSET",
      "parentId": null,
      "balance": 25000.00,
      "active": true
    }
  ]
}
```

---

### Estado de Resultados

```http
GET /accounting/income-statement?startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "period": {
      "startDate": "2026-01-01",
      "endDate": "2026-01-31"
    },
    "revenue": 45000.00,
    "costOfGoodsSold": 22500.00,
    "grossProfit": 22500.00,
    "operatingExpenses": 5000.00,
    "operatingIncome": 17500.00,
    "otherExpenses": 1000.00,
    "netIncome": 16500.00
  }
}
```

---

### Balance General

```http
GET /accounting/balance-sheet?asOfDate=2026-01-28
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "asOfDate": "2026-01-28",
    "assets": {
      "currentAssets": {
        "cash": 5430.50,
        "accountsReceivable": 12000.00,
        "inventory": 28500.00,
        "total": 45930.50
      },
      "nonCurrentAssets": {
        "fixedAssets": 50000.00,
        "total": 50000.00
      },
      "totalAssets": 95930.50
    },
    "liabilities": {
      "currentLiabilities": {
        "accountsPayable": 8000.00,
        "shortTermDebt": 5000.00,
        "total": 13000.00
      },
      "nonCurrentLiabilities": {
        "longTermDebt": 20000.00,
        "total": 20000.00
      },
      "totalLiabilities": 33000.00
    },
    "equity": {
      "capitalStock": 50000.00,
      "retainedEarnings": 12930.50,
      "totalEquity": 62930.50
    }
  }
}
```

---

## 🛒 POS Endpoints

### Crear Transacción

```http
POST /pos/transactions
Content-Type: application/json
Authorization: Bearer <token>

{
  "items": [
    {
      "productId": 1,
      "quantity": 2,
      "unitPrice": 100.00
    },
    {
      "productId": 2,
      "quantity": 1,
      "unitPrice": 50.00
    }
  ],
  "paymentMethod": "CASH",
  "customerName": "Juan García",
  "notes": "Regular customer"
}
```

**Response**: `201 Created`
```json
{
  "status": "success",
  "data": {
    "id": "TXN-20260128-001",
    "items": [
      {
        "productId": 1,
        "productName": "Laptop",
        "quantity": 2,
        "unitPrice": 100.00,
        "lineTotal": 200.00
      }
    ],
    "subtotal": 250.00,
    "tax": 52.50,
    "total": 302.50,
    "paymentMethod": "CASH",
    "change": 47.50,
    "createdAt": "2026-01-28T16:30:00Z"
  }
}
```

---

### Resumen Diario

```http
GET /pos/daily-summary?date=2026-01-28
Authorization: Bearer <token>
```

**Response**: `200 OK`
```json
{
  "status": "success",
  "data": {
    "date": "2026-01-28",
    "transactionCount": 48,
    "totalSales": 3450.00,
    "totalTax": 724.50,
    "totalAmount": 4174.50,
    "byPaymentMethod": {
      "CASH": 2100.00,
      "CARD": 2074.50
    },
    "topProducts": [
      {
        "productId": 1,
        "productName": "Laptop",
        "quantity": 12,
        "revenue": 1200.00
      }
    ]
  }
}
```

---

## 📝 Error Responses

### 400 Bad Request
```json
{
  "status": "error",
  "code": 400,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "salePrice",
      "message": "Price must be greater than cost price"
    }
  ]
}
```

---

### 401 Unauthorized
```json
{
  "status": "error",
  "code": 401,
  "message": "Authentication required or token invalid"
}
```

---

### 403 Forbidden
```json
{
  "status": "error",
  "code": 403,
  "message": "Insufficient permissions for this action"
}
```

---

### 404 Not Found
```json
{
  "status": "error",
  "code": 404,
  "message": "Resource not found"
}
```

---

### 500 Internal Server Error
```json
{
  "status": "error",
  "code": 500,
  "message": "Internal server error",
  "errorId": "ERR_20260128_12345"
}
```

---

## 🔄 Rate Limiting

- **Limit**: 100 requests por minuto
- **Header**: `X-RateLimit-Remaining: 95`
- **Retry After**: `X-RateLimit-Reset: 1643385600`

---

## 📚 Pagination

Todos los endpoints que retornan listas incluyen:

```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 245,
    "pages": 13
  }
}
```

---

**Last Updated**: January 28, 2026
