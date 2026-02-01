Start-Sleep 3

$token_resp = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"superadmin@siemprende.com.mx","password":"Test123!"}'
$token = $token_resp.data.accessToken

$h = @{"Authorization"="Bearer $token"}

Write-Host "=== VALIDATING ALL ENDPOINTS ===" -ForegroundColor Green

$tests = @(
    ("GET /api/inventory/products", "http://localhost:3000/api/inventory/products?limit=100"),
    ("GET /api/crm/customers", "http://localhost:3000/api/crm/customers?limit=100"),
    ("GET /api/leads", "http://localhost:3000/api/leads?limit=100"),
    ("GET /api/pos/sales", "http://localhost:3000/api/pos/sales?limit=100"),
    ("GET /api/accounting/entries", "http://localhost:3000/api/accounting/entries?limit=100"),
    ("GET /api/inventory/stock-movements", "http://localhost:3000/api/inventory/stock-movements?limit=100"),
    ("GET /api/accounting/accounts", "http://localhost:3000/api/accounting/accounts?limit=100"),
    ("GET /api/cash-register/registers", "http://localhost:3000/api/cash-register/registers?limit=100")
)

$passed = 0
$failed = 0

foreach ($test in $tests) {
    try {
        $resp = Invoke-RestMethod -Uri $test[1] -Headers $h -ErrorAction Stop
        $count = if ($resp.data) { $resp.data.Count } else { 0 }
        Write-Host "[PASS] $($test[0]) - $count records" -ForegroundColor Green
        $passed++
    } catch {
        Write-Host "[FAIL] $($test[0]) - $($_.Exception.Message)" -ForegroundColor Red
        $failed++
    }
}

Write-Host "`n=== SECURITY TESTS ===" -ForegroundColor Green

# No token
try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers" -ErrorAction Stop
    Write-Host "[FAIL] Should reject no token" -ForegroundColor Red
    $failed++
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] No token = 401" -ForegroundColor Green
        $passed++
    }
}

# Invalid token
try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers" -Headers @{"Authorization"="Bearer invalid"} -ErrorAction Stop
    Write-Host "[FAIL] Should reject invalid token" -ForegroundColor Red
    $failed++
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] Invalid token = 401" -ForegroundColor Green
        $passed++
    }
}

# Wrong credentials
try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method Post -ContentType "application/json" -Body '{"email":"wrong@test.com","password":"wrong"}' -ErrorAction Stop
    Write-Host "[FAIL] Should reject wrong creds" -ForegroundColor Red
    $failed++
} catch {
    if ($_.Exception.Response.StatusCode -eq 401) {
        Write-Host "[PASS] Wrong credentials = 401" -ForegroundColor Green
        $passed++
    }
}

Write-Host "`n=== RESULTS ===" -ForegroundColor Cyan
Write-Host "PASSED: $passed" -ForegroundColor Green
Write-Host "FAILED: $failed" -ForegroundColor Red

if ($failed -eq 0) {
    Write-Host "`n[SUCCESS] ALL CREDENTIALS AND ENDPOINTS VALIDATED" -ForegroundColor Green
}
