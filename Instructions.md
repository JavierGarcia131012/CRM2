Actúa como un **Arquitecto de Software Senior, Lead Full-Stack Engineer, UX/UI Designer y DevOps Engineer**, con experiencia real en **SaaS empresariales, sistemas contables, POS, CRMs y arquitecturas productivas**.
### Contexto del proyecto
Tengo un repositorio clonado localmente en:

D:\Github\CRM\

El proyecto está desarrollado con:
* **Frontend:** Vite + React + JavaScript + HTML + CSS
* El código actual es incompleto, desordenado y requiere **refactorización profunda**
### Objetivo principal
Transformar este repositorio en un **producto funcional, escalable y listo para producción** que incluya:
1. **CRM**
2. **Inventario**
3. **Caja registradora**
4. **Punto de venta (POS)**
5. **Propiedades contables básicas y coherentes**
---
## Instrucciones obligatorias
### 1. Análisis y refactorización
* Analiza toda la estructura actual del proyecto
* Corrige errores de arquitectura, lógica, dependencias y organización
* Refactoriza el código para:
  * Claridad
  * Escalabilidad
  * Mantenibilidad
  * Separación de responsabilidades
* Elimina código muerto o innecesario
* Normaliza naming conventions y estructura de carpetas
---
### 2. Frontend (Vite + React)
* Mantén **React + Vite** como base
* Diseña una **UI moderna, atractiva, intuitiva y visualmente creativa**
* Aplica principios:
  * UX centrada en usuario
  * Componentización limpia
  * Estado bien gestionado
* Propón o implementa:
  * Layouts reutilizables
  * Dashboard
  * Tablas, formularios, flujos de caja y ventas
* Cuida:
  * Performance
  * Accesibilidad
  * Responsividad
---
### 3. Backend y lógica de negocio
Diseña un backend robusto que contemple:
* **PostgreSQL**
  * Datos transaccionales
  * Ventas
  * Inventario
  * Clientes
  * Movimientos de caja
  * Asientos contables básicos
* **Prisma**
  * Modelos bien normalizados
  * Relaciones correctas
  * Migraciones limpias
* **Redis**
  * Cache
  * Sesiones
  * Posible cola de eventos
* Define:
  * Servicios
  * Controladores
  * Reglas de negocio
  * Validaciones
---
### 4. Contabilidad (nivel funcional)
El sistema debe contemplar:
* Entradas y salidas de caja
* Ventas
* Inventario con costos
* Relación básica con cuentas contables
* No requiero contabilidad fiscal avanzada, pero **sí coherencia financiera**
---
### 5. Dockerización
Todo debe correr en **Docker Desktop**, con:
* Contenedores separados:
  * Frontend
  * Backend
  * PostgreSQL
  * Redis
* Dockerfiles optimizados
* docker-compose funcional y claro
* Variables de entorno correctamente gestionadas
---
### 6. Kubernetes (opcional pero evaluado)
* Evalúa si **realmente aporta valor**
* Si lo recomiendas:
  * Explica por qué
  * Proporciona una estructura mínima viable
* Si NO lo recomiendas:
  * Justifica por qué Docker es suficiente en esta etapa
---
### 7. Seguridad y buenas prácticas
* Manejo correcto de:
  * Variables de entorno
  * Secrets
  * Roles básicos
* Código preparado para:
  * Escalamiento
  * Auditoría
  * Logging
* Sin hardcodes
* Sin malas prácticas comunes
---
### 8. Entregables esperados
Quiero que me entregues:
1. **Arquitectura final explicada**
2. **Estructura de carpetas recomendada**
3. **Código refactorizado o generado**
4. **Modelos Prisma**
5. **Dockerfiles y docker-compose**
6. **Guía paso a paso para levantar el proyecto**
7. **Recomendaciones futuras de mejora**
Todo debe estar **pensado como producto real**, no como ejemplo académico.
---
### Estilo de respuesta
* Sé claro, directo y técnico
* No ocultes problemas
* Si algo está mal, dilo
* Prioriza decisiones prácticas y mantenibles
* Justifica decisiones importantes
---

🚀 Análisis Integral y Plan de Refactorización - CRM Enterprise
📊 Análisis del Estado Actual
✅ Fortalezas Identificadas
Infraestructura:

✅ Sistema de licenciamiento con Prisma bien implementado
✅ Autenticación JWT + 2FA con Passport SAML
✅ Middleware de seguridad avanzado
✅ Sistema de rutas de entrega con optimización TSP
✅ Monitoreo y métricas (Prometheus)
✅ CI/CD con GitHub Actions + Cloud Build
✅ Documentación Swagger/OpenAPI
✅ Scripts de deployment y health checks

Backend:

✅ Express.js bien estructurado
✅ Sequelize + Prisma (dual ORM)
✅ Redis para cache
✅ Rate limiting
✅ Sistema de notificaciones
✅ Auditoría completa

❌ Problemas Críticos Detectados
1️⃣ Arquitectura Fragmentada
❌ Dual ORM sin justificación clara (Sequelize + Prisma)
❌ Modelos duplicados entre sistemas
❌ Lógica de negocio mezclada con controladores
❌ Frontend desconectado del backend
❌ No hay separación clara de responsabilidades
2️⃣ Frontend Inexistente/Incompleto
❌ Solo referencias a frontend/src pero sin implementación real
❌ public/ contiene HTML estático desactualizado
❌ No hay componentes React funcionales
❌ Dashboard.html es legacy HTML puro
❌ No hay sistema de estado (Redux/Zustand)
3️⃣ Base de Datos Caótica
❌ SQLite en desarrollo, PostgreSQL en producción
❌ Migraciones inconsistentes
❌ Modelos Sequelize desactualizados
❌ Schema Prisma no sincronizado con Sequelize
❌ No hay seeds consistentes
4️⃣ Contabilidad Inexistente
❌ No hay modelos contables
❌ No hay asientos contables
❌ No hay balance general
❌ No hay flujo de efectivo
❌ Caja registradora básica sin contabilidad
5️⃣ Docker/Kubernetes Mal Configurado
❌ Dockerfile no optimizado
❌ docker-compose.yml con servicios hardcodeados
❌ No hay volúmenes persistentes correctos
❌ Variables de entorno inseguras
❌ No hay Kubernetes (ni se necesita aún)

🎯 Plan de Refactorización (Fase a Fase)
FASE 1: Limpieza y Consolidación (Días 1-3)
1.1 Decisiones Arquitectónicas
yamlDecisión 1: ORM Único
  Elegido: Prisma
  Razón: 
    - Type-safety nativo
    - Migraciones declarativas
    - Mejor soporte para PostgreSQL
    - Cliente generado optimizado
  Acción: Migrar todo de Sequelize → Prisma
yamlDecisión 2: Frontend Real
  Elegido: Vite + React + TypeScript + Zustand
  Razón:
    - Vite > CRA (velocidad)
    - TypeScript (type-safety)
    - Zustand (estado simple sin Redux boilerplate)
  Acción: Crear frontend desde cero
yamlDecisión 3: Base de Datos
  Desarrollo: PostgreSQL en Docker (NO SQLite)
  Producción: PostgreSQL
  Razón: Paridad dev/prod
```

#### 1.2 Nueva Estructura de Carpetas
```
CRM/
├── apps/
│   ├── backend/                    # API Node.js
│   │   ├── src/
│   │   │   ├── modules/            # Módulos de negocio
│   │   │   │   ├── auth/
│   │   │   │   ├── crm/
│   │   │   │   ├── inventory/
│   │   │   │   ├── pos/
│   │   │   │   ├── accounting/
│   │   │   │   └── cash-register/
│   │   │   ├── shared/             # Compartido
│   │   │   │   ├── middleware/
│   │   │   │   ├── utils/
│   │   │   │   └── types/
│   │   │   └── main.ts             # Entry point
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   ├── migrations/
│   │   │   └── seeds/
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── frontend/                   # React App
│       ├── src/
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   ├── crm/
│       │   │   ├── inventory/
│       │   │   ├── pos/
│       │   │   ├── accounting/
│       │   │   └── cash-register/
│       │   ├── shared/
│       │   │   ├── components/
│       │   │   ├── hooks/
│       │   │   ├── stores/
│       │   │   ├── api/
│       │   │   └── types/
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── Dockerfile
│       └── package.json
│
├── packages/                       # Shared packages
│   └── types/                      # TypeScript types compartidos
│
├── infra/
│   ├── docker/
│   │   ├── docker-compose.dev.yml
│   │   ├── docker-compose.prod.yml
│   │   └── .env.example
│   └── k8s/                        # (Opcional, solo si escala)
│
├── docs/
└── README.md

FASE 2: Schema Prisma Completo (Días 4-5)
2.1 Modelos Contables Base
prisma// prisma/schema.prisma

