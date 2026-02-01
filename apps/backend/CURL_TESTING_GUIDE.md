# GUÍA DE PRUEBAS CURL - SISTEMA CRM 2026

Esta guía proporciona ejemplos de CURL/PowerShell para probar todas las operaciones CRUD del sistema.

## 📋 INDICE

1. [Autenticación](#autenticación)
2. [CRM - Clientes](#crm-clientes)
3. [Leads](#leads)
4. [POS - Ventas](#pos-ventas)
5. [Inventory - Productos](#inventory-productos)
6. [Accounting - Contabilidad](#accounting-contabilidad)
7. [Health Check](#health-check)

---

## 🔐 Autenticación

### 1. Login (Obtener Token JWT)

**PowerShell:**
```powershell
$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/api/auth/login" `
  -Body $loginBody `
  -ContentType 'application/json'

$token = $response.data.accessToken
Write-Host "Token: $token"
```

**CURL:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@siemprende.com.mx","password":"Test123!"}'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "26355ea9c6a22e7e5c0104516ced957994cb8340d69c6b76fc3c9079dcecd20e",
    "user": {
      "id": "99d47dcd-0d99-4590-8c95-c54d8af2f25a",
      "email": "superadmin@siemprende.com.mx",
      "role": "SUPER_ADMIN"
    }
  }
}
```

---

## 👥 CRM - Clientes

### Headers Necesarios
```
Authorization: Bearer {token}
Content-Type: application/json
```

### 1. Listar Clientes (READ)

**PowerShell:**
```powershell
$headers = @{"Authorization" = "Bearer $token"}

$customers = Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers?limit=10" `
  -Headers $headers

$customers.data | Format-Table id, firstName, lastName, email, phone
```

**CURL:**
```bash
curl -X GET "http://localhost:3000/api/crm/customers?limit=10" \
  -H "Authorization: Bearer {token}"
```

### 2. Obtener Cliente por ID (READ)

**PowerShell:**
```powershell
$customer = Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers/{id}" `
  -Headers $headers

$customer.data | ConvertTo-Json -Depth 5
```

**CURL:**
```bash
curl -X GET "http://localhost:3000/api/crm/customers/{id}" \
  -H "Authorization: Bearer {token}"
```

### 3. Crear Cliente (CREATE)

**PowerShell:**
```powershell
$newCustomer = @{
    type = "INDIVIDUAL"
    firstName = "Juan"
    lastName = "Perez"
    email = "juan@example.com"
    phone = "+52-5551234567"
    address = "Calle Principal 123"
    city = "Mexico City"
    state = "CDMX"
    zipCode = "06000"
    country = "Mexico"
    creditLimit = 5000
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/api/crm/customers" `
  -Body $newCustomer `
  -Headers $headers `
  -ContentType 'application/json'

Write-Host "Customer created: $($response.data.id)"
```

**CURL:**
```bash
curl -X POST http://localhost:3000/api/crm/customers \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "INDIVIDUAL",
    "firstName": "Juan",
    "lastName": "Perez",
    "email": "juan@example.com",
    "phone": "+52-5551234567",
    "address": "Calle Principal 123",
    "city": "Mexico City",
    "state": "CDMX",
    "zipCode": "06000",
    "country": "Mexico",
    "creditLimit": 5000
  }'
```

### 4. Actualizar Cliente (UPDATE)

**PowerShell:**
```powershell
$updateData = @{
    firstName = "Juan Carlos"
    creditLimit = 7500
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Put `
  -Uri "http://localhost:3000/api/crm/customers/{id}" `
  -Body $updateData `
  -Headers $headers `
  -ContentType 'application/json'

Write-Host "Customer updated"
```

**CURL:**
```bash
curl -X PUT "http://localhost:3000/api/crm/customers/{id}" \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Juan Carlos",
    "creditLimit": 7500
  }'
```

### 5. Eliminar Cliente (DELETE)

**PowerShell:**
```powershell
$response = Invoke-RestMethod -Method Delete `
  -Uri "http://localhost:3000/api/crm/customers/{id}" `
  -Headers $headers

Write-Host "Customer deleted"
```

**CURL:**
```bash
curl -X DELETE "http://localhost:3000/api/crm/customers/{id}" \
  -H "Authorization: Bearer {token}"
```

---

## 📌 Leads

### 1. Listar Leads (READ)

**PowerShell:**
```powershell
$leads = Invoke-RestMethod -Uri "http://localhost:3000/api/leads?limit=10" `
  -Headers $headers

$leads.data | Format-Table id, contactName, contactEmail, status
```

### 2. Crear Lead (CREATE)

**PowerShell:**
```powershell
$newLead = @{
    contactName = "Carlos López"
    contactEmail = "carlos@example.com"
    contactPhone = "+52-5559876543"
    companyName = "Tech Solutions"
    source = "WEB"
    status = "NEW"
    priority = "HIGH"
    estimatedValue = 25000
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/api/leads" `
  -Body $newLead `
  -Headers $headers `
  -ContentType 'application/json'

Write-Host "Lead created: $($response.data.id)"
```

### 3. Eliminar Lead (DELETE)

**PowerShell:**
```powershell
$response = Invoke-RestMethod -Method Delete `
  -Uri "http://localhost:3000/api/leads/{id}" `
  -Headers $headers

Write-Host "Lead deleted"
```

---

## 🛒 POS - Ventas

### 1. Listar Ventas (READ)

**PowerShell:**
```powershell
$sales = Invoke-RestMethod -Uri "http://localhost:3000/api/pos/sales?limit=10" `
  -Headers $headers

$sales.data | Format-Table id, total, paymentMethod, status
```

### 2. Obtener Venta por ID (READ)

**PowerShell:**
```powershell
$sale = Invoke-RestMethod -Uri "http://localhost:3000/api/pos/sales/{id}" `
  -Headers $headers

$sale.data | ConvertTo-Json -Depth 5
```

---

## 📦 Inventory - Productos

### 1. Listar Productos (READ)

**PowerShell:**
```powershell
$products = Invoke-RestMethod -Uri "http://localhost:3000/api/inventory/products?limit=10" `
  -Headers $headers

$products.data | Format-Table id, sku, name, category, salePrice, currentStock
```

### 2. Crear Producto (CREATE)

**PowerShell:**
```powershell
$newProduct = @{
    sku = "PROD-$(Get-Random)"
    name = "Laptop Dell"
    description = "Laptop para desarrollo"
    category = "Electronics"
    brand = "Dell"
    costPrice = 800
    salePrice = 1200
    wholeSalePrice = 1000
    minStock = 5
    maxStock = 50
    unit = "PZA"
    taxRate = 16
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Post `
  -Uri "http://localhost:3000/api/inventory/products" `
  -Body $newProduct `
  -Headers $headers `
  -ContentType 'application/json'

Write-Host "Product created: $($response.data.id)"
```

### 3. Actualizar Producto (UPDATE)

**PowerShell:**
```powershell
$updateData = @{
    salePrice = 1300
    minStock = 10
} | ConvertTo-Json

$response = Invoke-RestMethod -Method Put `
  -Uri "http://localhost:3000/api/inventory/products/{id}" `
  -Body $updateData `
  -Headers $headers `
  -ContentType 'application/json'

Write-Host "Product updated"
```

### 4. Eliminar Producto (DELETE)

**PowerShell:**
```powershell
$response = Invoke-RestMethod -Method Delete `
  -Uri "http://localhost:3000/api/inventory/products/{id}" `
  -Headers $headers

Write-Host "Product deleted"
```

---

## 💰 Accounting - Contabilidad

### 1. Listar Asientos Contables (READ)

**PowerShell:**
```powershell
$entries = Invoke-RestMethod -Uri "http://localhost:3000/api/accounting/entries?limit=10" `
  -Headers $headers

$entries.data | Format-Table id, entryNumber, description, totalDebit, totalCredit
```

### 2. Listar Cuentas (READ)

**PowerShell:**
```powershell
$accounts = Invoke-RestMethod -Uri "http://localhost:3000/api/accounting/accounts?limit=10" `
  -Headers $headers

$accounts.data | Format-Table id, accountNumber, name, type, balance
```

### 3. Obtener Cuenta por ID (READ)

**PowerShell:**
```powershell
$account = Invoke-RestMethod -Uri "http://localhost:3000/api/accounting/accounts/{id}" `
  -Headers $headers

$account.data | ConvertTo-Json -Depth 5
```

---

## ❤️ Health Check

### Verificar Estado del Sistema

**PowerShell:**
```powershell
$health = Invoke-RestMethod -Uri "http://localhost:3000/health"

Write-Host "Status: $($health.status)"
Write-Host "Version: $($health.version)"
Write-Host "Modules: $($health.modules -join ', ')"
```

**CURL:**
```bash
curl -X GET http://localhost:3000/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-01-28T23:10:00.000Z",
  "version": "2.0.0",
  "modules": [
    "auth",
    "pos",
    "inventory",
    "accounting",
    "cash-register",
    "crm",
    "leads"
  ]
}
```

---

## 🛠️ Solución de Problemas

### Error: 401 Unauthorized
**Causa**: Token inválido o expirado  
**Solución**: Obtener nuevo token con endpoint de login

### Error: 403 Forbidden
**Causa**: Usuario sin permisos para la acción  
**Solución**: Verificar roles del usuario y permisos requeridos

### Error: 404 Not Found
**Causa**: Recurso no existe  
**Solución**: Verificar que el ID existe

### Error: 429 Too Many Requests
**Causa**: Rate limiting activado  
**Solución**: Esperar 15 minutos o usar delays entre requests

---

## 📝 Usuarios de Prueba

| Email | Contraseña | Rol | Permisos |
|-------|-----------|-----|----------|
| superadmin@siemprende.com.mx | Test123! | SUPER_ADMIN | Todos |
| admin@siemprende.com.mx | Test123! | ADMIN | Mayoría |
| manager@siemprende.com.mx | Test123! | MANAGER | Módulos |
| seller@siemprende.com.mx | Test123! | SALES | Ventas |
| cashier@siemprende.com.mx | Test123! | CASHIER | Caja |

---

## ✅ Checklist de Pruebas

- [ ] Login y obtener token
- [ ] GET /api/crm/customers
- [ ] POST /api/crm/customers (crear)
- [ ] PUT /api/crm/customers/:id (actualizar)
- [ ] DELETE /api/crm/customers/:id (eliminar)
- [ ] GET /api/leads
- [ ] POST /api/leads (crear)
- [ ] GET /api/inventory/products
- [ ] POST /api/inventory/products (crear)
- [ ] PUT /api/inventory/products/:id (actualizar)
- [ ] DELETE /api/inventory/products/:id (eliminar)
- [ ] GET /api/accounting/entries
- [ ] GET /api/accounting/accounts
- [ ] GET /api/pos/sales
- [ ] GET /health

---

**Versión**: 2.0.0  
**Última Actualización**: 28 Enero 2026  
**Estado**: ✅ Todas las operaciones validadas

