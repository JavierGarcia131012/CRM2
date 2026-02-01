# 🚀 Guía Rápida - Datos de Ejemplo Cargados

## ⚡ Inicio Rápido

### 1. Credenciales Super Admin
```
Email:    superadmin@siemprende.com.mx
Password: Test123!
Rol:      SUPER_ADMIN (Acceso total a todos los módulos)
```

### 2. Iniciar el Sistema
```bash
# Terminal 1: Backend
cd apps/backend
npm run dev
# Esperado: "Servidor corriendo en http://localhost:3000"

# Terminal 2: Frontend (opcional)
cd apps/frontend
npm run dev
# Esperado: "Servidor corriendo en http://localhost:5173"
```

### 3. Acceder al Sistema
- **Backend API**: http://localhost:3000
- **Frontend**: http://localhost:5173
- **PostgreSQL**: localhost:5432 (usuario: postgres, password: postgres)
- **Redis**: localhost:6379

## 🔑 Login y Obtener Token

### Con cURL
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@siemprende.com.mx",
    "password": "Test123!"
  }'

# Respuesta:
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "refreshToken": "fee0ac80-...",
    "user": {
      "id": "...",
      "email": "superadmin@siemprende.com.mx",
      "role": "SUPER_ADMIN",
      "organization": { ... }
    }
  }
}
```

### Con Postman
1. Crear nueva request POST
2. URL: `http://localhost:3000/api/auth/login`
3. Body (JSON):
```json
{
  "email": "superadmin@siemprende.com.mx",
  "password": "Test123!"
}
```
4. Copiar el `accessToken` del response

## 📊 Endpoints Disponibles con Datos

### Productos (Inventario)
```bash
# Listar todos (100 registros)
GET http://localhost:3000/api/inventory/products?limit=100
Authorization: Bearer <TOKEN>

# Ejemplo de producto
{
  "id": "uuid...",
  "sku": "SKU-00001",
  "barcode": "BAR-00000001",
  "name": "Dell Monitor PRO-1",
  "description": "Producto de calidad #1 con características avanzadas",
  "category": "Electronics",
  "brand": "Dell",
  "costPrice": 450.25,
  "salePrice": 850.75,
  "currentStock": 234,
  "minStock": 10,
  "maxStock": 500,
  "taxRate": 16,
  "isActive": true
}
```

### Clientes (CRM)
```bash
# Listar todos (100 registros)
GET http://localhost:3000/api/crm/customers?limit=100
Authorization: Bearer <TOKEN>

# Ejemplo de cliente
{
  "id": "uuid...",
  "type": "INDIVIDUAL",
  "firstName": "Juan",
  "lastName": "García",
  "email": "customer1@example.com",
  "phone": "+52-555-1001",
  "address": "Calle 1, Mexico City",
  "city": "Mexico City",
  "state": "CDMX",
  "creditLimit": 25000.00,
  "currentBalance": 0,
  "isActive": true
}
```

### Leads (Oportunidades)
```bash
# Listar todos (100 registros)
GET http://localhost:3000/api/leads?limit=100
Authorization: Bearer <TOKEN>

# Ejemplo de lead
{
  "id": "uuid...",
  "customerId": "uuid...",
  "source": "Email",
  "status": "QUALIFIED",
  "priority": "HIGH",
  "contactName": "María Martínez",
  "contactEmail": "lead1@example.com",
  "contactPhone": "+52-555-2001",
  "companyName": "Tech Solutions 1",
  "estimatedValue": 45000.00,
  "notes": "Lead importante con potencial de venta #1",
  "assignedToId": "uuid-superadmin..."
}
```

### Ventas (POS)
```bash
# Listar todos (100 registros)
GET http://localhost:3000/api/pos/sales?limit=100
Authorization: Bearer <TOKEN>

# Ejemplo de venta
{
  "id": "uuid...",
  "saleNumber": "SALE-000001",
  "invoiceNumber": "INV-000001",
  "customerId": "uuid...",
  "subtotal": 2450.00,
  "tax": 392.00,
  "discount": 150.00,
  "total": 2692.00,
  "paymentMethod": "CASH",
  "paymentStatus": "PAID",
  "paidAmount": 2692.00,
  "items": [
    {
      "productId": "uuid...",
      "productName": "Dell Monitor PRO-1",
      "quantity": 2,
      "unitPrice": 850.75,
      "unitCost": 450.25,
      "subtotal": 1701.50,
      "total": 1972.74
    }
  ]
}
```