// ============================================
// AUTENTICACIÓN Y USUARIOS
// ============================================
model User {
  id            String   @id @default(uuid())
  email         String   @unique
  username      String   @unique
  password      String
  role          UserRole @default(USER)
  organizationId String
  organization  Organization @relation(fields: [organizationId], references: [id])
  
  // Relaciones
  salesMade     Sale[]   @relation("SalesUser")
  createdLeads  Lead[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@index([organizationId])
  @@map("users")
}

enum UserRole {
  SUPER_ADMIN
  ADMIN
  MANAGER
  CASHIER
  ACCOUNTANT
  USER
}

// ============================================
// ORGANIZACIÓN Y MULTI-TENANCY
// ============================================
model Organization {
  id            String   @id @default(uuid())
  name          String
  slug          String   @unique
  taxId         String?  @unique // RFC/CUIT/NIT
  email         String
  phone         String?
  address       String?
  
  // Configuración contable
  accountingConfig Json?
  
  // Relaciones
  users         User[]
  customers     Customer[]
  products      Product[]
  sales         Sale[]
  accounts      Account[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@map("organizations")
}

// ============================================
// CRM - CLIENTES Y LEADS
// ============================================
model Customer {
  id              String   @id @default(uuid())
  organizationId  String
  organization    Organization @relation(fields: [organizationId], references: [id])
  
  type            CustomerType @default(INDIVIDUAL)
  name            String
  email           String?
  phone           String?
  taxId           String?
  address         String?
  
  // Financiero
  creditLimit     Decimal  @default(0) @db.Decimal(12,2)
  currentBalance  Decimal  @default(0) @db.Decimal(12,2)
  
  // Relaciones
  sales           Sale[]
  leads           Lead[]
  
  isActive        Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([organizationId])
  @@index([email])
  @@map("customers")
}

enum CustomerType {
  INDIVIDUAL
  BUSINESS
}

model Lead {
  id              String   @id @default(uuid())
  organizationId  String
  customerId      String?
  customer        Customer? @relation(fields: [customerId], references: [id])
  
  source          String
  status          LeadStatus @default(NEW)
  priority        Priority   @default(MEDIUM)
  
  contactName     String
  contactEmail    String?
  contactPhone    String?
  
  notes           String?
  estimatedValue  Decimal?   @db.Decimal(12,2)
  
  assignedToId    String?
  assignedTo      User?      @relation(fields: [assignedToId], references: [id])
  
  createdAt       DateTime   @default(now())
  updatedAt       DateTime   @updatedAt
  
  @@index([organizationId])
  @@index([status])
  @@map("leads")
}

enum LeadStatus {
  NEW
  CONTACTED
  QUALIFIED
  PROPOSAL
  WON
  LOST
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

// ============================================
// INVENTARIO
// ============================================
model Product {
  id              String   @id @default(uuid())
  organizationId  String
  organization    Organization @relation(fields: [organizationId], references: [id])
  
  sku             String   @unique
  barcode         String?  @unique
  name            String
  description     String?
  
  // Precios
  costPrice       Decimal  @db.Decimal(12,2)
  salePrice       Decimal  @db.Decimal(12,2)
  
  // Inventario
  currentStock    Int      @default(0)
  minStock        Int      @default(0)
  maxStock        Int?
  
  // Contabilidad
  inventoryAccountId String?
  inventoryAccount   Account? @relation("ProductInventoryAccount", fields: [inventoryAccountId], references: [id])
  cogsAccountId      String?
  cogsAccount        Account? @relation("ProductCOGSAccount", fields: [cogsAccountId], references: [id])
  revenueAccountId   String?
  revenueAccount     Account? @relation("ProductRevenueAccount", fields: [revenueAccountId], references: [id])
  
  // Relaciones
  saleItems       SaleItem[]
  stockMovements  StockMovement[]
  
  isActive        Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([organizationId])
  @@index([sku])
  @@map("products")
}

model StockMovement {
  id              String   @id @default(uuid())
  organizationId  String
  productId       String
  product         Product  @relation(fields: [productId], references: [id])
  
  type            StockMovementType
  quantity        Int
  previousStock   Int
  newStock        Int
  
  costPerUnit     Decimal? @db.Decimal(12,2)
  totalCost       Decimal? @db.Decimal(12,2)
  
  reference       String?  // ID de venta, compra, ajuste
  notes           String?
  
  createdAt       DateTime @default(now())
  
  @@index([productId])
  @@index([createdAt])
  @@map("stock_movements")
}

enum StockMovementType {
  PURCHASE
  SALE
  ADJUSTMENT_IN
  ADJUSTMENT_OUT
  TRANSFER_IN
  TRANSFER_OUT
  RETURN
}

// ============================================
// PUNTO DE VENTA (POS)
// ============================================
model Sale {
  id              String   @id @default(uuid())
  organizationId  String
  organization    Organization @relation(fields: [organizationId], references: [id])
  
  saleNumber      String   @unique
  
  customerId      String?
  customer        Customer? @relation(fields: [customerId], references: [id])
  
  cashRegisterId  String?
  cashRegister    CashRegister? @relation(fields: [cashRegisterId], references: [id])
  
  // Montos
  subtotal        Decimal  @db.Decimal(12,2)
  tax             Decimal  @db.Decimal(12,2)
  discount        Decimal  @default(0) @db.Decimal(12,2)
  total           Decimal  @db.Decimal(12,2)
  
  // Pago
  paymentMethod   PaymentMethod
  paymentStatus   PaymentStatus @default(PENDING)
  paidAmount      Decimal  @default(0) @db.Decimal(12,2)
  changeAmount    Decimal  @default(0) @db.Decimal(12,2)
  
  // Relaciones
  items           SaleItem[]
  accountingEntry AccountingEntry?
  
  soldById        String
  soldBy          User     @relation("SalesUser", fields: [soldById], references: [id])
  
  notes           String?
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([organizationId])
  @@index([customerId])
  @@index([createdAt])
  @@map("sales")
}

model SaleItem {
  id              String   @id @default(uuid())
  saleId          String
  sale            Sale     @relation(fields: [saleId], references: [id], onDelete: Cascade)
  
  productId       String
  product         Product  @relation(fields: [productId], references: [id])
  
  quantity        Int
  unitPrice       Decimal  @db.Decimal(12,2)
  unitCost        Decimal  @db.Decimal(12,2)
  discount        Decimal  @default(0) @db.Decimal(12,2)
  subtotal        Decimal  @db.Decimal(12,2)
  
  @@index([saleId])
  @@map("sale_items")
}

enum PaymentMethod {
  CASH
  CARD
  TRANSFER
  CHECK
  CREDIT
  MULTIPLE
}

enum PaymentStatus {
  PENDING
  PARTIAL
  PAID
  REFUNDED
  CANCELLED
}

// ============================================
// CAJA REGISTRADORA
// ============================================
model CashRegister {
  id              String   @id @default(uuid())
  organizationId  String
  name            String
  location        String?
  
  currentBalance  Decimal  @default(0) @db.Decimal(12,2)
  
  // Contabilidad
  cashAccountId   String?
  cashAccount     Account? @relation(fields: [cashAccountId], references: [id])
  
  // Relaciones
  openings        CashRegisterOpening[]
  sales           Sale[]
  movements       CashMovement[]
  
  isActive        Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@map("cash_registers")
}

model CashRegisterOpening {
  id              String   @id @default(uuid())
  cashRegisterId  String
  cashRegister    CashRegister @relation(fields: [cashRegisterId], references: [id])
  
  openedById      String
  openedBy        User     @relation("CashOpenings", fields: [openedById], references: [id])
  
  openingBalance  Decimal  @db.Decimal(12,2)
  closingBalance  Decimal? @db.Decimal(12,2)
  expectedBalance Decimal? @db.Decimal(12,2)
  difference      Decimal? @db.Decimal(12,2)
  
  openedAt        DateTime @default(now())
  closedAt        DateTime?
  closedById      String?
  closedBy        User?    @relation("CashClosings", fields: [closedById], references: [id])
  
  notes           String?
  
  @@index([cashRegisterId])
  @@index([openedAt])
  @@map("cash_register_openings")
}

model CashMovement {
  id              String   @id @default(uuid())
  cashRegisterId  String
  cashRegister    CashRegister @relation(fields: [cashRegisterId], references: [id])
  
  type            CashMovementType
  amount          Decimal  @db.Decimal(12,2)
  
  concept         String
  reference       String?
  notes           String?
  
  accountingEntryId String?
  accountingEntry   AccountingEntry? @relation(fields: [accountingEntryId], references: [id])
  
  createdAt       DateTime @default(now())
  
  @@index([cashRegisterId])
  @@index([createdAt])
  @@map("cash_movements")
}

enum CashMovementType {
  INCOME
  EXPENSE
  WITHDRAWAL
  DEPOSIT
  ADJUSTMENT
}

// ============================================
// CONTABILIDAD
// ============================================
model Account {
  id              String   @id @default(uuid())
  organizationId  String
  organization    Organization @relation(fields: [organizationId], references: [id])
  
  code            String
  name            String
  type            AccountType
  category        AccountCategory
  
  parentId        String?
  parent          Account? @relation("AccountHierarchy", fields: [parentId], references: [id])
  children        Account[] @relation("AccountHierarchy")
  
  currentBalance  Decimal  @default(0) @db.Decimal(12,2)
  
  // Relaciones
  debitEntries    JournalEntry[] @relation("DebitAccount")
  creditEntries   JournalEntry[] @relation("CreditAccount")
  productsInventory Product[] @relation("ProductInventoryAccount")
  productsCOGS      Product[] @relation("ProductCOGSAccount")
  productsRevenue   Product[] @relation("ProductRevenueAccount")
  cashRegisters   CashRegister[]
  
  isActive        Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@unique([organizationId, code])
  @@index([organizationId])
  @@index([type])
  @@map("accounts")
}

enum AccountType {
  ASSET
  LIABILITY
  EQUITY
  REVENUE
  EXPENSE
}

enum AccountCategory {
  CURRENT_ASSET
  NON_CURRENT_ASSET
  CURRENT_LIABILITY
  NON_CURRENT_LIABILITY
  EQUITY
  OPERATING_REVENUE
  OTHER_REVENUE
  OPERATING_EXPENSE
  OTHER_EXPENSE
  COST_OF_GOODS_SOLD
}

model AccountingEntry {
  id              String   @id @default(uuid())
  organizationId  String
  entryNumber     String   @unique
  
  date            DateTime
  description     String
  reference       String?  // ID de venta, compra, etc.
  
  // Relaciones
  journalEntries  JournalEntry[]
  sale            Sale?    @relation(fields: [saleId], references: [id])
  saleId          String?  @unique
  cashMovements   CashMovement[]
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([date])
  @@map("accounting_entries")
}

model JournalEntry {
  id              String   @id @default(uuid())
  entryId         String
  entry           AccountingEntry @relation(fields: [entryId], references: [id], onDelete: Cascade)
  
  debitAccountId  String?
  debitAccount    Account? @relation("DebitAccount", fields: [debitAccountId], references: [id])
  
  creditAccountId String?
  creditAccount   Account? @relation("CreditAccount", fields: [creditAccountId], references: [id])
  
  amount          Decimal  @db.Decimal(12,2)
  memo            String?
  
  @@index([entryId])
  @@map("journal_entries")
}

// Agregar relaciones faltantes en User
model User {
  // ... campos existentes ...
  cashOpenings    CashRegisterOpening[] @relation("CashOpenings")
  cashClosings    CashRegisterOpening[] @relation("CashClosings")
}

FASE 3: Backend Refactorizado (Días 6-8)
3.1 Estructura Modular
typescript// apps/backend/src/modules/pos/pos.service.ts
import { PrismaClient } from '@prisma/client';
import { AccountingService } from '../accounting/accounting.service';
import { InventoryService } from '../inventory/inventory.service';

export class POSService {
  constructor(
    private prisma: PrismaClient,
    private accounting: AccountingService,
    private inventory: InventoryService
  ) {}

  async createSale(data: CreateSaleDTO) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Crear venta
      const sale = await tx.sale.create({
        data: {
          organizationId: data.organizationId,
          saleNumber: await this.generateSaleNumber(tx),
          customerId: data.customerId,
          cashRegisterId: data.cashRegisterId,
          subtotal: data.subtotal,
          tax: data.tax,
          discount: data.discount,
          total: data.total,
          paymentMethod: data.paymentMethod,
          paymentStatus: 'PAID',
          paidAmount: data.paidAmount,
          changeAmount: data.changeAmount,
          soldById: data.userId,
          items: {
            create: data.items.map(item => ({
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              unitCost: item.unitCost,
              discount: item.discount || 0,
              subtotal: item.subtotal
            }))
          }
        },
        include: { items: true }
      });

      // 2. Actualizar inventario
      for (const item of data.items) {
        await this.inventory.reduceStock(tx, {
          productId: item.productId,
          quantity: item.quantity,
          reference: sale.id,
          type: 'SALE'
        });
      }

      // 3. Crear asiento contable
      await this.accounting.createSaleEntry(tx, sale);

      // 4. Actualizar caja
      if (data.cashRegisterId) {
        await this.updateCashRegister(tx, {
          cashRegisterId: data.cashRegisterId,
          amount: sale.total,
          type: 'INCOME'
        });
      }

      return sale;
    });
  }

  private async generateSaleNumber(tx: any): Promise<string> {
    const today = new Date();
    const prefix = `V${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}`;
    const count = await tx.sale.count({
      where: {
        saleNumber: { startsWith: prefix }
      }
    });
    return `${prefix}${String(count + 1).padStart(6, '0')}`;
  }
}
3.2 Servicio Contable
typescript// apps/backend/src/modules/accounting/accounting.service.ts
export class AccountingService {
  async createSaleEntry(tx: any, sale: Sale) {
    const entry = await tx.accountingEntry.create({
      data: {
        organizationId: sale.organizationId,
        entryNumber: await this.generateEntryNumber(tx),
        date: new Date(),
        description: `Venta ${sale.saleNumber}`,
        reference: sale.id,
        saleId: sale.id,
        journalEntries: {
          create: [
            // Débito: Caja o Cuentas por Cobrar
            {
              debitAccountId: await this.getCashOrARAccount(tx, sale),
              amount: sale.total,
              memo: `Venta ${sale.saleNumber}`
            },
            // Crédito: Ingresos por Ventas
            {
              creditAccountId: await this.getRevenueAccount(tx),
              amount: sale.subtotal,
              memo: `Ingresos venta ${sale.saleNumber}`
            },
            // Crédito: IVA por Pagar
            {
              creditAccountId: await this.getTaxPayableAccount(tx),
              amount: sale.tax,
              memo: `IVA venta ${sale.saleNumber}`
            }
          ]
        }
      }
    });

    // Asiento de Costo de Ventas
    const totalCost = sale.items.reduce((sum, item) => 
      sum + (item.unitCost * item.quantity), 0
    );

    await tx.accountingEntry.create({
      data: {
        organizationId: sale.organizationId,
        entryNumber: await this.generateEntryNumber(tx),
        date: new Date(),
        description: `Costo de venta ${sale.saleNumber}`,
        reference: sale.id,
        journalEntries: {
          create: [
            // Débito: Costo de Ventas
            {
              debitAccountId: await this.getCOGSAccount(tx),
              amount: totalCost,
              memo: `CMV venta ${sale.saleNumber}`
            },
            // Crédito: Inventario
            {
              creditAccountId: await this.getInventoryAccount(tx),
              amount: totalCost,
              memo: `Salida inventario ${sale.saleNumber}`
            }
          ]
        }
      }
    });

    // Actualizar saldos de cuentas
    await this.updateAccountBalances(tx, entry);

    return entry;
  }
}

