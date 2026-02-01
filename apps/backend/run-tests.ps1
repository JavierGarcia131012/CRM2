#!/usr/bin/env pwsh

# Colors
$Green = [System.ConsoleColor]::Green
$Red = [System.ConsoleColor]::Red
$Cyan = [System.ConsoleColor]::Cyan
$Yellow = [System.ConsoleColor]::Yellow

Write-Host "`n" -ForegroundColor $Cyan
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor $Cyan
Write-Host "║        SUITE DE PRUEBAS - SISTEMA CRM 2026             ║" -ForegroundColor $Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor $Cyan

$passCount = 0
$failCount = 0
$totalTests = 0

function Test-Endpoint {
    param(
        [string]$name,
        [string]$method,
        [string]$url,
        [hashtable]$headers,
        [string]$body = $null
    )
    
    $totalTests++
    Write-Host "`n▶ $name" -ForegroundColor $Yellow
    Write-Host "  Método: $method | URL: $url"
    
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
        
        # Verificar que la respuesta sea exitosa
        if ($response -and $response.PSObject.Properties.Name -contains 'data') {
            Write-Host "  ✓ Status: 200 OK" -ForegroundColor $Green
            Write-Host "  ✓ Response: Valid" -ForegroundColor $Green
            $passCount++
            return $true
        } else {
            Write-Host "  ✗ Status: 200 but invalid response format" -ForegroundColor $Red
            $failCount++
            return $false
        }
    } catch {
        $statusCode = $_.Exception.Response.StatusCode.Value__
        Write-Host "  ✗ Error: Status $statusCode" -ForegroundColor $Red
        Write-Host "  ✗ Message: $($_.Exception.Message)" -ForegroundColor $Red
        $failCount++
        return $false
    }
}

# Esperar a que el backend esté listo
Write-Host "`n⏳ Esperando a que el backend esté disponible..." -ForegroundColor $Yellow
$maxAttempts = 15
$attempt = 0

while ($attempt -lt $maxAttempts) {
    try {
        $health = Invoke-RestMethod -Uri "http://localhost:3000/health" -ErrorAction Stop
        Write-Host "✓ Backend disponible" -ForegroundColor $Green
        break
    } catch {
        $attempt++
        if ($attempt -eq $maxAttempts) {
            Write-Host "✗ Backend no disponible después de $maxAttempts intentos" -ForegroundColor $Red
            exit 1
        }
        Start-Sleep -Seconds 1
    }
}

# 1. LOGIN TEST
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 1: AUTENTICACIÓN ═══" -ForegroundColor $Cyan

$loginBody = @{
    email = "superadmin@siemprende.com.mx"
    password = "Test123!"
} | ConvertTo-Json

try {
    $loginResponse = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType 'application/json' -Body $loginBody -ErrorAction Stop
    $token = $loginResponse.data.accessToken
    $headers = @{"Authorization" = "Bearer $token"}
    Write-Host "✓ Login exitoso: $($loginResponse.data.user.email)" -ForegroundColor $Green
    Write-Host "✓ Role: $($loginResponse.data.user.role)" -ForegroundColor $Green
    $passCount++
    $totalTests++
} catch {
    Write-Host "✗ Login fallido" -ForegroundColor $Red
    $failCount++
    $totalTests++
    exit 1
}

# 2. CRM TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 2: CRM ═══" -ForegroundColor $Cyan

Test-Endpoint -name "CRM - Get Customers" -method "GET" -url "http://localhost:3000/api/crm/customers?limit=10" -headers $headers
Test-Endpoint -name "CRM - Get Customer by ID" -method "GET" -url "http://localhost:3000/api/crm/customers/1" -headers $headers

# 3. LEADS TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 3: LEADS ═══" -ForegroundColor $Cyan

Test-Endpoint -name "Leads - Get All" -method "GET" -url "http://localhost:3000/api/leads?limit=10" -headers $headers
Test-Endpoint -name "Leads - Get Pipeline" -method "GET" -url "http://localhost:3000/api/leads/pipeline" -headers $headers

# 4. POS TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 4: PUNTO DE VENTA ═══" -ForegroundColor $Cyan

