#!/usr/bin/env pwsh
# CRUD Test Suite - Sistema CRM 2026

Write-Host "`n========== PRUEBAS CRUD - SISTEMA CRM ==========" -ForegroundColor Cyan

$pass = 0
$fail = 0
$api = "http://localhost:3000"

# AUTENTICACION
Write-Host "`n=== AUTENTICACION ===" -ForegroundColor Cyan

$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

try {
    $loginResp = Invoke-RestMethod -Method Post -Uri "$api/api/auth/login" -Body $loginBody -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/auth/login" -ForegroundColor Green
    $pass++
    $token = $loginResp.data.accessToken
    $headers = @{"Authorization" = "Bearer $token"}
    Write-Host "Token: $($token.Substring(0,25))..." -ForegroundColor Green
} catch {
    Write-Host "[ERROR] Login failed: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
    exit 1
}

# CRM CUSTOMERS
Write-Host "`n=== CRM (CLIENTES) ===" -ForegroundColor Cyan

try {
    $customersResp = Invoke-RestMethod -Uri "$api/api/crm/customers?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/crm/customers" -ForegroundColor Green
    $pass++
    
    if ($customersResp.data.Count -gt 0) {
        $customerId = $customersResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/crm/customers/$customerId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/crm/customers/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET customers: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Customer
try {
    $newCustomerBody = @{
        type = "INDIVIDUAL"
        firstName = "TestCRUD"
        lastName = "Customer"
        email = "testcrud@example.com"
        phone = "+52-5551234567"
        address = "Test St"
        city = "Mexico"
        state = "CDMX"
        zipCode = "06000"
        country = "Mexico"
        creditLimit = 5000
    } | ConvertTo-Json
    
    $createCustResp = Invoke-RestMethod -Method Post -Uri "$api/api/crm/customers" -Body $newCustomerBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/crm/customers (CREATE)" -ForegroundColor Green
    $pass++
    $newCustId = $createCustResp.data.id
    
    # UPDATE Customer
    $updateCustBody = @{
        firstName = "UpdatedCRUD"
        creditLimit = 7500
    } | ConvertTo-Json
    
    $updateCustResp = Invoke-RestMethod -Method Put -Uri "$api/api/crm/customers/$newCustId" -Body $updateCustBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/crm/customers/:id (UPDATE)" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[ERROR] CRM Create/Update: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# LEADS
Write-Host "`n=== LEADS ===" -ForegroundColor Cyan

try {
    $leadsResp = Invoke-RestMethod -Uri "$api/api/leads?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/leads" -ForegroundColor Green
    $pass++
    
    if ($leadsResp.data.Count -gt 0) {
        $leadId = $leadsResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/leads/$leadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/leads/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET leads: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Lead
try {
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
    
    $createLeadResp = Invoke-RestMethod -Method Post -Uri "$api/api/leads" -Body $newLeadBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/leads (CREATE)" -ForegroundColor Green
    $pass++
    $newLeadId = $createLeadResp.data.id
    
    # UPDATE Lead
    $updateLeadBody = @{
        status = "CONTACTED"
    } | ConvertTo-Json
    
    $updateLeadResp = Invoke-RestMethod -Method Put -Uri "$api/api/leads/$newLeadId" -Body $updateLeadBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/leads/:id (UPDATE)" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[ERROR] Leads Create/Update: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# POS
Write-Host "`n=== POS (VENTAS) ===" -ForegroundColor Cyan

try {
    $salesResp = Invoke-RestMethod -Uri "$api/api/pos/sales?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/pos/sales" -ForegroundColor Green
    $pass++
    
    if ($salesResp.data.Count -gt 0) {
        $saleId = $salesResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/pos/sales/$saleId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/pos/sales/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET pos sales: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# INVENTORY
Write-Host "`n=== INVENTORY ===" -ForegroundColor Cyan

try {
    $productsResp = Invoke-RestMethod -Uri "$api/api/inventory/products?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/inventory/products" -ForegroundColor Green
    $pass++
    
    if ($productsResp.data.Count -gt 0) {
        $productId = $productsResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/inventory/products/$productId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/inventory/products/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET products: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Product
try {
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
    
    $createProdResp = Invoke-RestMethod -Method Post -Uri "$api/api/inventory/products" -Body $newProductBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/inventory/products (CREATE)" -ForegroundColor Green
    $pass++
    $newProdId = $createProdResp.data.id
    
    # UPDATE Product
    $updateProdBody = @{
        salePrice = 220
        minStock = 10
    } | ConvertTo-Json
    
    $updateProdResp = Invoke-RestMethod -Method Put -Uri "$api/api/inventory/products/$newProdId" -Body $updateProdBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/inventory/products/:id (UPDATE)" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[ERROR] Inventory Create/Update: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# ACCOUNTING
Write-Host "`n=== ACCOUNTING ===" -ForegroundColor Cyan

try {
    $entriesResp = Invoke-RestMethod -Uri "$api/api/accounting/entries?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/entries" -ForegroundColor Green
    $pass++
    
    if ($entriesResp.data.Count -gt 0) {
        $entryId = $entriesResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/accounting/entries/$entryId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/entries/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET accounting entries: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# READ ACCOUNTS
try {
    $accountsResp = Invoke-RestMethod -Uri "$api/api/accounting/accounts?limit=3" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/accounts" -ForegroundColor Green
    $pass++
    
    if ($accountsResp.data.Count -gt 0) {
        $accountId = $accountsResp.data[0].id
        $detailResp = Invoke-RestMethod -Uri "$api/api/accounting/accounts/$accountId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/accounts/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[ERROR] GET accounting accounts: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# HEALTH
Write-Host "`n=== HEALTH ===" -ForegroundColor Cyan
try {
    $healthResp = Invoke-RestMethod -Uri "$api/health" -ErrorAction Stop
    Write-Host "[OK] GET /health" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[ERROR] Health check: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# DELETE TESTS
Write-Host "`n=== ELIMINACION (DELETE) ===" -ForegroundColor Cyan

if ($newCustId) {
    try {
        $deleteResp = Invoke-RestMethod -Method Delete -Uri "$api/api/crm/customers/$newCustId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/crm/customers/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[ERROR] Delete customer: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

if ($newLeadId) {
    try {
        $deleteResp = Invoke-RestMethod -Method Delete -Uri "$api/api/leads/$newLeadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/leads/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[ERROR] Delete lead: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

if ($newProdId) {
    try {
        $deleteResp = Invoke-RestMethod -Method Delete -Uri "$api/api/inventory/products/$newProdId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/inventory/products/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[ERROR] Delete product: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

# RESULTADOS
Write-Host "`n========== RESULTADOS FINALES ==========" -ForegroundColor Green
Write-Host "Exitosos: $pass" -ForegroundColor Green
Write-Host "Fallidos: $fail" -ForegroundColor $(if ($fail -gt 0) { "Red" } else { "Green" })
Write-Host "Total: $($pass + $fail)" -ForegroundColor Cyan
Write-Host "Porcentaje: $(if ($pass + $fail -gt 0) { [math]::Round(($pass / ($pass + $fail)) * 100, 1) } else { 0 })%" -ForegroundColor Cyan

if ($fail -eq 0) {
    Write-Host "`n✓ TODAS LAS PRUEBAS CRUD EXITOSAS!" -ForegroundColor Green
    Write-Host "✓ SISTEMA COMPLETAMENTE OPERACIONAL" -ForegroundColor Green
}

Write-Host "`n"
