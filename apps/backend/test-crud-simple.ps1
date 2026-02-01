#!/usr/bin/env pwsh
# CRUD Test Suite - Sistema CRM 2026
# Prueba todas las operaciones Create, Read, Update, Delete

Write-Host "`n========== PRUEBAS CRUD - SISTEMA CRM ==========" -ForegroundColor Cyan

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
            Write-Host "    [OK] $name" -ForegroundColor Green
            global:$pass++
            return $response
        }
    } catch {
        Write-Host "    [ERROR] $($_.Exception.Message)" -ForegroundColor Red
        global:$fail++
        return $null
    }
}

# AUTENTICACION
Write-Host "`n=== AUTENTICACION ===" -ForegroundColor Cyan

$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

$loginResp = Test-CRUD -name "POST /api/auth/login" -method "Post" -url "$api/api/auth/login" -headers $null -body $loginBody
$token = $loginResp.data.accessToken
$headers = @{"Authorization" = "Bearer $token"}

Write-Host "Token obtenido: $($token.Substring(0,30))..." -ForegroundColor Green

# CRM CUSTOMERS
Write-Host "`n=== CRM (CLIENTES) ===" -ForegroundColor Cyan

# READ
$customersResp = Test-CRUD -name "GET /api/crm/customers" -method "Get" -url "$api/api/crm/customers?limit=3" -headers $headers

# GET ONE
if ($customersResp.data.Count -gt 0) {
    $customerId = $customersResp.data[0].id
    Test-CRUD -name "GET /api/crm/customers/:id" -method "Get" -url "$api/api/crm/customers/$customerId" -headers $headers | Out-Null
}

# CREATE
$newCustomerBody = @{
    type = "INDIVIDUAL"
    firstName = "TestCRUD"
    lastName = "Customer"
    email = "testcrud@example.com"
    phone = "+52-5551234567"
    address = "Test St 123"
    city = "Mexico"
    state = "CDMX"
    zipCode = "06000"
    country = "Mexico"
    creditLimit = 5000
} | ConvertTo-Json

$createCustResp = Test-CRUD -name "POST /api/crm/customers (CREATE)" -method "Post" -url "$api/api/crm/customers" -headers $headers -body $newCustomerBody
$newCustId = if ($createCustResp) { $createCustResp.data.id } else { $null }

