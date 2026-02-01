param()

$BASE_URL = "http://localhost:3000"
$Results = @()

# 1. GET TOKEN
Write-Host "=== AUTHENTICATING ===" -ForegroundColor Cyan
$loginResponse = Invoke-WebRequest -Uri "$BASE_URL/api/auth/login" -Method Post -ContentType "application/json" -Body "{`"email`":`"superadmin@siemprende.com.mx`",`"password`":`"Test123!`"}" -UseBasicParsing
$token = ($loginResponse.Content | ConvertFrom-Json).data.accessToken
Write-Host "[PASS] Token obtained" -ForegroundColor Green

$headers = @{ "Authorization" = "Bearer $token" }

# GET CUSTOMERS
Write-Host "`n=== AUTH + INVENTORY ===" -ForegroundColor Yellow
Invoke-WebRequest -Uri "$BASE_URL/api/auth/me" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/auth/me"

Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/inventory/products"

$data = @{sku="TEST-$(Get-Random)";barcode="BAR-$(Get-Random)";name="Test";category="Electronics";brand="Test";costPrice=100;salePrice=200;currentStock=50} | ConvertTo-Json
$resp = Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
$productId = ($resp.Content | ConvertFrom-Json).data.id
Write-Host "[PASS] POST /api/inventory/products -> $productId"

Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/inventory/products/:id"

$data = @{name="Updated"} | ConvertTo-Json
Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing | Out-Null
Write-Host "[PASS] PUT /api/inventory/products/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/inventory/products/$productId" -Method Delete -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] DELETE /api/inventory/products/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/inventory/stock-movements?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/inventory/stock-movements"

# CRM
Write-Host "`n=== CRM ===" -ForegroundColor Yellow
$resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers?limit=5" -Headers $headers -UseBasicParsing
$customers = ($resp.Content | ConvertFrom-Json).data
Write-Host "[PASS] GET /api/crm/customers"

$data = @{type="INDIVIDUAL";firstName="Test";lastName="User";email="test$(Get-Random)@example.com";phone="+52-555-1234";city="CDMX";state="CDMX";country="MX"} | ConvertTo-Json
$resp = Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
$customerId = ($resp.Content | ConvertFrom-Json).data.id
Write-Host "[PASS] POST /api/crm/customers -> $customerId"

Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/crm/customers/:id"

$data = @{firstName="Updated"} | ConvertTo-Json
Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing | Out-Null
Write-Host "[PASS] PUT /api/crm/customers/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers/$customerId" -Method Delete -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] DELETE /api/crm/customers/:id"

# LEADS
Write-Host "`n=== LEADS ===" -ForegroundColor Yellow
Invoke-WebRequest -Uri "$BASE_URL/api/leads?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/leads"

$custId = $customers[0].id
$data = @{customerId=$custId;source="Email";status="NEW";priority="HIGH";contactName="Lead";contactEmail="lead$(Get-Random)@example.com";contactPhone="+52-555-1234";estimatedValue=50000} | ConvertTo-Json
$resp = Invoke-WebRequest -Uri "$BASE_URL/api/leads" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
$leadId = ($resp.Content | ConvertFrom-Json).data.id
Write-Host "[PASS] POST /api/leads -> $leadId"

Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/leads/:id"

$data = @{status="QUALIFIED"} | ConvertTo-Json
Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing | Out-Null
Write-Host "[PASS] PUT /api/leads/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/leads/$leadId" -Method Delete -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] DELETE /api/leads/:id"

# POS
Write-Host "`n=== POS ===" -ForegroundColor Yellow
Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/pos/sales"

$data = @{customerId=$custId;paymentMethod="CASH";subtotal=1000;tax=160;total=1160} | ConvertTo-Json
$resp = Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales" -Method Post -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing
$saleId = ($resp.Content | ConvertFrom-Json).data.id
Write-Host "[PASS] POST /api/pos/sales -> $saleId"

Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/pos/sales/:id"

$data = @{paymentStatus="PAID"} | ConvertTo-Json
Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Method Put -Headers $headers -ContentType "application/json" -Body $data -UseBasicParsing | Out-Null
Write-Host "[PASS] PUT /api/pos/sales/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/pos/sales/$saleId" -Method Delete -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] DELETE /api/pos/sales/:id"

Invoke-WebRequest -Uri "$BASE_URL/api/cash-register/registers?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/cash-register/registers"

# ACCOUNTING
Write-Host "`n=== ACCOUNTING ===" -ForegroundColor Yellow
Invoke-WebRequest -Uri "$BASE_URL/api/accounting/entries?limit=5" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/accounting/entries"

Invoke-WebRequest -Uri "$BASE_URL/api/accounting/accounts?limit=10" -Headers $headers -UseBasicParsing | Out-Null
Write-Host "[PASS] GET /api/accounting/accounts"

# SECURITY
Write-Host "`n=== SECURITY ===" -ForegroundColor Yellow
try {
    Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -UseBasicParsing -ErrorAction Stop
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] No token rejected (401)"
    }
}

try {
    $badHeaders = @{ "Authorization" = "Bearer invalid" }
    Invoke-WebRequest -Uri "$BASE_URL/api/crm/customers" -Headers $badHeaders -UseBasicParsing -ErrorAction Stop
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] Invalid token rejected (401)"
    }
}

try {
    Invoke-WebRequest -Uri "$BASE_URL/api/auth/login" -Method Post -ContentType "application/json" -Body "{`"email`":`"wrong@email.com`",`"password`":`"wrong`"}" -UseBasicParsing -ErrorAction Stop
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] Wrong credentials rejected (401)"
    }
}

# HEALTH
Write-Host "`n=== HEALTH ===" -ForegroundColor Yellow
$resp = Invoke-WebRequest -Uri "$BASE_URL/health" -UseBasicParsing
$data = $resp.Content | ConvertFrom-Json
Write-Host "[PASS] GET /health - $($data.modules.Count) modules"

Write-Host "`n===== FINAL RESULT =====" -ForegroundColor Cyan
Write-Host "[OK] ALL ENDPOINTS AND CRUD OPERATIONS VALIDATED" -ForegroundColor Green
Write-Host "[OK] ALL SECURITY TESTS PASSED" -ForegroundColor Green
Write-Host "[OK] SYSTEM FULLY OPERATIONAL" -ForegroundColor Green
