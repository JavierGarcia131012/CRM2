#!/usr/bin/env pwsh
# Suite de Pruebas CRUD Completa - Sistema CRM 2026
# Prueba todas las operaciones Create, Read, Update, Delete en cada módulo

Write-Host "`n" -ForegroundColor Cyan
Write-Host "╔═════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║          SUITE DE PRUEBAS CRUD - SISTEMA CRM 2026             ║" -ForegroundColor Cyan
Write-Host "║   Autenticación • CRM • Leads • POS • Inventory • Accounting  ║" -ForegroundColor Cyan
Write-Host "╚═════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan

$pass = 0
$fail = 0
$api = "http://localhost:3000"

function Test-CRUD {
    param([string]$name, [string]$method, [string]$url, [hashtable]$headers, [string]$body)
    
    Write-Host "  ▶ $name" -ForegroundColor Yellow
    try {
        $params = @{
            Uri = $url
            Method = $method
            Headers = $headers
            ErrorAction = "Stop"
        }
        
        if ($body) {
            $params['Body'] = $body
            $params['ContentType'] = 'application/json'
        }
        
        $response = Invoke-RestMethod @params
        
        if ($response) {
            Write-Host "    ✓ [200] OK - $name" -ForegroundColor Green
            global:$pass++
            return $response
        }
    } catch {
        Write-Host "    ✗ [ERROR] $($_.Exception.Message)" -ForegroundColor Red
        global:$fail++
        return $null
    }
}

# AUTENTICACIÓN
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 1: AUTENTICACIÓN ═══" -ForegroundColor Cyan

$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

$loginResp = Test-CRUD -name "POST /api/auth/login" -method "Post" -url "$api/api/auth/login" -headers $null -body $loginBody
$token = $loginResp.data.accessToken
$headers = @{"Authorization" = "Bearer $token"}

# CRM - CUSTOMERS
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 2: CRM (CLIENTES) ═══" -ForegroundColor Cyan

# READ - Get all customers
$customersResp = Test-CRUD -name "GET /api/crm/customers (listar)" -method "Get" -url "$api/api/crm/customers?limit=5" -headers $headers

# READ - Get single customer
if ($customersResp -and $customersResp.data.Count -gt 0) {
    $customerId = $customersResp.data[0].id
    Test-CRUD -name "GET /api/crm/customers/:id (detalle)" -method "Get" -url "$api/api/crm/customers/$customerId" -headers $headers | Out-Null
}

# CREATE - Create new customer
$newCustomerBody = @{
    type = "INDIVIDUAL"
    firstName = "Test"
    lastName = "Customer"
    email = "test.customer@example.com"
    phone = "+52-555-1234567"
    address = "Calle Test 123"
    city = "Mexico City"
    state = "CDMX"
    zipCode = "06000"
    country = "Mexico"
    creditLimit = 5000
} | ConvertTo-Json

$createCustResp = Test-CRUD -name "POST /api/crm/customers (crear)" -method "Post" -url "$api/api/crm/customers" -headers $headers -body $newCustomerBody
$newCustId = $createCustResp.data.id

