# Comprehensive Endpoint Testing Script - All Modules

$BASE_URL = "http://localhost:3000"
$Results = @()

function Log-Test {
    param($Method, $Endpoint, $Status, $Details)
    $Results += @{
        Method = $Method
        Endpoint = $Endpoint
        Status = $Status
        Details = $Details
        Timestamp = Get-Date
    }
    $icon = if ($Status -eq "[OK]") { "[PASS]" } else { "[FAIL]" }
    Write-Host "$icon $Method $Endpoint -> $Status" -ForegroundColor (if ($Status -eq "[OK]") { "Green" } else { "Red" })
}

# 1. GET TOKEN
Write-Host "`n=== AUTHENTICATING ===" -ForegroundColor Cyan
$loginResponse = Invoke-WebRequest -Uri "$BASE_URL/api/auth/login" -Method Post -ContentType "application/json" -Body "{`"email`":`"superadmin@siemprende.com.mx`",`"password`":`"Test123!`"}" -UseBasicParsing
$token = ($loginResponse.Content | ConvertFrom-Json).data.accessToken
Write-Host "[OK] Token obtained for SUPER_ADMIN" -ForegroundColor Green

$headers = @{ "Authorization" = "Bearer $token" }

# ============ AUTH MODULE ============
Write-Host "`n=== AUTH MODULE ===" -ForegroundColor Yellow

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/auth/me" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/auth/me" "✓" "Current user info"
} catch { Log-Test "GET" "/api/auth/me" "✗" $_.Exception.Message }

# ============ INVENTORY MODULE ============
Write-Host "`n📦 INVENTORY MODULE" -ForegroundColor Yellow

# Products
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products?limit=5" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/inventory/products" "✓" "Retrieved 5 products"
} catch { Log-Test "GET" "/api/inventory/products" "✗" $_.Exception.Message }

try {
    $data = @{
        sku = "TEST-SKU-$(Get-Random)"
        barcode = "TEST-BAR-$(Get-Random)"
        name = "Test Product $(Get-Random)"
        category = "Electronics"
        brand = "TestBrand"
        costPrice = 100
        salePrice = 200
        currentStock = 50
    } | ConvertTo-Json
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
    $productId = ($resp.Content | ConvertFrom-Json).data.id
    Log-Test "POST" "/api/inventory/products" "✓" "Product created: $productId"
} catch { Log-Test "POST" "/api/inventory/products" "✗" $_.Exception.Message }

if ($productId) {
    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Headers $headers -UseBasicParsing
        Log-Test "GET" "/api/inventory/products/:id" "✓" "Retrieved product detail"
    } catch { Log-Test "GET" "/api/inventory/products/:id" "✗" $_.Exception.Message }

    try {
        $data = @{ name = "Updated Product $(Get-Random)" } | ConvertTo-Json
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
        Log-Test "PUT" "/api/inventory/products/:id" "✓" "Product updated"
    } catch { Log-Test "PUT" "/api/inventory/products/:id" "✗" $_.Exception.Message }

    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Method Delete -Headers $headers -UseBasicParsing
        Log-Test "DELETE" "/api/inventory/products/:id" "✓" "Product deleted"
    } catch { Log-Test "DELETE" "/api/inventory/products/:id" "✗" $_.Exception.Message }
}

# Stock Movements
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/stock-movements?limit=5" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/inventory/stock-movements" "✓" "Retrieved movements"
} catch { Log-Test "GET" "/api/inventory/stock-movements" "✗" $_.Exception.Message }

# ============ CRM MODULE ============
Write-Host "`n👥 CRM MODULE" -ForegroundColor Yellow

# Customers
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers?limit=5" -Headers $headers -UseBasicParsing
    $customers = ($resp.Content | ConvertFrom-Json).data
    Log-Test "GET" "/api/crm/customers" "✓" "Retrieved customers"
} catch { Log-Test "GET" "/api/crm/customers" "✗" $_.Exception.Message }

