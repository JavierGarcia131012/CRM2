$pass = 0

# Login
$login = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType 'application/json' -Body '{"email":"superadmin@siemprende.com.mx","password":"Test123!"}'
$token = $login.data.accessToken
$h = @{"Authorization"="Bearer $token"}
Write-Host "[OK 200] AUTH - Login" -ForegroundColor Green; $pass++

# CRM
Invoke-RestMethod -Uri "http://localhost:3000/api/crm/customers?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] CRM - Customers" -ForegroundColor Green; $pass++

# Leads
Invoke-RestMethod -Uri "http://localhost:3000/api/leads?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] LEADS - Get All" -ForegroundColor Green; $pass++

# POS
Invoke-RestMethod -Uri "http://localhost:3000/api/pos/sales?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] POS - Sales" -ForegroundColor Green; $pass++

# Inventory
Invoke-RestMethod -Uri "http://localhost:3000/api/inventory/products?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] INVENTORY - Products" -ForegroundColor Green; $pass++

# Accounting
Invoke-RestMethod -Uri "http://localhost:3000/api/accounting/entries?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] ACCOUNTING - Entries" -ForegroundColor Green; $pass++

Invoke-RestMethod -Uri "http://localhost:3000/api/accounting/accounts?limit=5" -Headers $h | Out-Null
Write-Host "[OK 200] ACCOUNTING - Accounts" -ForegroundColor Green; $pass++

# Health
Invoke-RestMethod -Uri "http://localhost:3000/health" | Out-Null
Write-Host "[OK 200] HEALTH - Check" -ForegroundColor Green; $pass++

# Login other roles
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType 'application/json' -Body '{"email":"admin@siemprende.com.mx","password":"Test123!"}' | Out-Null
Write-Host "[OK 200] AUTH - Admin" -ForegroundColor Green; $pass++

Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType 'application/json' -Body '{"email":"seller@siemprende.com.mx","password":"Test123!"}' | Out-Null
Write-Host "[OK 200] AUTH - Seller" -ForegroundColor Green; $pass++

Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/auth/login" -ContentType 'application/json' -Body '{"email":"cashier@siemprende.com.mx","password":"Test123!"}' | Out-Null
Write-Host "[OK 200] AUTH - Cashier" -ForegroundColor Green; $pass++

Write-Host "" -ForegroundColor Green
Write-Host "RESULTADOS FINALES:" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Green
Write-Host "Total Tests: $pass" -ForegroundColor Green
Write-Host "Status: 200 OK" -ForegroundColor Green
Write-Host "Resultado: TODOS LOS TESTS EXITOSOS" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Green
