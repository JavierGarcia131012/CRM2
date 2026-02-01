# 🎯 REFERENCIA RÁPIDA - API DE CONTABILIDAD

## Endpoints Disponibles

### GET /api/accounting/accounts
Obtiene el catálogo completo de cuentas

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "...",
      "code": "1010",
      "name": "Caja",
      "type": "ASSET",
      "category": "CURRENT_ASSET",
      "balance": 50000
    }
  ]
}
```

---

### GET /api/accounting/balance-sheet
Balance General

**Parámetros:**
- `asOfDate` (opcional): Fecha de corte (ISO 8601)

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "asOfDate": "2026-01-27T00:00:00Z",
    "assets": 100000,
    "liabilities": 30000,
    "equity": 70000,
    "totalLiabilitiesAndEquity": 100000
  }
}
```

---

### GET /api/accounting/income-statement
Estado de Resultados

**Parámetros (requeridos):**
- `startDate`: Fecha inicial (ISO 8601)
- `endDate`: Fecha final (ISO 8601)

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "period": {
      "startDate": "2026-01-01T00:00:00Z",
      "endDate": "2026-01-27T00:00:00Z"
    },
    "revenue": 100000,
    "cogs": 40000,
    "grossProfit": 60000,
    "grossMargin": 60,
    "expenses": 20000,
    "netIncome": 40000
  }
}
```

---

### GET /api/accounting/trial-balance
Balance de Comprobación

**Parámetros:**
- `asOfDate` (opcional): Fecha de corte

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "asOfDate": "2026-01-27T00:00:00Z",
    "accounts": [
      {
        "id": "...",
        "code": "1010",
        "name": "Caja",
        "debits": 50000,
        "credits": 0,
        "balance": 50000
      }
    ],
    "totalDebits": 100000,
    "totalCredits": 100000,
    "balanced": true
  }
}
```

---

### GET /api/accounting/cash-flow
Flujo de Caja

**Parámetros:**
- `startDate`: Fecha inicial
- `endDate`: Fecha final

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "period": {
      "startDate": "2026-01-01T00:00:00Z",
      "endDate": "2026-01-27T00:00:00Z"
    },
    "operatingCash": 40000,
    "investingCash": -10000,
    "financingCash": 0,
    "netCashFlow": 30000
  }
}
```

---

### GET /api/accounting/ratios
Ratios Financieros

**Parámetros:**
- `startDate`: Fecha inicial
- `endDate`: Fecha final

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "liquidity": {
      "currentRatio": 2.5,
      "quickRatio": 2.0
    },
    "profitability": {
      "grossMargin": 60,
      "netMargin": 40,
      "roe": 57.14,
      "roa": 40
    },
    "solvency": {
      "debtRatio": 0.3,
      "debtToEquity": 0.43
    }
  }
}
```

---

### POST /api/accounting/entries
Crear Asiento Contable

**Body:**
```json
{
  "description": "Pago de servicios",
  "date": "2026-01-27T10:00:00Z",
  "entries": [
    {
      "debitAccountId": "5020",
      "amount": 1000,
      "memo": "Servicio de internet"
    },
    {
      "creditAccountId": "1010",
      "amount": 1000,
      "memo": "Pago desde caja"
    }
  ],
  "reference": "INV001",
  "referenceType": "INVOICE"
}
```