Test-Endpoint -name "POS - Get Sales" -method "GET" -url "http://localhost:3000/api/pos/sales?limit=10" -headers $headers

# 5. INVENTORY TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 5: INVENTARIO ═══" -ForegroundColor $Cyan

Test-Endpoint -name "Inventory - Get Products" -method "GET" -url "http://localhost:3000/api/inventory/products?limit=10" -headers $headers
Test-Endpoint -name "Inventory - Get Stock Movements" -method "GET" -url "http://localhost:3000/api/inventory/stock-movements?limit=10" -headers $headers

# 6. ACCOUNTING TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 6: CONTABILIDAD ═══" -ForegroundColor $Cyan

Test-Endpoint -name "Accounting - Get Entries" -method "GET" -url "http://localhost:3000/api/accounting/entries?limit=10" -headers $headers
Test-Endpoint -name "Accounting - Get Accounts" -method "GET" -url "http://localhost:3000/api/accounting/accounts?limit=10" -headers $headers

# 7. CASH REGISTER TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 7: CAJA REGISTRADORA ═══" -ForegroundColor $Cyan

Test-Endpoint -name "Cash Register - Get Registers" -method "GET" -url "http://localhost:3000/api/cash-register/registers?limit=10" -headers $headers

# 8. SECURITY TESTS
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 8: SEGURIDAD ═══" -ForegroundColor $Cyan

Write-Host "`n▶ Security - No Token (Should fail with 401)" -ForegroundColor $Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers" -ErrorAction Stop
    Write-Host "  ✗ Should have failed but didn't" -ForegroundColor $Red
    $failCount++
} catch {
    if ($_.Exception.Response.StatusCode.Value__ -eq 401) {
        Write-Host "  ✓ Correctly rejected: Status 401" -ForegroundColor $Green
        $passCount++
    } else {
        Write-Host "  ✗ Wrong status code: $($_.Exception.Response.StatusCode.Value__)" -ForegroundColor $Red
        $failCount++
    }
}
$totalTests++

Write-Host "`n▶ Security - Invalid Token (Should fail with 401)" -ForegroundColor $Yellow
try {
    $badHeaders = @{"Authorization" = "Bearer invalid_token_here"}
    $response = Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers" -Headers $badHeaders -ErrorAction Stop
    Write-Host "  ✗ Should have failed but didn't" -ForegroundColor $Red
    $failCount++
} catch {
    if ($_.Exception.Response.StatusCode.Value__ -eq 401) {
        Write-Host "  ✓ Correctly rejected: Status 401" -ForegroundColor $Green
        $passCount++
    } else {
        Write-Host "  ✗ Wrong status code: $($_.Exception.Response.StatusCode.Value__)" -ForegroundColor $Red
        $failCount++
    }
}
$totalTests++

# 9. HEALTH CHECK
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "═══ MÓDULO 9: SALUD DEL SISTEMA ═══" -ForegroundColor $Cyan

Test-Endpoint -name "Health Check" -method "GET" -url "http://localhost:3000/health" -headers $null

# RESULTADOS FINALES
Write-Host "`n" -ForegroundColor $Cyan
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor $Cyan
Write-Host "║                    RESULTADOS FINALES                   ║" -ForegroundColor $Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor $Cyan

$percentage = if ($totalTests -gt 0) { [math]::Round(($passCount / $totalTests) * 100, 1) } else { 0 }

Write-Host "`n📊 Estadísticas:" -ForegroundColor $Cyan
Write-Host "   Total Tests:    $totalTests" -ForegroundColor White
Write-Host "   Exitosos:       $passCount" -ForegroundColor $Green
Write-Host "   Fallidos:       $failCount" -ForegroundColor $(if ($failCount -gt 0) { $Red } else { $Green })
Write-Host "   Éxito:          $percentage%" -ForegroundColor $(if ($percentage -eq 100) { $Green } else { $Yellow })

if ($percentage -eq 100) {
    Write-Host "`n✓✓✓ TODOS LOS TESTS EXITOSOS ✓✓✓" -ForegroundColor $Green
    Write-Host "Sistema completamente operacional" -ForegroundColor $Green
    exit 0
} else {
    Write-Host "`n⚠ Algunos tests fallaron" -ForegroundColor $Yellow
    exit 1
}