try {
    $data = @{
        type = "INDIVIDUAL"
        firstName = "Test"
        lastName = "Customer"
        email = "test$(Get-Random)@example.com"
        phone = "+52-555-$(Get-Random)"
        city = "Mexico City"
        state = "CDMX"
        country = "MX"
    } | ConvertTo-Json
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
    $customerId = ($resp.Content | ConvertFrom-Json).data.id
    Log-Test "POST" "/api/crm/customers" "✓" "Customer created: $customerId"
} catch { Log-Test "POST" "/api/crm/customers" "✗" $_.Exception.Message }

if ($customerId) {
    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Headers $headers -UseBasicParsing
        Log-Test "GET" "/api/crm/customers/:id" "✓" "Retrieved customer detail"
    } catch { Log-Test "GET" "/api/crm/customers/:id" "✗" $_.Exception.Message }

    try {
        $data = @{ firstName = "Updated" } | ConvertTo-Json
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
        Log-Test "PUT" "/api/crm/customers/:id" "✓" "Customer updated"
    } catch { Log-Test "PUT" "/api/crm/customers/:id" "✗" $_.Exception.Message }

    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Method Delete -Headers $headers -UseBasicParsing
        Log-Test "DELETE" "/api/crm/customers/:id" "✓" "Customer deleted"
    } catch { Log-Test "DELETE" "/api/crm/customers/:id" "✗" $_.Exception.Message }
}

# ============ LEADS MODULE ============
Write-Host "`n🎯 LEADS MODULE" -ForegroundColor Yellow

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads?limit=5" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/leads" "✓" "Retrieved leads"
} catch { Log-Test "GET" "/api/leads" "✗" $_.Exception.Message }

try {
    $custId = $customers[0].id
    $data = @{
        customerId = $custId
        source = "Email"
        status = "NEW"
        priority = "HIGH"
        contactName = "Lead Test"
        contactEmail = "leadtest$(Get-Random)@example.com"
        contactPhone = "+52-555-$(Get-Random)"
        estimatedValue = 50000
    } | ConvertTo-Json
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
    $leadId = ($resp.Content | ConvertFrom-Json).data.id
    Log-Test "POST" "/api/leads" "✓" "Lead created: $leadId"
} catch { Log-Test "POST" "/api/leads" "✗" $_.Exception.Message }

if ($leadId) {
    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Headers $headers -UseBasicParsing
        Log-Test "GET" "/api/leads/:id" "✓" "Retrieved lead detail"
    } catch { Log-Test "GET" "/api/leads/:id" "✗" $_.Exception.Message }

    try {
        $data = @{ status = "QUALIFIED" } | ConvertTo-Json
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
        Log-Test "PUT" "/api/leads/:id" "✓" "Lead updated"
    } catch { Log-Test "PUT" "/api/leads/:id" "✗" $_.Exception.Message }

    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Method Delete -Headers $headers -UseBasicParsing
        Log-Test "DELETE" "/api/leads/:id" "✓" "Lead deleted"
    } catch { Log-Test "DELETE" "/api/leads/:id" "✗" $_.Exception.Message }
}

# ============ POS MODULE ============
Write-Host "`n💰 POS MODULE" -ForegroundColor Yellow

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales?limit=5" -Headers $headers -UseBasicParsing
    $sales = ($resp.Content | ConvertFrom-Json).data
    Log-Test "GET" "/api/pos/sales" "✓" "Retrieved sales"
} catch { Log-Test "GET" "/api/pos/sales" "✗" $_.Exception.Message }

try {
    $custId = $customers[0].id
    $data = @{
        customerId = $custId
        paymentMethod = "CASH"
        subtotal = 1000
        tax = 160
        total = 1160
    } | ConvertTo-Json
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
    $saleId = ($resp.Content | ConvertFrom-Json).data.id
    Log-Test "POST" "/api/pos/sales" "✓" "Sale created: $saleId"
} catch { Log-Test "POST" "/api/pos/sales" "✗" $_.Exception.Message }