**Validaciones:**
- Débitos = Créditos (obligatorio)
- Mínimo 2 líneas
- Montos positivos
- Descripción requerida

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "id": "...",
    "entryNumber": "AC202601000001",
    "date": "2026-01-27T10:00:00Z",
    "description": "Pago de servicios",
    "journalEntries": [...]
  }
}
```

---

## Códigos de Cuenta Estándar

### Activos (1000)
| Código | Cuenta | Uso |
|--------|--------|-----|
| 1010 | Caja | Dinero en efectivo |
| 1020 | Bancos | Dinero en cuenta banco |
| 1110 | Cuentas por Cobrar | Lo que clientes deben |
| 1120 | Inventario | Productos en stock |

### Pasivos (2000)
| Código | Cuenta | Uso |
|--------|--------|-----|
| 2010 | Cuentas por Pagar | Lo que debo a proveedores |
| 2110 | IVA por Pagar | Impuesto a recaudador |

### Capital (3000)
| Código | Cuenta | Uso |
|--------|--------|-----|
| 3010 | Capital Social | Inversión inicial |

### Ingresos (4000)
| Código | Cuenta | Uso |
|--------|--------|-----|
| 4010 | Ingresos por Ventas | Ventas normales |

### Costos y Gastos (5000)
| Código | Cuenta | Uso |
|--------|--------|-----|
| 5010 | Costo de Ventas | CMV |
| 5020 | Gastos de Operación | Servicios, salarios, etc |

---

## Ratios Clave

### Liquidez
```
Razón Corriente = Activos Corrientes / Pasivos Corrientes
├─ Sano: > 1.5
├─ Alerta: 0.5 - 1.5
└─ Crítico: < 0.5
```

### Rentabilidad
```
Margen Neto = (Utilidad Neta / Ingresos) × 100
├─ Excelente: > 10%
├─ Bueno: 5-10%
└─ Bajo: < 5%
```

### Solvencia
```
Razón de Deuda = Pasivos / Activos
├─ Prudente: < 60%
├─ Alerta: 60-80%
└─ Riesgo: > 80%
```

---

## Casos de Uso

### Caso 1: Venta de Productos
```
Vendo productos por $1,000 (CMV: $400)

Asiento 1 - Venta:
  Débito: Caja           $1,000
  Crédito: Ventas                $1,000

Asiento 2 - CMV:
  Débito: Costo Ventas   $400
  Crédito: Inventario            $400

Resultado:
  Revenue: $1,000
  COGS: $400
  Gross Profit: $600
```

### Caso 2: Pago de Servicios
```
Pago servicio de internet $100

Asiento:
  Débito: Gastos Operación   $100
  Crédito: Caja                    $100
```

### Caso 3: Compra a Crédito
```
Compro inventario por $500 a crédito

Asiento:
  Débito: Inventario           $500
  Crédito: Cuentas por Pagar        $500
```

---

## Integraciones

### Automáticas
- ✅ Asientos al procesar ventas
- ✅ CMV automático
- ✅ Saldos actualizados en tiempo real

### Manuales
- ✅ Crear asientos directamente
- ✅ Ajustes de fin de período
- ✅ Reversiones contables

---

## Errores Comunes

### "Débitos y créditos no son iguales"
```
✗ Débitos: $1,000
✗ Créditos: $900
→ Solución: Verificar montos
```

### "Cuenta no encontrada"
```
✗ creditAccountId no existe
→ Solución: Usar códigos válidos (1010, 5020, etc)
```

### "Monto debe ser positivo"
```
✗ amount: -100
→ Solución: Usar montos positivos
```

---

## Headers Requeridos

```
Authorization: Bearer <token_jwt>
Content-Type: application/json
```

---

## Ejemplo Frontend

```typescript
// Hook
const { income, balance, ratios } = useAccounting('month');

// API Direct
const response = await accountingApi.incomeStatement(
  startDate,
  endDate
);

// Con Periodo
const { startDate, endDate } = getDateRange('month');
const data = await accountingApi.cashFlow(startDate, endDate);
```

---

## Performance

| Operación | Tiempo Típico |
|-----------|--------------|
| Obtener cuentas | < 100ms |
| Balance sheet | < 150ms |
| Income statement | < 200ms |
| Ratios | < 250ms |
| Crear asiento | < 300ms |

---

## Límites

| Recurso | Límite |
|---------|--------|
| Cuentas por org | Sin límite |
| Asientos por mes | Sin límite |
| Líneas por asiento | Sin límite |
| Período máximo | Sin límite |

---

**Última actualización**: 27/01/2026

---