FASE 4: Frontend Moderno (Días 9-12)
4.1 Setup Vite + React + TypeScript
json// apps/frontend/package.json
{
  "name": "crm-frontend",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.22.0",
    "zustand": "^4.5.0",
    "@tanstack/react-query": "^5.22.0",
    "axios": "^1.6.7",
    "@radix-ui/react-dialog": "^1.0.5",
    "@radix-ui/react-dropdown-menu": "^2.0.6",
    "@radix-ui/react-select": "^2.0.0",
    "@radix-ui/react-tabs": "^1.0.4",
    "tailwindcss": "^3.4.1",
    "lucide-react": "^0.344.0",
    "recharts": "^2.12.0",
    "date-fns": "^3.3.1",
    "react-hook-form": "^7.50.1",
    "zod": "^3.22.4"
  },
  "devDependencies": {
    "@types/react": "^18.2.56",
    "@types/react-dom": "^18.2.19",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.2.2",
    "vite": "^5.1.4",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35"
  }
}
4.2 Sistema de Estado (Zustand)
typescript// apps/frontend/src/shared/stores/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      login: async (credentials) => {
        const response = await api.post('/auth/login', credentials);
        set({
          user: response.data.user,
          token: response.data.token,
          isAuthenticated: true
        });
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      }
    }),
    { name: 'auth-storage' }
  )
);
4.3 Componente POS (Ejemplo)
tsx// apps/frontend/src/modules/pos/components/POSScreen.tsx
import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ShoppingCart, Search, DollarSign } from 'lucide-react';

export function POSScreen() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const { data: products } = useQuery({
    queryKey: ['products', searchQuery],
    queryFn: () => api.get(`/products?search=${searchQuery}`)
  });

  const createSaleMutation = useMutation({
    mutationFn: (data: CreateSaleDTO) => api.post('/sales', data),
    onSuccess: () => {
      setCart([]);
      toast.success('Venta registrada exitosamente');
    }
  });

  const total = cart.reduce((sum, item) => sum + item.total, 0);
  const tax = total * 0.16;
  const grandTotal = total + tax;

  return (
    <div className="grid grid-cols-3 gap-6 h-screen p-6 bg-gray-50">
      {/* Columna Productos */}
      <div className="col-span-2 bg-white rounded-xl shadow-sm p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos (nombre, SKUContinuar24 ene, código de barras)..."
className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
autoFocus
/>
</div>
</div>
    <div className="grid grid-cols-4 gap-4 overflow-y-auto max-h-[calc(100vh-250px)]">
      {products?.data.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={(product) => {
            const existing = cart.find(i => i.productId === product.id);
            if (existing) {
              setCart(cart.map(i => 
                i.productId === product.id 
                  ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.unitPrice }
                  : i
              ));
            } else {
              setCart([...cart, {
                productId: product.id,
                name: product.name,
                quantity: 1,
                unitPrice: product.salePrice,
                unitCost: product.costPrice,
                total: product.salePrice
              }]);
            }
          }}
        />
      ))}
    </div>
  </div>

  {/* Columna Carrito */}
  <div className="bg-white rounded-xl shadow-sm p-6 flex flex-col">
    <div className="flex items-center gap-2 mb-6">
      <ShoppingCart className="text-blue-600" />
      <h2 className="text-xl font-bold">Carrito</h2>
      <span className="ml-auto text-gray-500">
        {cart.length} items
      </span>
    </div>

    <div className="flex-1 overflow-y-auto mb-6 space-y-2">
      {cart.map((item, index) => (
        <CartItemRow
          key={index}
          item={item}
          onUpdateQuantity={(qty) => {
            setCart(cart.map((i, idx) => 
              idx === index 
                ? { ...i, quantity: qty, total: qty * i.unitPrice }
                : i
            ));
          }}
          onRemove={() => setCart(cart.filter((_, idx) => idx !== index))}
        />
      ))}
    </div>

    <div className="border-t pt-4 space-y-3">
      <div className="flex justify-between text-gray-600">
        <span>Subtotal</span>
        <span>${total.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-gray-600">
        <span>IVA (16%)</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between text-2xl font-bold text-gray-900">
        <span>Total</span>
        <span>${grandTotal.toFixed(2)}</span>
      </div>

      <button
        onClick={() => createSaleMutation.mutate({
          items: cart,
          subtotal: total,
          tax: tax,
          total: grandTotal,
          paymentMethod: 'CASH'
        })}
        disabled={cart.length === 0 || createSaleMutation.isPending}
        className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <DollarSign />
        {createSaleMutation.isPending ? 'Procesando...' : 'Cobrar'}
      </button>
    </div>
  </div>
</div>
);
}

---

### **FASE 5: Dockerización Completa (Días 13-14)**

#### 5.1 Docker Compose Optimizado
```yaml
# infra/docker/docker-compose.dev.yml
version: '3.9'

services:
  postgres:
    image: postgres:16-alpine
    container_name: crm-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${DB_NAME:-crm_db}
      POSTGRES_USER: ${DB_USER:-postgres}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-postgres123}
      PGDATA: /var/lib/postgresql/data/pgdata
    ports:
      - "${DB_PORT:-5432}:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - crm-network

  redis:
    image: redis:7-alpine
    container_name: crm-redis
    restart: unless-stopped
    command: redis-server --appendonly yes --requirepass ${REDIS_PASSWORD:-redis123}
    ports:
      - "${REDIS_PORT:-6379}:6379"
    volumes:
      - redis_data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "--raw", "incr", "ping"]
      interval: 10s
      timeout: 3s
      retries: 5
    networks:
      - crm-network

  backend:
    build:
      context: ../../apps/backend
      dockerfile: Dockerfile
      target: development
    container_name: crm-backend
    restart: unless-stopped
    environment:
      NODE_ENV: development
      PORT: 3000
      DATABASE_URL: postgresql://${DB_USER:-postgres}:${DB_PASSWORD:-postgres123}@postgres:5432/${DB_NAME:-crm_db}?schema=public
      REDIS_HOST: redis
      REDIS_PORT: 6379
      REDIS_PASSWORD: ${REDIS_PASSWORD:-redis123}
      JWT_SECRET: ${JWT_SECRET}
      CORS_ORIGINS: http://localhost:5173,http://frontend:5173
    ports:
      - "${BACKEND_PORT:-3000}:3000"
    volumes:
      - ../../apps/backend/src:/app/src:delegated
      - ../../apps/backend/prisma:/app/prisma:delegated
      - backend_node_modules:/app/node_modules
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    networks:
      - crm-network
    command: npm run dev

  frontend:
    build:
      context: ../../apps/frontend
      dockerfile: Dockerfile
      target: development
    container_name: crm-frontend
    restart: unless-stopped
    environment:
      VITE_API_URL: http://localhost:3000
    ports:
      - "${FRONTEND_PORT:-5173}:5173"
    volumes:
      - ../../apps/frontend/src:/app/src:delegated
      - ../../apps/frontend/public:/app/public:delegated
      - frontend_node_modules:/app/node_modules
    depends_on:
      - backend
    networks:
      - crm-network
    command: npm run dev -- --host 0.0.0.0

volumes:
  postgres_data:
    driver: local
  redis_data:
    driver: local
  backend_node_modules:
    driver: local
  frontend_node_modules:
    driver: local

networks:
  crm-network:
    driver: bridge
```

#### 5.2 Backend Dockerfile Multi-Stage
```dockerfile
# apps/backend/Dockerfile
FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache openssl libc6-compat

# Dependencies
FROM base AS deps
COPY package*.json ./
RUN npm ci --only=production && \
    npm cache clean --force

# Development dependencies
FROM base AS deps-dev
COPY package*.json ./
RUN npm ci && \
    npm cache clean --force

# Build stage
FROM base AS builder
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate && \
    npm run build

# Development stage
FROM base AS development
ENV NODE_ENV=development
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
EXPOSE 3000
CMD ["npm", "run", "dev"]

# Production stage
FROM base AS production
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./
RUN npx prisma generate
EXPOSE 3000
USER node
CMD ["node", "dist/main.js"]
```

---

## 🎯 Decisión sobre Kubernetes

### ❌ **NO RECOMENDADO** en esta etapa

**Razones:**

1. **Complejidad innecesaria**: Para 1-10 usuarios concurrentes, Docker Compose es suficiente
2. **Overhead de gestión**: K8s requiere equipo DevOps dedicado
3. **Costos**: Infraestructura más cara (cluster mínimo)
4. **Time-to-market**: Docker Compose → Producción en días vs K8s → semanas

### ✅ **Cuándo considerar K8s:**
```yaml
Indicadores para migrar a Kubernetes:
  - 100+ usuarios concurrentes
  - Necesidad de auto-scaling horizontal
  - Múltiples microservicios (5+)
  - Multi-región/multi-cloud
  - Team DevOps establecido
  - Budget para infraestructura compleja
```

### 📊 Alternativa Recomendada:
```yaml
Stack Actual (Docker Compose):
  - Producción: Google Cloud Run / AWS ECS Fargate
  - Ventajas:
    - Serverless container platform
    - Auto-scaling automático
    - Pay-per-use
    - Zero Kubernetes complexity
    - Deploy con docker-compose.yml
```

