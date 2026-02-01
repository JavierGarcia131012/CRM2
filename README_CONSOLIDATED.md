# 🏢 CRM Enterprise System v2.0.0

> **Enterprise-Grade Customer Relationship Management System**  
> Built with React, Node.js, TypeScript, and PostgreSQL

![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Version](https://img.shields.io/badge/Version-2.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📚 Documentation Overview

- **[QUICK_START.md](QUICK_START.md)** - Setup en 5 minutos
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Diseño del sistema
- **[DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)** - Guía técnica
- **[MODULES.md](MODULES.md)** - Módulos y funcionalidades
- **[API_REFERENCE.md](API_REFERENCE.md)** - Referencia de APIs
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Resolución de problemas
- **[CHANGELOG.md](CHANGELOG.md)** - Cambios y versiones

---

## 🎯 Quick Start

### Prerequisites
- Node.js 20.x
- Docker & Docker Compose
- Git

### 5-Minute Setup

```bash
# 1. Clone and navigate
git clone <repository>
cd CRM

# 2. Start all services
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# 3. Access application
# Frontend: http://127.0.0.1:5173
# Backend API: http://localhost:3000/api

# 4. Login with demo credentials
# Email: admin@demo-empresa.com
# Password: Admin123!
```

---

## 📋 Core Features

### 1. **Inventory Management** 📦
- Complete product catalog
- SKU and barcode tracking
- Stock level monitoring with alerts
- Cost and sale price management
- Category organization
- Low stock warnings

### 2. **Sales Pipeline** 🎯
- Lead tracking and management
- Status-based workflow (NEW → CONTACTED → QUALIFIED → PROPOSAL → WON/LOST)
- Priority levels (Low, Medium, High, Urgent)
- Estimated value tracking
- Source attribution

### 3. **Customer Database** 👥
- Dual customer types (Individual & Business)
- Contact information and history
- Credit limit management
- Balance tracking
- Search and filtering

### 4. **Cash Register** 💰
- Multiple register support
- Movement tracking (Income/Expense)
- Date and concept logging
- Balance calculations
- Transaction history

### 5. **Accounting** 📊
- Chart of Accounts (100+ accounts)
- Income Statement generation
- Balance Sheet reporting
- Period-based reporting
- Account hierarchy

### 6. **Point of Sale (POS)** 🛒
- Fast transaction processing
- Product search and selection
- Payment methods (Cash, Card, Check)
- Receipt generation
- Sales tracking

### 7. **Authentication & Security** 🔐
- Secure JWT-based authentication
- Role-based access control (Admin, Cashier)
- Automatic token refresh
- 24-hour session tokens

---

## 🏗️ Technology Stack

### Backend
- **Node.js** 20 + Express.js
- **TypeScript** for type safety
- **Prisma ORM** for database
- **PostgreSQL** 16 database
- **Redis** 7 caching
- **JWT** authentication

### Frontend
- **React** 18 with TypeScript
- **Vite** 5 for build optimization
- **Tailwind CSS** for styling
- **Zustand** for state management
- **Axios** for API communication
- **React Router** for navigation

### Infrastructure
- **Docker & Docker Compose** for containerization
- **PostgreSQL** 16 for data persistence
- **Redis** 7 for caching
- **Nginx** for reverse proxy (production)

---

## 📂 Project Structure

```
CRM/
├── apps/
│   ├── backend/              # Node.js API
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── modules/
│   │   │   │   ├── auth/          # Authentication
│   │   │   │   ├── inventory/     # Product management
│   │   │   │   ├── crm/           # Leads & Customers
│   │   │   │   ├── accounting/    # Financial records
│   │   │   │   ├── cash-register/ # Cash tracking
│   │   │   │   └── pos/           # Point of sale
│   │   │   └── shared/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── migrations/
│   │   └── Dockerfile
│   │
│   └── frontend/             # React application
│       ├── src/
│       │   ├── modules/
│       │   │   ├── inventory/
│       │   │   ├── leads/
│       │   │   ├── customers/
│       │   │   ├── cash-register/
│       │   │   ├── accounting/
│       │   │   ├── pos/
│       │   │   ├── dashboard/
│       │   │   └── auth/
│       │   └── shared/
│       └── Dockerfile
│
├── infra/
│   └── docker/
│       ├── docker-compose.dev.yml
│       ├── docker-compose.prod.yml
│       └── .env.example
│
└── docs/                     # Advanced documentation
```

---

## 🚀 Development Workflow

### Setup Environment

```bash
# Backend setup
cd apps/backend
npm install
npm run dev

# Frontend setup (new terminal)
cd apps/frontend
npm install
npm run dev
```

### Docker Setup

```bash
# Build and run all services
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# View logs
docker-compose -f infra/docker/docker-compose.dev.yml logs -f

# Stop services
docker-compose -f infra/docker/docker-compose.dev.yml down
```

---

## 🔐 Environment Configuration

Create `.env` file in `infra/docker/`:

```env
# Database
DB_USER=crm_user
DB_PASSWORD=YourSecurePassword123!
DB_NAME=crm_production
DB_PORT=5432

# Redis
REDIS_PASSWORD=YourRedisPassword123!
REDIS_PORT=6379

# JWT
JWT_SECRET=your_very_long_and_secure_secret_key_min_32_chars

# Application
NODE_ENV=development
API_PORT=3000
API_HOST=http://localhost:3000
FRONTEND_URL=http://127.0.0.1:5173

# Database URLs
DATABASE_URL=postgresql://crm_user:YourSecurePassword123!@postgres:5432/crm_production
REDIS_URL=redis://:YourRedisPassword123!@redis:6379/0
```

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token

### Inventory
- `GET /api/inventory/products` - List products
- `POST /api/inventory/products` - Create product
- `GET /api/inventory/products/:id` - Get product
- `PUT /api/inventory/products/:id` - Update product
- `DELETE /api/inventory/products/:id` - Delete product

### Leads
- `GET /api/crm/leads` - List leads
- `POST /api/crm/leads` - Create lead
- `GET /api/crm/leads/:id` - Get lead
- `PUT /api/crm/leads/:id` - Update lead
- `DELETE /api/crm/leads/:id` - Delete lead

### Customers
- `GET /api/crm/customers` - List customers
- `POST /api/crm/customers` - Create customer
- `GET /api/crm/customers/:id` - Get customer
- `PUT /api/crm/customers/:id` - Update customer

### Accounting
- `GET /api/accounting/accounts` - List chart of accounts
- `GET /api/accounting/income-statement` - Income statement
- `GET /api/accounting/balance-sheet` - Balance sheet

### Cash Register
- `GET /api/cash-register/movements` - List movements
- `POST /api/cash-register/movements` - Create movement
- `GET /api/cash-register/balance` - Get current balance

### POS
- `POST /api/pos/transactions` - Create transaction
- `GET /api/pos/transactions` - List transactions
- `GET /api/pos/transactions/:id` - Get transaction

---

## 🧪 Testing

```bash
# Run tests
npm run test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:watch
```

---

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process
taskkill /PID <PID> /F
```

**Database Connection Error**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure credentials are correct

**Docker Issues**
```bash
# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

---

## 📦 Deployment

### Production Build

```bash
# Backend
cd apps/backend
npm run build
npm start

# Frontend
cd apps/frontend
npm run build
# Serve dist/ directory with web server
```

### Docker Production

```bash
docker-compose -f infra/docker/docker-compose.prod.yml up -d
```

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Create a pull request

---

## 📝 License

MIT License - See LICENSE file for details

---

## 📞 Support

For issues and questions, please open an issue on GitHub or contact the development team.

**Last Updated**: January 28, 2026  
**Version**: 2.0.0