# UPDATE
if ($newCustId) {
    $updateCustBody = @{
        firstName = "UpdatedCRUD"
        creditLimit = 7500
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/crm/customers/:id (UPDATE)" -method "Put" -url "$api/api/crm/customers/$newCustId" -headers $headers -body $updateCustBody | Out-Null
}

# LEADS
Write-Host "`n=== LEADS ===" -ForegroundColor Cyan

# READ
$leadsResp = Test-CRUD -name "GET /api/leads" -method "Get" -url "$api/api/leads?limit=3" -headers $headers

# GET ONE
if ($leadsResp.data.Count -gt 0) {
    $leadId = $leadsResp.data[0].id
    Test-CRUD -name "GET /api/leads/:id" -method "Get" -url "$api/api/leads/$leadId" -headers $headers | Out-Null
}

# CREATE
$newLeadBody = @{
    contactName = "NewLeadTest"
    contactEmail = "newlead@test.com"
    contactPhone = "+52-5559876543"
    companyName = "TestCorp"
    source = "WEB"
    status = "NEW"
    priority = "HIGH"
    estimatedValue = 15000
} | ConvertTo-Json

$createLeadResp = Test-CRUD -name "POST /api/leads (CREATE)" -method "Post" -url "$api/api/leads" -headers $headers -body $newLeadBody
$newLeadId = if ($createLeadResp) { $createLeadResp.data.id } else { $null }

# UPDATE
if ($newLeadId) {
    $updateLeadBody = @{
        status = "CONTACTED"
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/leads/:id (UPDATE)" -method "Put" -url "$api/api/leads/$newLeadId" -headers $headers -body $updateLeadBody | Out-Null
}

# POS
Write-Host "`n=== POS (VENTAS) ===" -ForegroundColor Cyan

# READ
$salesResp = Test-CRUD -name "GET /api/pos/sales" -method "Get" -url "$api/api/pos/sales?limit=3" -headers $headers

# GET ONE
if ($salesResp.data.Count -gt 0) {
    $saleId = $salesResp.data[0].id
    Test-CRUD -name "GET /api/pos/sales/:id" -method "Get" -url "$api/api/pos/sales/$saleId" -headers $headers | Out-Null
}

# INVENTORY
Write-Host "`n=== INVENTORY ===" -ForegroundColor Cyan

# READ
$productsResp = Test-CRUD -name "GET /api/inventory/products" -method "Get" -url "$api/api/inventory/products?limit=3" -headers $headers

# GET ONE
if ($productsResp.data.Count -gt 0) {
    $productId = $productsResp.data[0].id
    Test-CRUD -name "GET /api/inventory/products/:id" -method "Get" -url "$api/api/inventory/products/$productId" -headers $headers | Out-Null
}

# CREATE
$newProductBody = @{
    sku = "TESTSKU001"
    name = "ProductTest"
    description = "Test product"
    category = "Electronics"
    brand = "TestBrand"
    costPrice = 100
    salePrice = 200
    wholeSalePrice = 150
    minStock = 5
    maxStock = 100
    unit = "PZA"
    taxRate = 16
} | ConvertTo-Json

$createProdResp = Test-CRUD -name "POST /api/inventory/products (CREATE)" -method "Post" -url "$api/api/inventory/products" -headers $headers -body $newProductBody
$newProdId = if ($createProdResp) { $createProdResp.data.id } else { $null }

# UPDATE
if ($newProdId) {
    $updateProdBody = @{
        salePrice = 220
        minStock = 10
    } | ConvertTo-Json
    
    Test-CRUD -name "PUT /api/inventory/products/:id (UPDATE)" -method "Put" -url "$api/api/inventory/products/$newProdId" -headers $headers -body $updateProdBody | Out-Null
}

# ACCOUNTING
Write-Host "`n=== ACCOUNTING ===" -ForegroundColor Cyan

# READ ENTRIES
$entriesResp = Test-CRUD -name "GET /api/accounting/entries" -method "Get" -url "$api/api/accounting/entries?limit=3" -headers $headers

# GET ONE
if ($entriesResp.data.Count -gt 0) {
    $entryId = $entriesResp.data[0].id
    Test-CRUD -name "GET /api/accounting/entries/:id" -method "Get" -url "$api/api/accounting/entries/$entryId" -headers $headers | Out-Null
}

# READ ACCOUNTS
$accountsResp = Test-CRUD -name "GET /api/accounting/accounts" -method "Get" -url "$api/api/accounting/accounts?limit=3" -headers $headers

# GET ONE
if ($accountsResp.data.Count -gt 0) {
    $accountId = $accountsResp.data[0].id
    Test-CRUD -name "GET /api/accounting/accounts/:id" -method "Get" -url "$api/api/accounting/accounts/$accountId" -headers $headers | Out-Null
}

# HEALTH
Write-Host "`n=== HEALTH ===" -ForegroundColor Cyan
Test-CRUD -name "GET /health" -method "Get" -url "$api/health" -headers $null | Out-Null

# DELETE TESTS
Write-Host "`n=== ELIMINACION (DELETE) ===" -ForegroundColor Cyan

if ($newCustId) {
    Test-CRUD -name "DELETE /api/crm/customers/:id" -method "Delete" -url "$api/api/crm/customers/$newCustId" -headers $headers | Out-Null
}

if ($newLeadId) {
    Test-CRUD -name "DELETE /api/leads/:id" -method "Delete" -url "$api/api/leads/$newLeadId" -headers $headers | Out-Null
}

if ($newProdId) {
    Test-CRUD -name "DELETE /api/inventory/products/:id" -method "Delete" -url "$api/api/inventory/products/$newProdId" -headers $headers | Out-Null
}

# RESULTADOS
Write-Host "`n========== RESULTADOS ==========" -ForegroundColor Green
Write-Host "Exitosos: $pass" -ForegroundColor Green
Write-Host "Fallidos: $fail" -ForegroundColor $(if ($fail -gt 0) { "Red" } else { "Green" })
Write-Host "Total: $($pass + $fail)" -ForegroundColor Cyan

if ($fail -eq 0) {
    Write-Host "`nTODAS LAS PRUEBAS CRUD EXITOSAS!" -ForegroundColor Green
}
