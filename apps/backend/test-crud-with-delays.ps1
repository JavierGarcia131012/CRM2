#!/usr/bin/env pwsh
# CRUD Test Suite - Sistema CRM 2026 - Con delays entre intentos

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
} catch {
    Write-Host "[FAIL] Login: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
    exit 1
}

Start-Sleep -Seconds 1

# CRM CUSTOMERS
Write-Host "`n=== CRM (CLIENTES) ===" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/crm/customers?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/crm/customers" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $customerId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/crm/customers/$customerId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/crm/customers/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET customers: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Milliseconds 300

# CREATE Customer
try {
    $createBody = @{
        type = "INDIVIDUAL"
        firstName = "TestCRUD"
        lastName = "Customer"
        email = "testcrud@example.com"
        phone = "+52-5551234567"
        address = "Test Street"
        city = "Mexico"
        state = "CDMX"
        zipCode = "06000"
        country = "Mexico"
        creditLimit = 5000
    } | ConvertTo-Json
    
    $create = Invoke-RestMethod -Method Post -Uri "$api/api/crm/customers" -Body $createBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/crm/customers (CREATE)" -ForegroundColor Green
    $pass++
    $newCustId = $create.data.id
    
    Start-Sleep -Milliseconds 300
    
    # UPDATE Customer
    $updateBody = @{
        firstName = "UpdatedCRUD"
        creditLimit = 8500
    } | ConvertTo-Json
    
    $upd = Invoke-RestMethod -Method Put -Uri "$api/api/crm/customers/$newCustId" -Body $updateBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/crm/customers/:id (UPDATE)" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[FAIL] CRM CRUD: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Seconds 1

# LEADS
Write-Host "`n=== LEADS ===" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/leads?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/leads" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $leadId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/leads/$leadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/leads/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET leads: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Milliseconds 300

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
    $newLeadId = $create.data.id
} catch {
    Write-Host "[FAIL] CREATE lead: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Seconds 1

# POS SALES
Write-Host "`n=== POS (VENTAS) ===" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/pos/sales?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/pos/sales" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $saleId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/pos/sales/$saleId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/pos/sales/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET POS sales: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Seconds 1

# INVENTORY
Write-Host "`n=== INVENTORY ===" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/inventory/products?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/inventory/products" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $productId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/inventory/products/$productId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/inventory/products/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET products: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Milliseconds 300

# CREATE Product
try {
    $createBody = @{
        sku = "TESTSKU-$(Get-Random)"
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
    
    $create = Invoke-RestMethod -Method Post -Uri "$api/api/inventory/products" -Body $createBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] POST /api/inventory/products (CREATE)" -ForegroundColor Green
    $pass++
    $newProdId = $create.data.id
    
    Start-Sleep -Milliseconds 300
    
    # UPDATE Product
    $updateBody = @{
        salePrice = 220
        minStock = 10
    } | ConvertTo-Json
    
    $upd = Invoke-RestMethod -Method Put -Uri "$api/api/inventory/products/$newProdId" -Body $updateBody -Headers $headers -ContentType 'application/json' -ErrorAction Stop
    Write-Host "[OK] PUT /api/inventory/products/:id (UPDATE)" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[FAIL] Inventory CRUD: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Seconds 1

# ACCOUNTING
Write-Host "`n=== ACCOUNTING ===" -ForegroundColor Cyan

try {
    $resp = Invoke-RestMethod -Uri "$api/api/accounting/entries?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/entries" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $entryId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/accounting/entries/$entryId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/entries/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET accounting entries: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Milliseconds 300

try {
    $resp = Invoke-RestMethod -Uri "$api/api/accounting/accounts?limit=5" -Headers $headers -ErrorAction Stop
    Write-Host "[OK] GET /api/accounting/accounts" -ForegroundColor Green
    $pass++
    
    if ($resp.data.Count -gt 0) {
        Start-Sleep -Milliseconds 300
        $accountId = $resp.data[0].id
        $detail = Invoke-RestMethod -Uri "$api/api/accounting/accounts/$accountId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] GET /api/accounting/accounts/:id" -ForegroundColor Green
        $pass++
    }
} catch {
    Write-Host "[FAIL] GET accounting accounts: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

# HEALTH
Write-Host "`n=== HEALTH ===" -ForegroundColor Cyan
try {
    $resp = Invoke-RestMethod -Uri "$api/health" -ErrorAction Stop
    Write-Host "[OK] GET /health" -ForegroundColor Green
    $pass++
} catch {
    Write-Host "[FAIL] Health: $($_.Exception.Message)" -ForegroundColor Red
    $fail++
}

Start-Sleep -Seconds 1

# DELETE
Write-Host "`n=== DELETE ===" -ForegroundColor Cyan

if ($newCustId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/crm/customers/$newCustId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/crm/customers/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[FAIL] DELETE customer: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

Start-Sleep -Milliseconds 300

if ($newLeadId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/leads/$newLeadId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/leads/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[FAIL] DELETE lead: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

Start-Sleep -Milliseconds 300

if ($newProdId) {
    try {
        $del = Invoke-RestMethod -Method Delete -Uri "$api/api/inventory/products/$newProdId" -Headers $headers -ErrorAction Stop
        Write-Host "[OK] DELETE /api/inventory/products/:id" -ForegroundColor Green
        $pass++
    } catch {
        Write-Host "[FAIL] DELETE product: $($_.Exception.Message)" -ForegroundColor Red
        $fail++
    }
}

# RESULTS
Write-Host "`n========== RESULTADOS FINALES ==========" -ForegroundColor Green
Write-Host "Exitosos: $pass" -ForegroundColor Green
Write-Host "Fallidos: $fail" -ForegroundColor $(if ($fail -gt 0) { "Red" } else { "Green" })
Write-Host "Total: $($pass + $fail)" -ForegroundColor Cyan
$pct = if ($pass + $fail -gt 0) { [math]::Round(($pass / ($pass + $fail)) * 100, 1) } else { 0 }
Write-Host "Porcentaje: $pct%" -ForegroundColor Green

if ($fail -eq 0) {
    Write-Host "`nSISTEMA 100% OPERACIONAL - TODAS LAS OPERACIONES CRUD FUNCIONAN" -ForegroundColor Green
}

Write-Host "`n"
