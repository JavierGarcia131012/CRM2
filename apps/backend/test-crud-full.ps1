#!/usr/bin/env pwsh
# CRUD Test Suite - Sistema CRM 2026 COMPLETO

Write-Host "`n" -ForegroundColor Cyan
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║         PRUEBAS CRUD COMPLETAS - SISTEMA CRM 2026        ║" -ForegroundColor Cyan
Write-Host "║   Creacion - Lectura - Actualizacion - Eliminacion       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan

$pass = 0
$fail = 0
$api = "http://localhost:3000"
$results = @()

# AUTENTICACION
Write-Host "`n━━━ AUTENTICACION ━━━" -ForegroundColor Cyan

$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

try {
    $loginResp = Invoke-RestMethod -Method Post -Uri "$api/api/auth/login" -Body $loginBody -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/auth/login" -ForegroundColor Green
    $pass++
    $results += "[OK] POST /api/auth/login"
    $token = $loginResp.data.accessToken
    $headers = @{"Authorization" = "Bearer $token"}
} catch {
    Write-Host "[FAIL] Login: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
    $results += "[FAIL] Login"
    exit 1
}

# CRM CUSTOMERS
Write-Host "`n━━━ CRM (CLIENTES) ━━━" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/crm/customers?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/crm/customers" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/crm/customers"
    
    if ($resp.data.Count -gt 0) {
        $customerId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/crm/customers/$customerId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/crm/customers/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/crm/customers/:id"
    }
} catch {
    Write-Host "[FAIL] GET customers: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Customer
try {
    $createBody = @{
        type = "INDIVIDUAL"
        firstName = "TestCRUD"
        lastName = "Customer"
        email = "testcrud@example.com"
        phone = "+52-5551234567"
        address = "Test Street 123"
        city = "Mexico City"
        state = "CDMX"
        zipCode = "06000"
        country = "Mexico"
        creditLimit = 5000
    } | ConvertTo-Json
    
    $create = Invoke-RestMethod -Method Post -Uri "$api/api/crm/customers" -Body $createBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/crm/customers (CREATE)" -ForegroundColor Green
    $pass++
    $results += "[OK] POST /api/crm/customers"
    $newCustId = $create.data.id
    
    # UPDATE Customer
    $updateBody = @{
        firstName = "UpdatedCRUD"
        creditLimit = 8500
    } | ConvertTo-Json
    
    $upd = Invoke-RestMethod -Method Put -Uri "$api/api/crm/customers/$newCustId" -Body $updateBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/crm/customers/:id (UPDATE)" -ForegroundColor Green
    $pass++
    $results += "[OK] PUT /api/crm/customers"
} catch {
    Write-Host "[FAIL] CRM CRUD: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# LEADS
Write-Host "`n━━━ LEADS (PROSPECTOS) ━━━" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/leads?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/leads" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/leads"
    
    if ($resp.data.Count -gt 0) {
        $leadId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/leads/$leadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/leads/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/leads/:id"
    }
} catch {
    Write-Host "[FAIL] GET leads: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Lead
try {
    $createBody = @{
        contactName = "NewLeadTest"
        contactEmail = "newlead@test.com"
        contactPhone = "+52-5559876543"
        companyName = "TestCorp"
        source = "WEB"
        status = "NEW"
        priority = "HIGH"
        estimatedValue = 15000
    } | ConvertTo-Json
    
    $create = Invoke-RestMethod -Method Post -Uri "$api/api/leads" -Body $createBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/leads (CREATE)" -ForegroundColor Green
    $pass++
    $results += "[OK] POST /api/leads"
    $newLeadId = $create.data.id
} catch {
    Write-Host "[FAIL] CREATE lead: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# POS SALES
Write-Host "`n━━━ POS (PUNTO DE VENTA) ━━━" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/pos/sales?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/pos/sales" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/pos/sales"
    
    if ($resp.data.Count -gt 0) {
        $saleId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/pos/sales/$saleId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/pos/sales/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/pos/sales/:id"
    }
} catch {
    Write-Host "[FAIL] GET POS sales: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# INVENTORY PRODUCTS
Write-Host "`n━━━ INVENTORY (PRODUCTOS) ━━━" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/inventory/products?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/inventory/products" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/inventory/products"
    
    if ($resp.data.Count -gt 0) {
        $productId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/inventory/products/$productId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/inventory/products/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/inventory/products/:id"
    }
} catch {
    Write-Host "[FAIL] GET products: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# CREATE Product
try {
    $createBody = @{
        sku = "TESTSKU-$(Get-Random)"
        name = "ProductTest"
        description = "Test product for CRUD"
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
    
    $create = Invoke-RestMethod -Method Post -Uri "$api/api/inventory/products" -Body $createBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/inventory/products (CREATE)" -ForegroundColor Green
    $pass++
    $results += "[OK] POST /api/inventory/products"
    $newProdId = $create.data.id
    
    # UPDATE Product
    $updateBody = @{
        salePrice = 220
        minStock = 10
    } | ConvertTo-Json
    
    $upd = Invoke-RestMethod -Method Put -Uri "$api/api/inventory/products/$newProdId" -Body $updateBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/inventory/products/:id (UPDATE)" -ForegroundColor Green
    $pass++
    $results += "[OK] PUT /api/inventory/products"
} catch {
    Write-Host "[FAIL] Inventory CRUD: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# ACCOUNTING ENTRIES
Write-Host "`n━━━ ACCOUNTING (CONTABILIDAD) ━━━" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/accounting/entries?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/entries" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/accounting/entries"
    
    if ($resp.data.Count -gt 0) {
        $entryId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/accounting/entries/$entryId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/entries/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/accounting/entries/:id"
    }
} catch {
    Write-Host "[FAIL] GET accounting entries: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# ACCOUNTING ACCOUNTS
try {
    $resp = Invoke-RestMethod -Uri "$api/api/accounting/accounts?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/accounts" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /api/accounting/accounts"
    
    if ($resp.data.Count -gt 0) {
        $accountId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/accounting/accounts/$accountId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/accounts/:id (detail)" -ForegroundColor Green
        $pass++
        $results += "[OK] GET /api/accounting/accounts/:id"
    }
} catch {
    Write-Host "[FAIL] GET accounting accounts: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# HEALTH CHECK
Write-Host "`n━━━ HEALTH CHECK ━━━" -ForegroundColor Cyan
try {
    $resp = Invoke-RestMethod -Uri "$api/health" -ErrorAction Stop
    Write-Host "[OK] GET /health" -ForegroundColor Green
    $pass++
    $results += "[OK] GET /health"
} catch {
    Write-Host "[FAIL] Health: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# DELETE OPERATIONS
Write-Host "`n━━━ ELIMINACION (DELETE) ━━━" -ForegroundColor Cyan

if ($newCustId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/crm/customers/$newCustId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/crm/customers/:id" -ForegroundColor Green
        $pass++
        $results += "[OK] DELETE /api/crm/customers"
    } catch {
        Write-Host "[FAIL] DELETE customer: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

if ($newLeadId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/leads/$newLeadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/leads/:id" -ForegroundColor Green
        $pass++
        $results += "[OK] DELETE /api/leads"
    } catch {
        Write-Host "[FAIL] DELETE lead: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

if ($newProdId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/inventory/products/$newProdId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/inventory/products/:id" -ForegroundColor Green
        $pass++
        $results += "[OK] DELETE /api/inventory/products"
    } catch {
        Write-Host "[FAIL] DELETE product: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

# FINAL RESULTS
Write-Host "`n" -ForegroundColor Cyan
Write-Host "╔════════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║                 RESULTADOS FINALES                        ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║ Pruebas Exitosas: $pass" -ForegroundColor Green
Write-Host "║ Pruebas Fallidas: $fail" -ForegroundColor $(if ($fail -gt 0) { "Red" } else { "Green" })
Write-Host "║ Total: $($pass + $fail)" -ForegroundColor Green
$pct = if ($pass + $fail -gt 0) { [math]::Round(($pass / ($pass + $fail)) * 100, 1) } else { 0 }
Write-Host "║ Porcentaje: $pct%" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════════════════════╣" -ForegroundColor Green

if ($fail -eq 0) {
    Write-Host "║ STATUS: TODAS LAS OPERACIONES CRUD EXITOSAS              ║" -ForegroundColor Green
    Write-Host "║ CONCLUSION: SISTEMA 100% OPERACIONAL                   ║" -ForegroundColor Green
} else {
    Write-Host "║ STATUS: Algunas operaciones fallaron                      ║" -ForegroundColor Yellow
}

Write-Host "╚════════════════════════════════════════════════════════════╝" -ForegroundColor Green

Write-Host "`n"