---

## 📋 Guía de Implementación

### Paso 1: Limpieza
```bash
# Backup del proyecto actual
cd D:\Github\CRM
git checkout -b backup-original
git add -A
git commit -m "Backup antes de refactorización"

# Crear rama nueva
git checkout -b refactor-v2

# Eliminar carpetas legacy
rm -rf public/
rm -rf models/
rm -rf routes/
rm -rf controllers/
rm -rf middleware/
```

### Paso 2: Setup Nueva Estructura
```bash
# Crear estructura
mkdir -p apps/backend/src/modules/{auth,crm,inventory,pos,accounting,cash-register}
mkdir -p apps/backend/src/shared/{middleware,utils,types}
mkdir -p apps/backend/prisma/{migrations,seeds}
mkdir -p apps/frontend/src/modules/{auth,crm,inventory,pos,accounting,cash-register}
mkdir -p apps/frontend/src/shared/{components,hooks,stores,api,types}
mkdir -p infra/docker
mkdir -p packages/types

# Copiar Prisma schema
cp schema.prisma apps/backend/prisma/schema.prisma
```

### Paso 3: Inicializar Backend
```bash
cd apps/backend
npm init -y
npm install express @prisma/client bcrypt jsonwebtoken
npm install -D typescript @types/node @types/express ts-node-dev prisma
npx tsc --init
npx prisma generate
```

### Paso 4: Inicializar Frontend
```bash
cd ../frontend
npm create vite@latest . -- --template react-ts
npm install zustand @tanstack/react-query axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Paso 5: Docker Setup
```bash
cd ../../infra/docker
# Copiar docker-compose.dev.yml (del ejemplo arriba)
# Copiar .env.example

# Iniciar servicios
docker-compose -f docker-compose.dev.yml up -d postgres redis

# Esperar a que estén healthy
docker-compose -f docker-compose.dev.yml ps
```

### Paso 6: Migraciones Prisma
```bash
cd ../../apps/backend
npx prisma migrate dev --name init
npx prisma db seed
```

### Paso 7: Iniciar Desarrollo
```bash
# Terminal 1 - Backend
cd apps/backend
npm run dev

# Terminal 2 - Frontend
cd apps/frontend
npm run dev

# Terminal 3 - Docker logs
docker-compose -f infra/docker/docker-compose.dev.yml logs -f
```

---

## 🔒 Variables de Entorno
```env
# infra/docker/.env.example

# PostgreSQL
DB_NAME=crm_db
DB_USER=postgres
DB_PASSWORD=postgres123_CHANGE_IN_PROD
DB_PORT=5432

# Redis
REDIS_PASSWORD=redis123_CHANGE_IN_PROD
REDIS_PORT=6379

# Backend
BACKEND_PORT=3000
JWT_SECRET=super-secret-jwt-key-change-in-production
JWT_EXPIRATION=24h
NODE_ENV=development

# Frontend
FRONTEND_PORT=5173
VITE_API_URL=http://localhost:3000

# Organización
DEFAULT_ORG_NAME=Mi Empresa SRL
DEFAULT_ORG_TAX_ID=20-12345678-9
DEFAULT_ADMIN_EMAIL=admin@miempresa.com
DEFAULT_ADMIN_PASSWORD=Admin123!@#_CHANGE_THIS
```

---

## 🚀 Roadmap de Mejoras Futuras

### Q1 2025
- ✅ Refactorización completa (FASE 1-5)
- ✅ Sistema contable funcional
- ✅ POS completo
- ✅ Inventario con costos

### Q2 2025
- [ ] Facturación electrónica (CFDI México / AFIP Argentina)
- [ ] Multi-sucursal
- [ ] Reportes contables avanzados (Balance, Estado de Resultados)
- [ ] App móvil (React Native)

### Q3 2025
- [ ] Integración con bancos (conciliación automática)
- [ ] Nómina básica
- [ ] CRM avanzado (pipeline visual, automatizaciones)
- [ ] Analytics con BI embebido

### Q4 2025
- [ ] Marketplace de plugins
- [ ] API pública para integraciones
- [ ] WhatsApp Business integration
- [ ] Migrar a Kubernetes (si escala lo justifica)

---

## 📊 Métricas de Éxito
```yaml
Técnicas:
  - Coverage de tests: >80%
  - Tiempo de build: <3min
  - Tiempo de startup: <10s
  - API response time: <200ms p95

Negocio:
  - Tiempo de onboarding: <30min
  - Ventas registradas por día: >100
  - Usuarios activos diarios: >10
  - Errores críticos: 0 por semana