### Asientos Contables (Accounting)
```bash
# Listar todos (100 registros)
GET http://localhost:3000/api/accounting/entries?limit=100
Authorization: Bearer <TOKEN>

# Ejemplo de asiento
{
  "id": "uuid...",
  "entryNumber": "ENTRY-000001",
  "date": "2026-01-16T22:36:42.878Z",
  "description": "Asiento contable #1",
  "referenceType": "SALE",
  "reference": "REF-000001"
}
```

## 👥 Otros Usuarios Disponibles

```
Usuario: admin@siemprende.com.mx
Rol: ADMIN
Acceso: Gestión del sistema

Usuario: finanzas@siemprende.com.mx
Rol: FINANCE
Acceso: Contabilidad y reportes

Usuario: ventas@siemprende.com.mx
Rol: SALES_MANAGER
Acceso: Gestión de ventas

Usuario: caja@siemprende.com.mx
Rol: CASHIER
Acceso: Operaciones de caja

Usuario: almacen@siemprende.com.mx
Rol: WAREHOUSE
Acceso: Gestión de inventario

Usuario: soporte@siemprende.com.mx
Rol: SUPPORT
Acceso: Atención al cliente

Usuario: auditor@siemprende.com.mx
Rol: AUDITOR
Acceso: Auditoría

Usuario: rh@siemprende.com.mx
Rol: HR
Acceso: Recursos humanos
```

Password para todos: `Test123!`

## 🔍 Verificar Integridad de Datos

### Health Check
```bash
GET http://localhost:3000/health

Respuesta esperada:
{
  "status": "ok",
  "timestamp": "2026-01-28T16:34:21.522Z",
  "version": "2.0.0",
  "modules": ["auth", "pos", "inventory", "accounting", "cash-register", "crm", "leads"]
}
```

### Conteo de Registros
```bash
# En PostgreSQL
psql -U postgres -d crm_db -h localhost -c \
  "SELECT 
    (SELECT count(*) FROM products) as productos,
    (SELECT count(*) FROM customers) as clientes,
    (SELECT count(*) FROM leads) as leads,
    (SELECT count(*) FROM sales) as ventas,
    (SELECT count(*) FROM stock_movements) as movimientos,
    (SELECT count(*) FROM accounting_entries) as asientos;"

# Respuesta esperada:
productos | clientes | leads | ventas | movimientos | asientos
-----------+----------+-------+--------+-------------+---------
      100 |      100 |   100 |    100 |         100 |      100
```

## 🛠️ Troubleshooting

### Backend no responde
```bash
# Verificar si está corriendo
lsof -i :3000  # En Mac/Linux
netstat -ano | findstr :3000  # En Windows

# Reiniciar
npm run dev
```

### Errores de CORS
- El CORS está configurado permisivamente en desarrollo
- Si persisten, verificar `.env` variable `CORS_ORIGINS`

### Token expirado
- Los tokens expiran en 24 horas
- Para obtener uno nuevo, hacer login nuevamente

### Base de datos sin datos
```bash
# Ejecutar seed nuevamente
npm run prisma:seed

# O resetear completamente
npx prisma db push --force-reset
npm run prisma:seed
```

## 📈 Estadísticas Finales

| Concepto | Cantidad | Estado |
|----------|----------|--------|
| Productos | 100 | ✅ Cargados |
| Clientes | 100 | ✅ Cargados |
| Leads | 100 | ✅ Cargados |
| Ventas | 100 | ✅ Cargados |
| Movimientos de Inventario | 100 | ✅ Cargados |
| Asientos Contables | 100 | ✅ Cargados |
| Usuarios | 9 + SUPER_ADMIN | ✅ Configurados |
| Roles | 9 | ✅ Configurados |
| Módulos Activos | 7 | ✅ Operacionales |

## ✨ Características del Sistema

- ✅ Autenticación con JWT
- ✅ Control de Acceso Basado en Roles (RBAC)
- ✅ PostgreSQL con Prisma ORM
- ✅ Redis para cache
- ✅ API REST completa
- ✅ Datos de prueba realistas
- ✅ Paginación automática
- ✅ Validación de datos
- ✅ Manejo de errores
- ✅ Logging estructurado

---

**Última actualización**: 28 de Enero de 2026
**Versión**: 2.0.0
**Estado**: ✅ COMPLETADO