if ($saleId) {
    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Headers $headers -UseBasicParsing
        Log-Test "GET" "/api/pos/sales/:id" "✓" "Retrieved sale detail"
    } catch { Log-Test "GET" "/api/pos/sales/:id" "✗" $_.Exception.Message }

    try {
        $data = @{ paymentStatus = "PAID" } | ConvertTo-Json
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
        Log-Test "PUT" "/api/pos/sales/:id" "✓" "Sale updated"
    } catch { Log-Test "PUT" "/api/pos/sales/:id" "✗" $_.Exception.Message }

    try {
        $resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Method Delete -Headers $headers -UseBasicParsing
        Log-Test "DELETE" "/api/pos/sales/:id" "✓" "Sale deleted"
    } catch { Log-Test "DELETE" "/api/pos/sales/:id" "✗" $_.Exception.Message }
}

# Cash Register
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/cash-register/registers?limit=5" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/cash-register/registers" "✓" "Retrieved registers"
} catch { Log-Test "GET" "/api/cash-register/registers" "✗" $_.Exception.Message }

# ============ ACCOUNTING MODULE ============
Write-Host "`n📊 ACCOUNTING MODULE" -ForegroundColor Yellow

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/accounting/entries?limit=5" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/accounting/entries" "✓" "Retrieved entries"
} catch { Log-Test "GET" "/api/accounting/entries" "✗" $_.Exception.Message }

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/accounting/accounts?limit=10" -Headers $headers -UseBasicParsing
    Log-Test "GET" "/api/accounting/accounts" "✓" "Retrieved accounts"
} catch { Log-Test "GET" "/api/accounting/accounts" "✗" $_.Exception.Message }

# ============ VALIDATION TESTS ============
Write-Host "`n🔒 SECURITY TESTS" -ForegroundColor Yellow

# Test without token
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -UseBasicParsing -ErrorAction Stop
    Log-Test "GET" "/api/crm/customers (no token)" "✗" "Should have failed"
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Log-Test "GET" "/api/crm/customers (no token)" "✓" "Correctly rejected (401)"
    } else {
        Log-Test "GET" "/api/crm/customers (no token)" "✗" "Wrong error code"
    }
}

# Test with invalid token
try {
    $badHeaders = @{ "Authorization" = "Bearer invalid-token" }
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -Headers $badHeaders -UseBasicParsing -ErrorAction Stop
    Log-Test "GET" "/api/crm/customers (invalid token)" "✗" "Should have failed"
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Log-Test "GET" "/api/crm/customers (invalid token)" "✓" "Correctly rejected (401)"
    } else {
        Log-Test "GET" "/api/crm/customers (invalid token)" "✗" "Wrong error code"
    }
}

# Test with wrong credentials
try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/api/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"wrong@email.com","password":"wrongpass"}' -UseBasicParsing -ErrorAction Stop
    Log-Test "POST" "/api/auth/login (wrong credentials)" "✗" "Should have failed"
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Log-Test "POST" "/api/auth/login (wrong credentials)" "✓" "Correctly rejected (401)"
    } else {
        Log-Test "POST" "/api/auth/login (wrong credentials)" "✗" "Wrong error code"
    }
}

# ============ HEALTH CHECK ============
Write-Host "`n💚 HEALTH CHECK" -ForegroundColor Yellow

try {
    $resp = Invoke-WebRequest -Uri "$BASE_URL/health" -UseBasicParsing
    $data = $resp.Content | ConvertFrom-Json
    Log-Test "GET" "/health" "✓" "$($data.modules.Count) modules active"
} catch { Log-Test "GET" "/health" "✗" $_.Exception.Message }

# ============ SUMMARY ============
Write-Host "`n" -ForegroundColor White
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
$passed = ($Results | Where-Object { $_.Status -eq "✓" }).Count
$failed = ($Results | Where-Object { $_.Status -eq "✗" }).Count
$total = $Results.Count

Write-Host "TOTAL TESTS: $total" -ForegroundColor White
Write-Host "PASSED: $passed ✅" -ForegroundColor Green
Write-Host "FAILED: $failed ❌" -ForegroundColor Red
Write-Host "SUCCESS RATE: $([math]::Round(($passed/$total)*100, 2))%" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan

if ($failed -eq 0) {
    Write-Host "`n✅ ALL TESTS PASSED - SYSTEM FULLY OPERATIONAL" -ForegroundColor Green
} else {
    Write-Host "`n⚠️  SOME TESTS FAILED - REVIEW ABOVE" -ForegroundColor Yellow
}