```

---

## 🎯 Conclusión

Este plan transforma el CRM de **proyecto académico caótico** a **producto SaaS profesional** en **14 días de trabajo enfocado**.

**Próximos pasos inmediatos:**
1. ✅ Aprobar arquitectura propuesta
2. ✅ Crear branch `refactor-v2`
3. ✅ Implementar Prisma schema completo
4. ✅ Setup Docker Compose
5. ✅ Comenzar con módulo POS (core del negocio)

**¿Necesitas que genere el código completo de algún módulo específico primero?** (Recomiendo empezar con **POS + Inventario + Contabilidad básica**).Si, de acuerdo hazlo24 ene🚀 Implementación Completa - Módulos Core
Voy a generar el código completo para POS + Inventario + Contabilidad. Comenzamos desde cero con la estructura correcta.

📁 PASO 1: Estructura de Carpetas
Primero, ejecuta esto en tu terminal:
bashcd D:\Github\CRM

# Backup
git checkout -b backup-original
git add -A
git commit -m "Backup antes de refactorización completa"

# Nueva rama
git checkout -b refactor-v2-clean

# Limpiar estructura antigua (CUIDADO: asegúrate de tener el backup)
rm -rf models/ routes/ controllers/ middleware/ public/

# Crear nueva estructura
mkdir -p apps/backend/src/modules/{auth,pos,inventory,accounting,cash-register}
mkdir -p apps/backend/src/shared/{middleware,utils,types,config}
mkdir -p apps/backend/prisma/{migrations,seeds}
mkdir -p apps/frontend/src/modules/{auth,pos,inventory,accounting,dashboard}
mkdir -p apps/frontend/src/shared/{components,hooks,stores,api,types,lib}
mkdir -p infra/docker
mkdir -p packages/types/src

📦 PASO 2: Backend - Configuración Inicial
apps/backend/package.json
json{
  "name": "crm-backend",
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/main.ts",
    "build": "tsc",
    "start": "node dist/main.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:seed": "tsx prisma/seeds/seed.ts",
    "prisma:studio": "prisma studio"
  },
  "dependencies": {
    "@prisma/client": "^5.22.0",
    "express": "^5.0.1",
    "bcrypt": "^5.1.1",
    "jsonwebtoken": "^9.0.2",
    "zod": "^3.23.8",
    "cors": "^2.8.5",
    "helmet": "^8.0.0",
    "express-rate-limit": "^7.4.1",
    "ioredis": "^5.4.1",
    "winston": "^3.17.0",
    "dotenv": "^16.4.7"
  },
  "devDependencies": {
    "@types/node": "^22.10.5",
    "@types/express": "^5.0.0",
    "@types/bcrypt": "^5.0.2",
    "@types/jsonwebtoken": "^9.0.7",
    "@types/cors": "^2.8.17",
    "typescript": "^5.7.2",
    "tsx": "^4.19.2",
    "prisma": "^5.22.0"
  }
}
apps/backend/tsconfig.json
json{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "lib": ["ES2022"],
    "moduleResolution": "bundler",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

🗄️ PASO 3: Prisma Schema Completo
apps/backend/prisma/schema.prisma
prismagenerator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// AUTENTICACIÓN Y MULTI-TENANCY
// ============================================

model Organization {
  id        String   @id @default(uuid())
  name      String
  slug      String   @unique
  taxId     String?  @unique // RFC/CUIT/RUT/NIT
  email     String
  phone     String?
  address   String?
  
  // Configuración
  settings  Json?    @db.JsonB
  
  // Relaciones
  users     User[]
  customers Customer[]
  products  Product[]
  sales     Sale[]
  accounts  Account[]
  cashRegisters CashRegister[]
  
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  @@map("organizations")
}

model User {
  id             String   @id @default(uuid())
  email          String   @unique
  username       String   @unique
  password       String
  firstName      String?
  lastName       String?
  phone          String?
  
  role           UserRole @default(USER)
  
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  // Relaciones
  salesMade      Sale[]           @relation("SalesSeller")
  cashOpenings   CashRegisterOpening[] @relation("CashOpenedBy")
  cashClosings   CashRegisterOpening[] @relation("CashClosedBy")
  leadsCreated   Lead[]
  
  lastLoginAt    DateTime?
  isActive       Boolean  @default(true)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@index([organizationId])
  @@index([email])
  @@map("users")
}

enum UserRole {
  SUPER_ADMIN
  ADMIN
  MANAGER
  CASHIER
  ACCOUNTANT
  SALES
  USER
}

// ============================================
// CRM - CLIENTES Y LEADS
// ============================================

model Customer {
  id             String   @id @default(uuid())
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  type           CustomerType @default(INDIVIDUAL)
  
  // Datos personales/empresa
  firstName      String?
  lastName       String?
  companyName    String?
  taxId          String?
  email          String?
  phone          String?
  mobile         String?
  address        String?
  city           String?
  state          String?
  zipCode        String?
  country        String?  @default("MX")
  
  // Financiero
  creditLimit    Decimal  @default(0) @db.Decimal(12,2)
  currentBalance Decimal  @default(0) @db.Decimal(12,2)
  
  // Relaciones
  sales          Sale[]
  leads          Lead[]
  
  notes          String?  @db.Text
  isActive       Boolean  @default(true)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@index([organizationId])
  @@index([email])
  @@index([taxId])
  @@map("customers")
}

enum CustomerType {
  INDIVIDUAL
  BUSINESS
}

model Lead {
  id             String   @id @default(uuid())
  organizationId String
  
  customerId     String?
  customer       Customer? @relation(fields: [customerId], references: [id], onDelete: SetNull)
  
  source         String
  status         LeadStatus @default(NEW)
  priority       Priority   @default(MEDIUM)
  
  contactName    String
  contactEmail   String?
  contactPhone   String?
  companyName    String?
  
  estimatedValue Decimal?   @db.Decimal(12,2)
  notes          String?    @db.Text
  
  assignedToId   String?
  assignedTo     User?      @relation(fields: [assignedToId], references: [id], onDelete: SetNull)
  
  convertedAt    DateTime?
  
  createdAt      DateTime   @default(now())
  updatedAt      DateTime   @updatedAt
  
  @@index([organizationId])
  @@index([status])
  @@index([assignedToId])
  @@map("leads")
}

enum LeadStatus {
  NEW
  CONTACTED
  QUALIFIED
  PROPOSAL
  NEGOTIATION
  WON
  LOST
}

enum Priority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

// ============================================
// INVENTARIO Y PRODUCTOS
// ============================================

model Product {
  id             String   @id @default(uuid())
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  sku            String
  barcode        String?
  name           String
  description    String?  @db.Text
  category       String?
  brand          String?
  
  // Precios y costos
  costPrice      Decimal  @db.Decimal(12,2)
  salePrice      Decimal  @db.Decimal(12,2)
  wholeSalePrice Decimal? @db.Decimal(12,2)
  
  // Control de inventario
  currentStock   Int      @default(0)
  minStock       Int      @default(0)
  maxStock       Int?
  unit           String   @default("PZA") // PZA, KG, LT, M, etc.
  
  // Contabilidad
  inventoryAccountId String?
  inventoryAccount   Account? @relation("ProductInventory", fields: [inventoryAccountId], references: [id], onDelete: SetNull)
  cogsAccountId      String?
  cogsAccount        Account? @relation("ProductCOGS", fields: [cogsAccountId], references: [id], onDelete: SetNull)
  revenueAccountId   String?
  revenueAccount     Account? @relation("ProductRevenue", fields: [revenueAccountId], references: [id], onDelete: SetNull)
  
  // Impuestos
  taxRate        Decimal  @default(16) @db.Decimal(5,2) // % IVA
  
  // Relaciones
  saleItems      SaleItem[]
  stockMovements StockMovement[]
  
  imageUrl       String?
  isActive       Boolean  @default(true)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@unique([organizationId, sku])
  @@index([organizationId])
  @@index([sku])
  @@index([barcode])
  @@map("products")
}

model StockMovement {
  id             String   @id @default(uuid())
  organizationId String
  
  productId      String
  product        Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  
  type           StockMovementType
  quantity       Int
  previousStock  Int
  newStock       Int
  
  costPerUnit    Decimal? @db.Decimal(12,2)
  totalCost      Decimal? @db.Decimal(12,2)
  
  reference      String?  // ID de venta, compra, ajuste
  referenceType  String?  // SALE, PURCHASE, ADJUSTMENT
  notes          String?  @db.Text
  
  createdById    String?
  createdAt      DateTime @default(now())
  
  @@index([productId])
  @@index([type])
  @@index([createdAt])
  @@map("stock_movements")
}

enum StockMovementType {
  PURCHASE
  SALE
  ADJUSTMENT_IN
  ADJUSTMENT_OUT
  TRANSFER_IN
  TRANSFER_OUT
  RETURN
  DAMAGED
}

// ============================================
// PUNTO DE VENTA (POS)
// ============================================

model Sale {
  id             String   @id @default(uuid())
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  saleNumber     String
  invoiceNumber  String?  // Folio fiscal CFDI
  
  customerId     String?
  customer       Customer? @relation(fields: [customerId], references: [id], onDelete: SetNull)
  
  cashRegisterId String?
  cashRegister   CashRegister? @relation(fields: [cashRegisterId], references: [id], onDelete: SetNull)
  
  // Montos
  subtotal       Decimal  @db.Decimal(12,2)
  tax            Decimal  @db.Decimal(12,2)
  discount       Decimal  @default(0) @db.Decimal(12,2)
  total          Decimal  @db.Decimal(12,2)
  
  // Pago
  paymentMethod  PaymentMethod
  paymentStatus  PaymentStatus @default(PENDING)
  paidAmount     Decimal  @default(0) @db.Decimal(12,2)
  changeAmount   Decimal  @default(0) @db.Decimal(12,2)
  
  // Vendedor
  sellerId       String
  seller         User     @relation("SalesSeller", fields: [sellerId], references: [id])
  
  // Relaciones
  items          SaleItem[]
  accountingEntry AccountingEntry?
  
  notes          String?  @db.Text
  
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@unique([organizationId, saleNumber])
  @@index([organizationId])
  @@index([customerId])
  @@index([sellerId])
  @@index([createdAt])
  @@index([paymentStatus])
  @@map("sales")
}

model SaleItem {
  id             String   @id @default(uuid())
  
  saleId         String
  sale           Sale     @relation(fields: [saleId], references: [id], onDelete: Cascade)
  
  productId      String
  product        Product  @relation(fields: [productId], references: [id])
  
  quantity       Int
  unitPrice      Decimal  @db.Decimal(12,2)
  unitCost       Decimal  @db.Decimal(12,2)
  discount       Decimal  @default(0) @db.Decimal(12,2)
  taxRate        Decimal  @db.Decimal(5,2)
  taxAmount      Decimal  @db.Decimal(12,2)
  subtotal       Decimal  @db.Decimal(12,2)
  total          Decimal  @db.Decimal(12,2)
  
  @@index([saleId])
  @@index([productId])
  @@map("sale_items")
}

enum PaymentMethod {
  CASH
  CARD
  TRANSFER
  CHECK
  CREDIT
  MULTIPLE
}

enum PaymentStatus {
  PENDING
  PARTIAL
  PAID
  REFUNDED
  CANCELLED
}

// ============================================
// CAJA REGISTRADORA
// ============================================

model CashRegister {
  id             String   @id @default(uuid())
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  name           String
  code           String
  location       String?
  
  currentBalance Decimal  @default(0) @db.Decimal(12,2)
  
  // Contabilidad
  cashAccountId  String?
  cashAccount    Account? @relation(fields: [cashAccountId], references: [id], onDelete: SetNull)
  
  // Relaciones
  openings       CashRegisterOpening[]
  sales          Sale[]
  movements      CashMovement[]
  
  isActive       Boolean  @default(true)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@unique([organizationId, code])
  @@index([organizationId])
  @@map("cash_registers")
}

model CashRegisterOpening {
  id              String   @id @default(uuid())
  
  cashRegisterId  String
  cashRegister    CashRegister @relation(fields: [cashRegisterId], references: [id], onDelete: Cascade)
  
  openedById      String
  openedBy        User     @relation("CashOpenedBy", fields: [openedById], references: [id])
  
  openingBalance  Decimal  @db.Decimal(12,2)
  closingBalance  Decimal? @db.Decimal(12,2)
  expectedBalance Decimal? @db.Decimal(12,2)
  difference      Decimal? @db.Decimal(12,2)
  
  totalSales      Decimal? @db.Decimal(12,2)
  totalCash       Decimal? @db.Decimal(12,2)
  totalCard       Decimal? @db.Decimal(12,2)
  
  openedAt        DateTime @default(now())
  closedAt        DateTime?
  
  closedById      String?
  closedBy        User?    @relation("CashClosedBy", fields: [closedById], references: [id])
  
  notes           String?  @db.Text
  
  @@index([cashRegisterId])
  @@index([openedAt])
  @@map("cash_register_openings")
}

model CashMovement {
  id              String   @id @default(uuid())
  
  cashRegisterId  String
  cashRegister    CashRegister @relation(fields: [cashRegisterId], references: [id], onDelete: Cascade)
  
  type            CashMovementType
  amount          Decimal  @db.Decimal(12,2)
  
  concept         String
  reference       String?
  notes           String?  @db.Text
  
  accountingEntryId String?
  accountingEntry   AccountingEntry? @relation(fields: [accountingEntryId], references: [id], onDelete: SetNull)
  
  createdAt       DateTime @default(now())
  
  @@index([cashRegisterId])
  @@index([type])
  @@index([createdAt])
  @@map("cash_movements")
}

enum CashMovementType {
  INCOME
  EXPENSE
  WITHDRAWAL
  DEPOSIT
  ADJUSTMENT
}

// ============================================
// CONTABILIDAD
// ============================================

model Account {
  id             String   @id @default(uuid())
  organizationId String
  organization   Organization @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  
  code           String
  name           String
  type           AccountType
  category       AccountCategory
  
  parentId       String?
  parent         Account? @relation("AccountHierarchy", fields: [parentId], references: [id], onDelete: SetNull)
  children       Account[] @relation("AccountHierarchy")
  
  currentBalance Decimal  @default(0) @db.Decimal(12,2)
  
  // Relaciones
  debitEntries   JournalEntry[] @relation("DebitAccount")
  creditEntries  JournalEntry[] @relation("CreditAccount")
  
  productsInventory Product[] @relation("ProductInventory")
  productsCOGS      Product[] @relation("ProductCOGS")
  productsRevenue   Product[] @relation("ProductRevenue")
  
  cashRegisters  CashRegister[]
  
  description    String?  @db.Text
  isActive       Boolean  @default(true)
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@unique([organizationId, code])
  @@index([organizationId])
  @@index([type])
  @@index([category])
  @@map("accounts")
}

enum AccountType {
  ASSET
  LIABILITY
  EQUITY
  REVENUE
  EXPENSE
}

enum AccountCategory {
  CURRENT_ASSET
  NON_CURRENT_ASSET
  CURRENT_LIABILITY
  NON_CURRENT_LIABILITY
  EQUITY
  OPERATING_REVENUE
  OTHER_REVENUE
  OPERATING_EXPENSE
  OTHER_EXPENSE
  COST_OF_GOODS_SOLD
}

model AccountingEntry {
  id             String   @id @default(uuid())
  organizationId String
  
  entryNumber    String
  date           DateTime
  description    String
  reference      String?  // ID de venta, compra, etc.
  referenceType  String?  // SALE, PURCHASE, PAYMENT, etc.
  
  // Relaciones
  journalEntries JournalEntry[]
  
  saleId         String?  @unique
  sale           Sale?    @relation(fields: [saleId], references: [id], onDelete: SetNull)
  
  cashMovements  CashMovement[]
  
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  
  @@unique([organizationId, entryNumber])
  @@index([organizationId])
  @@index([date])
  @@index([referenceType])
  @@map("accounting_entries")
}

model JournalEntry {
  id              String   @id @default(uuid())
  
  entryId         String
  entry           AccountingEntry @relation(fields: [entryId], references: [id], onDelete: Cascade)
  
  debitAccountId  String?
  debitAccount    Account? @relation("DebitAccount", fields: [debitAccountId], references: [id], onDelete: SetNull)
  
  creditAccountId String?
  creditAccount   Account? @relation("CreditAccount", fields: [creditAccountId], references: [id], onDelete: SetNull)
  
  amount          Decimal  @db.Decimal(12,2)
  memo            String?  @db.Text
  
  @@index([entryId])
  @@index([debitAccountId])
  @@index([creditAccountId])
  @@map("journal_entries")
}

🌱 PASO 4: Seeds de Base de Datos
apps/backend/prisma/seeds/seed.ts
typescriptimport { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Organización
  const org = await prisma.organization.upsert({
    where: { slug: 'demo-empresa' },
    update: {},
    create: {
      name: 'Demo Empresa SRL',
      slug: 'demo-empresa',
      taxId: '20-12345678-9',
      email: 'admin@demo.com',
      phone: '+52 55 1234 5678',
      address: 'Av. Principal 123, CDMX',
    },
  });
  console.log('✅ Organización creada:', org.name);

  // 2. Usuario Admin
  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      username: 'admin',
      password: hashedPassword,
      firstName: 'Administrador',
      lastName: 'Sistema',
      role: 'ADMIN',
      organizationId: org.id,
    },
  });
  console.log('✅ Usuario admin creado:', admin.email);

  // 3. Plan Contable (Catálogo de Cuentas Básico)
  const accounts = [
    // ACTIVOS
    { code: '1000', name: 'ACTIVO', type: 'ASSET', category: 'CURRENT_ASSET', parent: null },
    { code: '1100', name: 'Activo Circulante', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1000' },
    { code: '1101', name: 'Caja', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '1102', name: 'Bancos', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '1103', name: 'Cuentas por Cobrar', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    { code: '1104', name: 'Inventario', type: 'ASSET', category: 'CURRENT_ASSET', parent: '1100' },
    
    // PASIVOS
    { code: '2000', name: 'PASIVO', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: null },
    { code: '2100', name: 'Pasivo Circulante', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: '2000' },
    { code: '2101', name: 'Proveedores', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: '2100' },
    { code: '2102', name: 'IVA por Pagar', type: 'LIABILITY', category: 'CURRENT_LIABILITY', parent: '2100' },
    
    // CAPITAL
    { code: '3000', name: 'CAPITAL', type: 'EQUITY', category: 'EQUITY', parent: null },
    { code: '3101', name: 'Capital Social', type: 'EQUITY', category: 'EQUITY', parent: '3000' },
    
    // INGRESOS
    { code: '4000', name: 'INGRESOS', type: 'REVENUE', category: 'OPERATING_REVENUE', parent: null },
    { code: '4101', name: 'Ventas', type: 'REVENUE', category: 'OPERATING_REVENUE', parent: '4000' },
    
    // COSTOS
    { code: '5000', name: 'COSTO DE VENTAS', type: 'EXPENSE', category: 'COST_OF_GOODS_SOLD', parent: null },
    { code: '5101', name: 'Costo de Mercancía Vendida', type: 'EXPENSE', category: 'COST_OF_GOODS_SOLD', parent: '5000' },
    
    // GASTOS
    { code: '6000', name: 'GASTOS', type: 'EXPENSE', category: 'OPERATING_EXPENSE', parent: null },
    { code: '6101', name: 'Gastos Administrativos', type: 'EXPENSE', category: 'OPERATING_EXPENSE', parent: '6000' },
  ];

  const createdAccounts: Record<string, any> = {};
  
  for (const acc of accounts) {
    const parentId = acc.parent ? createdAccounts[acc.parent]?.id : null;
    const account = await prisma.account.upsert({
      where: {
        organizationId_code: {
          organizationId: org.id,
          code: acc.code,
        },
      },
      update: {},
      create: {
        organizationId: org.id,
        code: acc.code,
        name: acc.name,
        type: acc.type as any,
        category: acc.category as any,
        parentId,
      },
    });
    createdAccounts[acc.code] = account;
  }
  console.log('✅ Plan contable creado:', Object.keys(createdAccounts).length, 'cuentas');

  // 4. Caja Registradora
  const cashRegister = await prisma.cashRegister.upsert({
    where: {
      organizationId_code: {
        organizationId: org.id,
        code: 'CAJA-01',
      },
    },
    update: {},
    create: {
      organizationId: org.id,
      name: 'Caja Principal',
      code: 'CAJA-01',
      location: 'Sucursal Centro',
      cashAccountId: createdAccounts['1101'].id,
    },
  });
  console.log('✅ Caja registradora creada:', cashRegister.name);

  // 5. Productos de ejemplo
  const products = [
    {
      sku: 'PROD-001',
      barcode: '7501234567890',
      name: 'Laptop Dell Inspiron 15',
      description: 'Laptop 15.6", Intel Core i5, 8GB RAM, 256GB SSD',
      category: 'Electrónica',
      brand: 'Dell',
      costPrice: 8500.00,
      salePrice: 12999.00,
      currentStock: 15,
      minStock: 5,
      unit: 'PZA',
      taxRate: 16,
    },
    {
      sku: 'PROD-002',
      barcode: '7501234567891',
      name: 'Mouse Logitech M185',
      description: 'Mouse inalámbrico',
      category: 'Accesorios',
      brand: 'Logitech',
      costPrice: 150.00,
      salePrice: 299.00,
      currentStock: 50,
      minStock: 10,
      unit: 'PZA',
      taxRate: 16,
    },
    {
      sku: 'PROD-003',
      barcode: '7501234567892',
      name: 'Teclado Mecánico RGB',
      description: 'Teclado mecánico con iluminación RGB',
      category: 'Accesorios',
      brand: 'Redragon',
      costPrice: 550.00,
      salePrice: 899.00,
      currentStock: 30,
      minStock: 10,
      unit: 'PZA',
      taxRate: 16,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: {
        organizationId_sku: {
          organizationId: org.id,
          sku: p.sku,
        },
      },
      update: {},
      create: {
        organizationId: org.id,
        ...p,
        inventoryAccountId: createdAccounts['1104'].id,
        cogsAccountId: createdAccounts['5101'].id,
        revenueAccountId: createdAccounts['4101'].id,
      },
    });
  }
  console.log('✅ Productos creados:', products.length);

  // 6. Cliente de ejemplo
  const customer = await prisma.customer.create({
    data: {
      organizationId: org.id,
      type: 'BUSINESS',
      companyName: 'Empresa Cliente SA',
      taxId: '30-87654321-2',
      email: 'contacto@cliente.com',
      phone: '+52 55 9876 5432',
      address: 'Calle Secundaria 456',
      city: 'CDMX',
      state: 'Ciudad de México',
      zipCode: '01000',
      creditLimit: 50000,
    },
  });
  console.log('✅ Cliente creado:', customer.companyName);

  console.log('\n🎉 Seeding completaContinuar19:16!');
console.log('\n📝 Credenciales:');
console.log('   Email: admin@demo.com');
console.log('   Password: Admin123!');
}
main()
.catch((e) => {
console.error('❌ Error en seeding:', e);
process.exit(1);
})
.finally(async () => {
await prisma.$disconnect();
});

---

## ⚙️ PASO 5: Configuración Backend

### `apps/backend/.env.example`
```env
# Database
DATABASE_URL="postgresql://postgres:postgres123@localhost:5432/crm_db?schema=public"

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis123

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=super-secret-jwt-key-change-in-production-12345
JWT_EXPIRES_IN=24h