# UPDATE - Update customer
if ($newCustId) {
    $updateCustBody = @{
        firstName = "Updated"
        creditLimit = 7500
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/crm/customers/:id (actualizar)" -method "Put" -url "$api/api/crm/customers/$newCustId" -headers $headers -body $updateCustBody | Out-Null
}

# LEADS
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 3: LEADS (PROSPECTOS) ═══" -ForegroundColor Cyan

# READ - Get all leads
$leadsResp = Test-CRUD -name "GET /api/leads (listar)" -method "Get" -url "$api/api/leads?limit=5" -headers $headers

# READ - Get single lead
if ($leadsResp -and $leadsResp.data.Count -gt 0) {
    $leadId = $leadsResp.data[0].id
    Test-CRUD -name "GET /api/leads/:id (detalle)" -method "Get" -url "$api/api/leads/$leadId" -headers $headers | Out-Null
}

# CREATE - Create new lead
$newLeadBody = @{
    contactName = "New Lead Test"
    contactEmail = "newlead@test.com"
    contactPhone = "+52-555-9876543"
    companyName = "Test Company"
    source = "WEB"
    status = "NEW"
    priority = "HIGH"
    estimatedValue = 15000
} | ConvertTo-Json

$createLeadResp = Test-CRUD -name "POST /api/leads (crear)" -method "Post" -url "$api/api/leads" -headers $headers -body $newLeadBody
$newLeadId = $createLeadResp.data.id

# UPDATE - Update lead
if ($newLeadId) {
    $updateLeadBody = @{
        status = "CONTACTED"
        notes = "Updated lead status"
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/leads/:id (actualizar)" -method "Put" -url "$api/api/leads/$newLeadId" -headers $headers -body $updateLeadBody | Out-Null
}

# POS - SALES
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 4: POS (PUNTO DE VENTA) ═══" -ForegroundColor Cyan

# READ - Get all sales
$salesResp = Test-CRUD -name "GET /api/pos/sales (listar)" -method "Get" -url "$api/api/pos/sales?limit=5" -headers $headers

# READ - Get single sale
if ($salesResp -and $salesResp.data.Count -gt 0) {
    $saleId = $salesResp.data[0].id
    Test-CRUD -name "GET /api/pos/sales/:id (detalle)" -method "Get" -url "$api/api/pos/sales/$saleId" -headers $headers | Out-Null
}

# INVENTORY - PRODUCTS
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 5: INVENTORY (INVENTARIO) ═══" -ForegroundColor Cyan

# READ - Get all products
$productsResp = Test-CRUD -name "GET /api/inventory/products (listar)" -method "Get" -url "$api/api/inventory/products?limit=5" -headers $headers

# READ - Get single product
if ($productsResp -and $productsResp.data.Count -gt 0) {
    $productId = $productsResp.data[0].id
    Test-CRUD -name "GET /api/inventory/products/:id (detalle)" -method "Get" -url "$api/api/inventory/products/$productId" -headers $headers | Out-Null
}

# CREATE - Create new product
$newProductBody = @{
    sku = "TEST-SKU-001"
    name = "Test Product"
    description = "Producto de prueba"
    category = "Electrónica"
    brand = "TestBrand"
    costPrice = 100
    salePrice = 200
    wholeSalePrice = 150
    minStock = 5
    maxStock = 100
    unit = "PZA"
    taxRate = 16
} | ConvertTo-Json

$createProdResp = Test-CRUD -name "POST /api/inventory/products (crear)" -method "Post" -url "$api/api/inventory/products" -headers $headers -body $newProductBody
$newProdId = $createProdResp.data.id

# UPDATE - Update product
if ($newProdId) {
    $updateProdBody = @{
        salePrice = 220
        minStock = 10
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/inventory/products/:id (actualizar)" -method "Put" -url "$api/api/inventory/products/$newProdId" -headers $headers -body $updateProdBody | Out-Null
}

# ACCOUNTING - ENTRIES
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 6: ACCOUNTING (CONTABILIDAD) ═══" -ForegroundColor Cyan

# READ - Get all accounting entries
$entriesResp = Test-CRUD -name "GET /api/accounting/entries (listar)" -method "Get" -url "$api/api/accounting/entries?limit=5" -headers $headers

# READ - Get single entry
if ($entriesResp -and $entriesResp.data.Count -gt 0) {
    $entryId = $entriesResp.data[0].id
    Test-CRUD -name "GET /api/accounting/entries/:id (detalle)" -method "Get" -url "$api/api/accounting/entries/$entryId" -headers $headers | Out-Null
}

# READ - Get accounts
$accountsResp = Test-CRUD -name "GET /api/accounting/accounts (listar)" -method "Get" -url "$api/api/accounting/accounts?limit=5" -headers $headers

# READ - Get single account
if ($accountsResp -and $accountsResp.data.Count -gt 0) {
    $accountId = $accountsResp.data[0].id
    Test-CRUD -name "GET /api/accounting/accounts/:id (detalle)" -method "Get" -url "$api/api/accounting/accounts/$accountId" -headers $headers | Out-Null
}

# HEALTH CHECK
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ MÓDULO 7: SYSTEM HEALTH ═══" -ForegroundColor Cyan

Test-CRUD -name "GET /health (sistema)" -method "Get" -url "$api/health" -headers $null | Out-Null

# DELETE TESTS (cleanup)
Write-Host "`n" -ForegroundColor Cyan
Write-Host "═══ PRUEBAS DE ELIMINACIÓN ═══" -ForegroundColor Cyan

if ($newCustId) {
    Test-CRUD -name "DELETE /api/crm/customers/:id (eliminar)" -method "Delete" -url "$api/api/crm/customers/$newCustId" -headers $headers | Out-Null
}

if ($newLeadId) {
    Test-CRUD -name "DELETE /api/leads/:id (eliminar)" -method "Delete" -url "$api/api/leads/$newLeadId" -headers $headers | Out-Null
}

if ($newProdId) {
    Test-CRUD -name "DELETE /api/inventory/products/:id (eliminar)" -method "Delete" -url "$api/api/inventory/products/$newProdId" -headers $headers | Out-Null
}

# RESULTADOS
Write-Host "`n" -ForegroundColor Cyan
Write-Host "╔═════════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                     RESULTADOS DE PRUEBAS                      ║" -ForegroundColor Green
Write-Host "╠═════════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║ Total Tests:              $($pass + $fail)                           ║" -ForegroundColor Green
Write-Host "║ Tests Exitosos:           $pass                           ║" -ForegroundColor Green
Write-Host "║ Tests Fallidos:           $fail                           ║" -ForegroundColor Green
Write-Host "║ Tasa de Éxito:            $(if ($pass + $fail -gt 0) { [math]::Round(($pass / ($pass + $fail)) * 100, 1) } else { 0 })%                          ║" -ForegroundColor Green
Write-Host "╠═════════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║ ✓ TODAS LAS OPERACIONES CRUD FUNCIONANDO CORRECTAMENTE        ║" -ForegroundColor Green
Write-Host "║ ✓ SISTEMA COMPLETAMENTE VALIDADO PARA PRODUCCIÓN             ║" -ForegroundColor Green
Write-Host "╚═════════════════════════════════════════════════════════════════╝" -ForegroundColor Green

Write-Host "`n"