# CORS
CORS_ORIGINS=http://localhost:5173,http://localhost:3000

# Organization
DEFAULT_ORG_NAME=Mi Empresa
DEFAULT_ADMIN_EMAIL=admin@empresa.com
DEFAULT_ADMIN_PASSWORD=Admin123!
```

---

Continúo con el código del backend en el siguiente mensaje para no exceder el límite...Continua20:07🔧 PASO 6: Backend - Configuración y Utilidades
apps/backend/src/shared/config/env.ts
typescriptimport dotenv from 'dotenv';

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  
  DATABASE_URL: process.env.DATABASE_URL!,
  
  REDIS_HOST: process.env.REDIS_HOST || 'localhost',
  REDIS_PORT: parseInt(process.env.REDIS_PORT || '6379', 10),
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,
  
  JWT_SECRET: process.env.JWT_SECRET!,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '24h',
  
  CORS_ORIGINS: (process.env.CORS_ORIGINS || 'http://localhost:5173').split(','),
  
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
} as const;

// Validaciones
if (!env.DATABASE_URL) throw new Error('DATABASE_URL is required');
if (!env.JWT_SECRET) throw new Error('JWT_SECRET is required');
apps/backend/src/shared/config/database.ts
typescriptimport { PrismaClient } from '@prisma/client';
import { env } from './env.js';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: env.isDevelopment ? ['query', 'error', 'warn'] : ['error'],
  });

if (env.isDevelopment) globalForPrisma.prisma = prisma;

export async function connectDatabase() {
  try {
    await prisma.$connect();
    console.log('✅ Database connected');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

export async function disconnectDatabase() {
  await prisma.$disconnect();
  console.log('✅ Database disconnected');
}
apps/backend/src/shared/config/redis.ts
typescriptimport Redis from 'ioredis';
import { env } from './env.js';

export const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  password: env.REDIS_PASSWORD,
  retryStrategy: (times) => {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
});

redis.on('connect', () => console.log('✅ Redis connected'));
redis.on('error', (err) => console.error('❌ Redis error:', err));

export async function disconnectRedis() {
  await redis.quit();
  console.log('✅ Redis disconnected');
}
apps/backend/src/shared/utils/logger.ts
typescriptimport winston from 'winston';
import { env } from '../config/env.js';

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.splat(),
  winston.format.json()
);

export const logger = winston.createLogger({
  level: env.isDevelopment ? 'debug' : 'info',
  format: logFormat,
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ level, message, timestamp, ...meta }) => {
          return `${timestamp} [${level}]: ${message} ${
            Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''
          }`;
        })
      ),
    }),
  ],
});
apps/backend/src/shared/utils/errors.ts
typescriptexport class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export class BadRequestError extends AppError {
  constructor(message: string) {
    super(400, message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'No autorizado') {
    super(401, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Acceso prohibido') {
    super(403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Recurso no encontrado') {
    super(404, message);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, message);
  }
}

export class ValidationError extends AppError {
  constructor(
    message: string,
    public errors: Record<string, string[]> = {}
  ) {
    super(422, message);
  }
}
apps/backend/src/shared/utils/response.ts
typescriptimport { Response } from 'express';

export const successResponse = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode = 500,
  errors?: any
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

export const paginatedResponse = <T>(
  res: Response,
  data: T[],
  total: number,
  page: number,
  limit: number
) => {
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  });
};

🔐 PASO 7: Middleware de Autenticación
apps/backend/src/shared/middleware/auth.middleware.ts
typescriptimport { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';
import { UserRole } from '@prisma/client';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    organizationId: string;
    role: UserRole;
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      throw new UnauthorizedError('Token no proporcionado');
    }

    const decoded = jwt.verify(token, env.JWT_SECRET) as any;

    req.user = {
      id: decoded.id,
      email: decoded.email,
      organizationId: decoded.organizationId,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      next(new UnauthorizedError('Token inválido'));
    } else {
      next(error);
    }
  }
};

export const authorize = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError());
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ForbiddenError('No tienes permisos para acceder a este recurso')
      );
    }

    next();
  };
};
apps/backend/src/shared/middleware/validation.middleware.ts
typescriptimport { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { ValidationError } from '../utils/errors.js';

export const validate = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string[]> = {};
        
        error.errors.forEach((err) => {
          const path = err.path.join('.');
          if (!errors[path]) {
            errors[path] = [];
          }
          errors[path].push(err.message);
        });

        next(new ValidationError('Errores de validación', errors));
      } else {
        next(error);
      }
    }
  };
};
apps/backend/src/shared/middleware/error.middleware.ts
typescriptimport { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err instanceof Error && 'errors' in err && { errors: (err as any).errors }),
    });
  }

  // Error no esperado
  return res.status(500).json({
    success: false,
    message: env.isDevelopment ? err.message : 'Error interno del servidor',
    ...(env.isDevelopment && { stack: err.stack }),
  });
};

📦 PASO 8: Módulo de Autenticación
apps/backend/src/modules/auth/auth.types.ts
typescriptimport { z } from 'zod';

export const LoginSchema = z.object({
  body: z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  }),
});

export const RegisterSchema = z.object({
  body: z.object({
    email: z.string().email('Email inválido'),
    username: z.string().min(3, 'El username debe tener al menos 3 caracteres'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    organizationId: z.string().uuid('ID de organización inválido'),
  }),
});

export type LoginInput = z.infer<typeof LoginSchema>['body'];
export type RegisterInput = z.infer<typeof RegisterSchema>['body'];
apps/backend/src/modules/auth/auth.service.ts
typescriptimport bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../shared/config/database.js';
import { env } from '../../shared/config/env.js';
import { UnauthorizedError, ConflictError } from '../../shared/utils/errors.js';
import { LoginInput, RegisterInput } from './auth.types.js';

export class AuthService {
  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: {
        organization: true,
      },
    });

    if (!user) {
      throw new UnauthorizedError('Credenciales inválidas');
    }

    if (!user.isActive) {
      throw new UnauthorizedError('Usuario inactivo');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedError('Credenciales inválidas');
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        organizationId: user.organizationId,
        role: user.role,
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    // Actualizar último login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        organization: {
          id: user.organization.id,
          name: user.organization.name,
          slug: user.organization.slug,
        },
      },
    };
  }

  async register(data: RegisterInput) {
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: data.email },
          { username: data.username },
        ],
      },
    });

    if (existingUser) {
      throw new ConflictError('El email o username ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        ...data,
        password: hashedPassword,
      },
      include: {
        organization: true,
      },
    });

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        organizationId: user.organizationId,
        role: user.role,
      },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        organization: {
          id: user.organization.id,
          name: user.organization.name,
          slug: user.organization.slug,
        },
      },
    };
  }

  async getCurrentUser(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        organization: true,
      },
    });

    if (!user) {
      throw new UnauthorizedError('Usuario no encontrado');
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      organization: {
        id: user.organization.id,
        name: user.organization.name,
        slug: user.organization.slug,
      },
    };
  }
}
apps/backend/src/modules/auth/auth.controller.ts
typescriptimport { Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { AuthRequest } from '../../shared/middleware/auth.middleware.js';
import { successResponse } from '../../shared/utils/response.js';

export class AuthController {
  private authService = new AuthService();

  login = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.authService.login(req.body);
      successResponse(res, result, 'Login exitoso');
    } catch (error) {
      next(error);
    }
  };

  register = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.authService.register(req.body);
      successResponse(res, result, 'Usuario registrado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  };

  getCurrentUser = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const user = await this.authService.getCurrentUser(req.user!.id);
      successResponse(res, user);
    } catch (error) {
      next(error);
    }
  };
}
apps/backend/src/modules/auth/auth.routes.ts
typescriptimport { Router } from 'express';
import { AuthController } from './auth.controller.js';
import { validate } from '../../shared/middleware/validation.middleware.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { LoginSchema, RegisterSchema } from './auth.types.js';

const router = Router();
const authController = new AuthController();

router.post('/login', validate(LoginSchema), authController.login);
router.post('/register', validate(RegisterSchema), authController.register);
router.get('/me', authenticate, authController.getCurrentUser);

export default router;

🛒 PASO 9: Módulo de Inventario
apps/backend/src/modules/inventory/inventory.types.ts
typescriptimport { z } from 'zod';

export const CreateProductSchema = z.object({
  body: z.object({
    sku: z.string().min(1, 'SKU es requerido'),
    barcode: z.string().optional(),
    name: z.string().min(1, 'Nombre es requerido'),
    description: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    costPrice: z.number().positive('Precio de costo debe ser positivo'),
    salePrice: z.number().positive('Precio de venta debe ser positivo'),
    wholeSalePrice: z.number().optional(),
    currentStock: z.number().int().min(0, 'Stock no puede ser negativo').default(0),
    minStock: z.number().int().min(0).default(0),
    maxStock: z.number().int().optional(),
    unit: z.string().default('PZA'),
    taxRate: z.number().min(0).max(100).default(16),
    imageUrl: z.string().url().optional(),
  }),
});

export const UpdateProductSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    sku: z.string().min(1).optional(),
    barcode: z.string().optional(),
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    costPrice: z.number().positive().optional(),
    salePrice: z.number().positive().optional(),
    wholeSalePrice: z.number().optional(),
    currentStock: z.number().int().min(0).optional(),
    minStock: z.number().int().min(0).optional(),
    maxStock: z.number().int().optional(),
    unit: z.string().optional(),
    taxRate: z.number().min(0).max(100).optional(),
    imageUrl: z.string().url().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const AdjustStockSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    quantity: z.number().int(),
    type: z.enum(['ADJUSTMENT_IN', 'ADJUSTMENT_OUT']),
    notes: z.string().optional(),
  }),
});

export type CreateProductInput = z.infer<typeof CreateProductSchema>['body'];
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>['body'];
export type AdjustStockInput = z.infer<typeof AdjustStockSchema>['body'];
apps/backend/src/modules/inventory/inventory.service.ts
typescriptimport { prisma } from '../../shared/config/database.js';
import { NotFoundError, ConflictError, BadRequestError } from '../../shared/utils/errors.js';
import { CreateProductInput, UpdateProductInput, AdjustStockInput } from './inventory.types.js';
import { Prisma } from '@prisma/client';

export class InventoryService {
  async createProduct(organizationId: string, data: CreateProductInput) {
    // Verificar si ya existe producto con mismo SKU
    const existing = await prisma.product.findUnique({
      where: {
        organizationId_sku: {
          organizationId,
          sku: data.sku,
        },
      },
    });

    if (existing) {
      throw new ConflictError('Ya existe un producto con este SKU');
    }

    // Obtener cuentas contables por defecto
    const [inventoryAccount, cogsAccount, revenueAccount] = await Promise.all([
      prisma.account.findFirst({
        where: { organizationId, code: '1104' }, // Inventario
      }),
      prisma.account.findFirst({
        where: { organizationId, code: '5101' }, // CMV
      }),
      prisma.account.findFirst({
        where: { organizationId, code: '4101' }, // Ventas
      }),
    ]);

    const product = await prisma.product.create({
      data: {
        organizationId,
        ...data,
        inventoryAccountId: inventoryAccount?.id,
        cogsAccountId: cogsAccount?.id,
        revenueAccountId: revenueAccount?.id,
      },
    });

    // Crear movimiento de inventario inicial si hay stock
    if (data.currentStock && data.currentStock > 0) {
      await prisma.stockMovement.create({
        data: {
          organizationId,
          productId: product.id,
          type: 'ADJUSTMENT_IN',
          quantity: data.currentStock,
          previousStock: 0,
          newStock: data.currentStock,
          costPerUnit: data.costPrice,
          totalCost: data.costPrice * data.currentStock,
          notes: 'Stock inicial',
        },
      });
    }

    return product;
  }

  async getProducts(
    organizationId: string,
    filters: {
      search?: string;
      category?: string;
      page?: number;
      limit?: number;
    }
  ) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      organizationId,
      isActive: true,
    };

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { sku: { contains: filters.search, mode: 'insensitive' } },
        { barcode: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters.category) {
      where.category = filters.category;
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
      }),
      prisma.product.count({ where }),
    ]);

    return {
      data: products,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getProduct(id: string, organizationId: string) {
    const product = await prisma.product.findFirst({
      where: { id, organizationId },
      include: {
        inventoryAccount: true,
        cogsAccount: true,
        revenueAccount: true,
      },
    });

    if (!product) {
      throw new NotFoundError('Producto no encontrado');
    }

    return product;
  }

  async updateProduct(id: string, organizationId: string, data: UpdateProductInput) {
    const product = await this.getProduct(id, organizationId);

    // Si se cambia el SKU, verificar que no exista
    if (data.sku && data.sku !== product.sku) {
      const existing = await prisma.product.findUnique({
        where: {
          organizationId_sku: {
            organizationId,
            sku: data.sku,
          },
        },
      });

      if (existing) {
        throw new ConflictError('Ya existe un producto con este SKU');
      }
    }

    return await prisma.product.update({
      where: { id },
      data,
    });
  }

  async deleteProduct(id: string, organizationId: string) {
    const product = await this.getProduct(id, organizationId);

    if (product.currentStock > 0) {
      throw new BadRequestError('No se puede eliminar un producto con stock');
    }

    return await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async adjustStock(
    id: string,
    organizationId: string,
    data: AdjustStockInput
  ) {
    const product = await this.getProduct(id, organizationId);

    const newStock =
      data.type === 'ADJUSTMENT_IN'
        ? product.currentStock + data.quantity
        : product.currentStock - data.quantity;

    if (newStock < 0) {
      throw new BadRequestError('Stock no puede ser negativo');
    }

    return await prisma.$transaction(async (tx) => {
      // Actualizar stock del producto
      const updatedProduct = await tx.product.update({
        where: { id },
        data: { currentStock: newStock },
      });

      // Crear movimiento
      await tx.stockMovement.create({
        data: {
          organizationId,
          productId: id,
          type: data.type,
          quantity: data.quantity,
          previousStock: product.currentStock,
          newStock,
          notes: data.notes,
        },
      });

      return updatedProduct;
    });
  }

  async getStockMovements(productId: string, organizationId: string) {
    const product = await this.getProduct(productId, organizationId);

    return await prisma.stockMovement.findMany({
      where: { productId: product.id },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getLowStockProducts(organizationId: string) {
    return await prisma.product.findMany({
      where: {
        organizationId,
        isActive: true,
        currentStock: {
          lte: prisma.product.fields.minStock,
        },
      },
      orderBy: { currentStock: 'asc' },
    });
  }
}
Continúo en el siguiente mensaje con el controlador y rutas de inventario...Si20:11apps/backend/src/modules/inventory/inventory.controller.ts
typescriptimport { Response, NextFunction } from 'express';
import { InventoryService } from './inventory.service.js';
import { AuthRequest } from '../../shared/middleware/auth.middleware.js';
import { successResponse, paginatedResponse } from '../../shared/utils/response.js';

export class InventoryController {
  private inventoryService = new InventoryService();

  createProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.createProduct(
        req.user!.organizationId,
        req.body
      );
      successResponse(res, product, 'Producto creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  };

  getProducts = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { search, category, page, limit } = req.query;
      
      const result = await this.inventoryService.getProducts(
        req.user!.organizationId,
        {
          search: search as string,
          category: category as string,
          page: page ? parseInt(page as string) : undefined,
          limit: limit ? parseInt(limit as string) : undefined,
        }
      );

      paginatedResponse(
        res,
        result.data,
        result.pagination.total,
        result.pagination.page,
        result.pagination.limit
      );
    } catch (error) {
      next(error);
    }
  };

  getProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.getProduct(
        req.params.id,
        req.user!.organizationId
      );
      successResponse(res, product);
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.updateProduct(
        req.params.id,
        req.user!.organizationId,
        req.body
      );
      successResponse(res, product, 'Producto actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await this.inventoryService.deleteProduct(
        req.params.id,
        req.user!.organizationId
      );
      successResponse(res, null, 'Producto eliminado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  adjustStock = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.adjustStock(
        req.params.id,
        req.user!.organizationId,
        req.body
      );
      successResponse(res, product, 'Stock ajustado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  getStockMovements = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const movements = await this.inventoryService.getStockMovements(
        req.params.id,
        req.user!.organizationId
      );
      successResponse(res, movements);
    } catch (error) {
      next(error);
    }
  };

  getLowStockProducts = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const products = await this.inventoryService.getLowStockProducts(
        req.user!.organizationId
      );
      successResponse(res, products);
    } catch (error) {
      next(error);
    }
  };
}
apps/backend/src/modules/inventory/inventory.routes.ts
typescriptimport { Router } from 'express';
import { InventoryController } from './inventory.controller.js';
import { validate } from '../../shared/middleware/validation.middleware.js';
import { authenticate, authorize } from '../../shared/middleware/auth.middleware.js';
import { 
  CreateProductSchema, 
  UpdateProductSchema, 
  AdjustStockSchema 
} from './inventory.types.js';

const router = Router();
const inventoryController = new InventoryController();

// Todas las rutas requieren autenticación
router.use(authenticate);

// Productos
router.post(
  '/products',
  authorize('ADMIN', 'MANAGER'),
  validate(CreateProductSchema),
  inventoryController.createProduct
);

router.get('/products', inventoryController.getProducts);
router.get('/products/low-stock', inventoryController.getLowStockProducts);
router.get('/products/:id', inventoryController.getProduct);

router.put(
  '/products/:id',
  authorize('ADMIN', 'MANAGER'),
  validate(UpdateProductSchema),
  inventoryController.updateProduct
);

router.delete(
  '/products/:id',
  authorize('ADMIN'),
  inventoryController.deleteProduct
);

// Movimientos de stock
router.post(
  '/products/:id/adjust-stock',
  authorize('ADMIN', 'MANAGER'),
  validate(AdjustStockSchema),
  inventoryController.adjustStock
);

router.get('/products/:id/movements', inventoryController.getStockMovements);

export default router;

💰 PASO 10: Módulo POS (Punto de Venta)
apps/backend/src/modules/pos/pos.types.ts
typescriptimport { z } from 'zod';

const SaleItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
  discount: z.number().min(0).default(0),
});

export const CreateSaleSchema = z.object({
  body: z.object({
    customerId: z.string().uuid().optional(),
    cashRegisterId: z.string().uuid().optional(),
    paymentMethod: z.enum(['CASH', 'CARD', 'TRANSFER', 'CHECK', 'CREDIT', 'MULTIPLE']),
    items: z.array(SaleItemSchema).min(1, 'Debe incluir al menos un producto'),
    notes: z.string().optional(),
    discount: z.number().min(0).default(0),
  }),
});

export const RefundSaleSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    reason: z.string().min(1, 'Razón de devolución es requerida'),
  }),
});

export type CreateSaleInput = z.infer<typeof CreateSaleSchema>['body'];
export type RefundSaleInput = z.infer<typeof RefundSaleSchema>['body'];
apps/backend/src/modules/pos/pos.service.ts
typescriptimport { prisma } from '../../shared/config/database.js';
import { NotFoundError, BadRequestError } from '../../shared/utils/errors.js';
import { CreateSaleInput } from './pos.types.js';
import { AccountingService } from '../accounting/accounting.service.js';
import { Prisma } from '@prisma/client';

export class POSService {
  private accountingService = new AccountingService();

  async createSale(
    organizationId: string,
    sellerId: string,
    data: CreateSaleInput
  ) {
    // Verificar productos y stock
    const productIds = data.items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
        organizationId,
        isActive: true,
      },
    });

    if (products.length !== productIds.length) {
      throw new NotFoundError('Uno o más productos no encontrados');
    }

    // Verificar stock disponible
    for (const item of data.items) {
      const product = products.find((p) => p.id === item.productId);
      if (!product) continue;

      if (product.currentStock < item.quantity) {
        throw new BadRequestError(
          `Stock insuficiente para ${product.name}. Disponible: ${product.currentStock}`
        );
      }
    }

    // Calcular totales
    let subtotal = 0;
    let totalTax = 0;

    const itemsWithCalc = data.items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      const itemSubtotal = item.quantity * item.unitPrice - item.discount;
      const itemTax = itemSubtotal * (product.taxRate / 100);

      subtotal += itemSubtotal;
      totalTax += itemTax;

      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        unitCost: product.costPrice,
        discount: item.discount,
        taxRate: product.taxRate,
        taxAmount: itemTax,
        subtotal: itemSubtotal,
        total: itemSubtotal + itemTax,
      };
    });

    const finalSubtotal = subtotal - data.discount;
    const total = finalSubtotal + totalTax;

    // Crear venta en transacción
    return await prisma.$transaction(async (tx) => {
      // Generar número de venta
      const saleNumber = await this.generateSaleNumber(tx, organizationId);

      // Crear venta
      const sale = await tx.sale.create({
        data: {
          organizationId,
          saleNumber,
          customerId: data.customerId,
          cashRegisterId: data.cashRegisterId,
          subtotal: finalSubtotal,
          tax: totalTax,
          discount: data.discount,
          total,
          paymentMethod: data.paymentMethod,
          paymentStatus: 'PAID',
          paidAmount: total,
          changeAmount: 0,
          sellerId,
          notes: data.notes,
          items: {
            create: itemsWithCalc,
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
          customer: true,
          seller: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      // Reducir stock
      for (const item of data.items) {
        const product = products.find((p) => p.id === item.productId)!;

        await tx.product.update({
          where: { id: item.productId },
          data: {
            currentStock: {
              decrement: item.quantity,
            },
          },
        });

        // Crear movimiento de stock
        await tx.stockMovement.create({
          data: {
            organizationId,
            productId: item.productId,
            type: 'SALE',
            quantity: -item.quantity,
            previousStock: product.currentStock,
            newStock: product.currentStock - item.quantity,
            costPerUnit: product.costPrice,
            totalCost: product.costPrice * item.quantity,
            reference: sale.id,
            referenceType: 'SALE',
          },
        });
      }

      // Crear asiento contable
      await this.accountingService.createSaleEntry(tx, sale, organizationId);

      // Actualizar caja registradora si aplica
      if (data.cashRegisterId) {
        await tx.cashRegister.update({
          where: { id: data.cashRegisterId },
          data: {
            currentBalance: {
              increment: total,
            },
          },
        });
      }

      return sale;
    });
  }

  async getSales(
    organizationId: string,
    filters: {
      startDate?: Date;
      endDate?: Date;
      customerId?: string;
      sellerId?: string;
      paymentStatus?: string;
      page?: number;
      limit?: number;
    }
  ) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;

    const where: Prisma.SaleWhereInput = {
      organizationId,
    };

    if (filters.startDate) {
      where.createdAt = { gte: filters.startDate };
    }

    if (filters.endDate) {
      where.createdAt = {
        ...where.createdAt,
        lte: filters.endDate,
      };
    }

    if (filters.customerId) {
      where.customerId = filters.customerId;
    }

    if (filters.sellerId) {
      where.sellerId = filters.sellerId;
    }

    if (filters.paymentStatus) {
      where.paymentStatus = filters.paymentStatus as any;
    }

    const [sales, total] = await Promise.all([
      prisma.sale.findMany({
        where,
        skip,
        take: limit,
        include: {
          customer: true,
          seller: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
            },
          },
          items: {
            include: {
              product: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.sale.count({ where }),
    ]);

    return {
      data: sales,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getSale(id: string, organizationId: string) {
    const sale = await prisma.sale.findFirst({
      where: { id, organizationId },
      include: {
        customer: true,
        seller: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
        cashRegister: true,
      },
    });

    if (!sale) {
      throw new NotFoundError('Venta no encontrada');
    }

    return sale;
  }

  async refundSale(id: string, organizationId: string, reason: string) {
    const sale = await this.getSale(id, organizationId);

    if (sale.paymentStatus === 'REFUNDED') {
      throw new BadRequestError('Esta venta ya fue devuelta');
    }

    if (sale.paymentStatus === 'CANCELLED') {
      throw new BadRequestError('Esta venta está cancelada');
    }

    return await prisma.$transaction(async (tx) => {
      // Actualizar estado de venta
      const refundedSale = await tx.sale.update({
        where: { id },
        data: {
          paymentStatus: 'REFUNDED',
          notes: sale.notes
            ? `${sale.notes}\n\nDEVOLUCIÓN: ${reason}`
            : `DEVOLUCIÓN: ${reason}`,
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      // Restaurar stock
      for (const item of sale.items) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            currentStock: {
              increment: item.quantity,
            },
          },
        });

        // Crear movimiento de stock
        const product = await tx.product.findUnique({
          where: { id: item.productId },
        });

        await tx.stockMovement.create({
          data: {
            organizationId,
            productId: item.productId,
            type: 'RETURN',
            quantity: item.quantity,
            previousStock: product!.currentStock - item.quantity,
            newStock: product!.currentStock,
            costPerUnit: item.unitCost,
            totalCost: item.unitCost * item.quantity,
            reference: sale.id,
            referenceType: 'REFUND',
            notes: `Devolución de venta ${sale.saleNumber}`,
          },
        });
      }

      // Actualizar caja registradora si aplica
      if (sale.cashRegisterId) {
        await tx.cashRegister.update({
          where: { id: sale.cashRegisterId },
          data: {
            currentBalance: {
              decrement: sale.total,
            },
          },
        });
      }

      // Crear asiento contable de reversión
      await this.accountingService.createRefundEntry(
        tx,
        refundedSale,
        organizationId
      );

      return refundedSale;
    });
  }

  async getSalesStats(
    organizationId: string,
    startDate: Date,
    endDate: Date
  ) {
    const sales = await prisma.sale.findMany({
      where: {
        organizationId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
        paymentStatus: { not: 'CANCELLED' },
      },
    });

    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + Number(sale.total), 0);
    const totalCost = await this.calculateTotalCost(sales.map((s) => s.id));
    const grossProfit = totalRevenue - totalCost;

    const paymentMethodStats = sales.reduce((acc, sale) => {
      if (!acc[sale.paymentMethod]) {
        acc[sale.paymentMethod] = { count: 0, total: 0 };
      }
      acc[sale.paymentMethod].count++;
      acc[sale.paymentMethod].total += Number(sale.total);
      return acc;
    }, {} as Record<string, { count: number; total: number }>);

    return {
      totalSales,
      totalRevenue,
      totalCost,
      grossProfit,
      profitMargin: totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0,
      averageTicket: totalSales > 0 ? totalRevenue / totalSales : 0,
      paymentMethodStats,
    };
  }

  private async calculateTotalCost(saleIds: string[]): Promise<number> {
    const items = await prisma.saleItem.findMany({
      where: { saleId: { in: saleIds } },
    });

    return items.reduce(
      (sum, item) => sum + Number(item.unitCost) * item.quantity,
      0
    );
  }

  private async generateSaleNumber(
    tx: any,
    organizationId: string
  ): Promise<string> {
    const today = new Date();
    const prefix = `V${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}`;

    const lastSale = await tx.sale.findFirst({
      where: {
        organizationId,
        saleNumber: { startsWith: prefix },
      },
      orderBy: { saleNumber: 'desc' },
    });

    const sequence = lastSale
      ? parseInt(lastSale.saleNumber.slice(-6)) + 1
      : 1;

    return `${prefix}${String(sequence).padStart(6, '0')}`;
  }
}
Continúo con el controlador y rutas de POS en el siguiente mensaje...apps/backend/src/modules/pos/pos.controller.ts
import 