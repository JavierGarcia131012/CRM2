# 🏢 CRM System v2.0.0

> **Enterprise-Grade Customer Relationship Management System**  
> Built with React, Node.js, TypeScript, and PostgreSQL

![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Version](https://img.shields.io/badge/Version-2.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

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

## 📋 Features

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
- Contact information management

### 3. **Customer Database** 👥
- Dual customer types (Individual & Business)
- Contact information
- Credit limit management
- Balance tracking
- Address and tax ID storage
- Search and filtering

### 4. **Cash Register** 💰
- Multiple register support
- Movement tracking (Income/Expense)
- Date and concept logging
- Balance calculations
- Transaction history
- Method tracking (Cash, Card, Check)

### 5. **Accounting** 📊
- Chart of Accounts (100+ accounts)
- Income Statement generation
- Balance Sheet reporting
- Period-based reporting
- Account hierarchy

### 6. **Authentication** 🔐
- Secure JWT-based authentication
- 24-hour session tokens
- Role-based access control (Admin, Cashier)
- Automatic token refresh
- Logout functionality

---

## 🏗️ Architecture

### Technology Stack

**Backend**
- Node.js 20 + Express.js
- TypeScript for type safety
- Prisma ORM
- PostgreSQL 16 database
- Redis 7 caching
- JWT authentication

**Frontend**
- React 18 + Vite 5
- TypeScript for type safety
- Tailwind CSS for styling
- Zustand for state management
- Axios for HTTP client
- React Router for navigation
- Lucide React for icons
- React Hot Toast for notifications

**Infrastructure**
- Docker containerization
- Docker Compose orchestration
- PostgreSQL 16 database
- Redis 7 cache layer

### System Architecture
```
┌─────────────────────────────────────────────────┐
│          User Browser (http://127.0.0.1:5173)   │
│              React 18 + Vite 5                  │
└────────────────────┬────────────────────────────┘
                     │ HTTP/REST API
                     ▼
┌─────────────────────────────────────────────────┐
│     Backend API (http://localhost:3000/api)     │
│         Node.js 20 + Express + TypeScript       │
│              Prisma ORM + JWT Auth              │
└────────────────────┬────────────────────────────┘
          ┌──────────┴──────────┐
          ▼                     ▼
    ┌──────────────┐    ┌──────────────┐
    │  PostgreSQL  │    │    Redis     │
    │   Database   │    │    Cache     │
    │  (port 5432) │    │  (port 6379) │
    └──────────────┘    └──────────────┘
```

---

## 📁 Project Structure

```
CRM/
├── apps/
│   ├── backend/
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── auth/
│   │   │   │   ├── inventory/
│   │   │   │   ├── crm/ (leads & customers)
│   │   │   │   ├── cash-register/
│   │   │   │   └── accounting/
│   │   │   └── shared/
│   │   ├── prisma/
│   │   │   ├── schema.prisma
│   │   │   └── migrations/
│   │   └── package.json
│   │
│   └── frontend/
│       ├── src/
│       │   ├── modules/
│       │   │   ├── inventory/
│       │   │   ├── leads/
│       │   │   ├── customers/
│       │   │   ├── cash-register/
│       │   │   ├── accounting/
│       │   │   └── auth/
│       │   └── shared/
│       └── package.json
│
├── infra/
│   └── docker/
│       ├── docker-compose.dev.yml
│       └── Dockerfiles
│
└── docs/
    ├── SYSTEM_COMPLETE_REPORT.md
    ├── DEVELOPER_GUIDE.md
    ├── QUICK_START_GUIDE_NEW.md
    └── README.md
```

---

## 🚀 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/logout` | User logout |

### Inventory
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/inventory/products` | List products |
| GET | `/api/inventory/products/:id` | Get product |
| POST | `/api/inventory/products` | Create product |
| PUT | `/api/inventory/products/:id` | Update product |
| DELETE | `/api/inventory/products/:id` | Delete product |

### CRM - Leads
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/crm/leads` | List leads |
| GET | `/api/crm/leads/:id` | Get lead |
| POST | `/api/crm/leads` | Create lead |
| PUT | `/api/crm/leads/:id` | Update lead |
| DELETE | `/api/crm/leads/:id` | Delete lead |

### CRM - Customers
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/crm/customers` | List customers |
| GET | `/api/crm/customers/:id` | Get customer |
| POST | `/api/crm/customers` | Create customer |
| PUT | `/api/crm/customers/:id` | Update customer |
| DELETE | `/api/crm/customers/:id` | Delete customer |

### Cash Register
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cash-register` | List registers |
| GET | `/api/cash-register/:id` | Get register |
| POST | `/api/cash-register/:id/movements` | Record movement |
| GET | `/api/cash-register/:id/movements` | List movements |
| DELETE | `/api/cash-register/movements/:id` | Delete movement |

### Accounting
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/accounting/accounts` | Chart of accounts |
| GET | `/api/accounting/balance-sheet` | Balance sheet |
| GET | `/api/accounting/income-statement` | Income statement |

---

## 🔐 Authentication

### Login Flow
```bash
# 1. Post credentials to login endpoint
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@demo-empresa.com",
    "password": "Admin123!"
  }'

# 2. Receive JWT token (24-hour expiration)
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": { ... }
  }
}

# 3. Use token in Authorization header for all requests
curl -H "Authorization: Bearer <token>" \
  http://localhost:3000/api/inventory/products
```

### Demo Credentials
```
Email:    admin@demo-empresa.com
Password: Admin123!
```

---

## 📦 Installation

### Development Setup

```bash
# 1. Clone repository
git clone <repository>
cd CRM

# 2. Install dependencies
cd apps/backend && npm install
cd ../frontend && npm install
cd ../..

# 3. Start containers
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# 4. Run migrations
cd apps/backend
npx prisma migrate deploy
npx prisma db seed

# 5. Start dev servers (optional)
# Backend: npm run dev
# Frontend: cd ../frontend && npm run dev
```

### Production Build

```bash
# Backend
cd apps/backend
npm run build
npm run start

# Frontend
cd apps/frontend
npm run build
# dist/ ready for deployment
```

---

## 🧪 Testing

### API Testing
```bash
# Using curl
curl -X GET http://localhost:3000/api/inventory/products \
  -H "Authorization: Bearer <token>"

# Using Postman/Insomnia
# Import endpoints with Bearer token auth
```

### Frontend Testing
```bash
cd apps/frontend
npm run test      # Run tests
npm run build     # Verify build
```

---

## 🐳 Docker Commands

```bash
# Start all services
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# View logs
docker-compose -f infra/docker/docker-compose.dev.yml logs -f

# Stop services
docker-compose -f infra/docker/docker-compose.dev.yml down

# Rebuild images
docker-compose -f infra/docker/docker-compose.dev.yml build --no-cache

# View container status
docker ps
```

---

## 📊 Sample Data

### Pre-loaded Data
- **Users:** 1 Admin + 1 Cashier
- **Products:** 5 items (Electronics, Books, etc.)
- **Leads:** 3 leads at various pipeline stages
- **Customers:** 2 customers (Individual & Business)
- **Cash Register:** 1 "Caja Principal"
- **Chart of Accounts:** 100+ accounts

---

## 🔧 Development

### Backend Development
```bash
cd apps/backend

# Start dev server with hot reload
npm run dev

# Build TypeScript
npm run build

# Run database migrations
npx prisma migrate dev --name add_new_table

# Seed database
npx prisma db seed

# Open Prisma Studio GUI
npx prisma studio
```

### Frontend Development
```bash
cd apps/frontend

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check
```

---

## 📖 Documentation

- [System Complete Report](./SYSTEM_COMPLETE_REPORT.md) - Detailed system overview
- [Quick Start Guide](./QUICK_START_GUIDE_NEW.md) - User guide with module tutorials
- [Developer Guide](./DEVELOPER_GUIDE.md) - Development patterns and architecture
- [README](./README.md) - Original documentation

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit pull request

---

## 📝 License

MIT License - See LICENSE file for details

---

## 🆘 Support & Troubleshooting

### Common Issues

**"Connection refused" error**
- Check if containers are running: `docker ps`
- Restart: `docker-compose down && docker-compose up -d`

**"Database connection failed"**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Run migrations: `npx prisma migrate deploy`

**"401 Unauthorized" API error**
- Verify JWT token is in Authorization header
- Check token hasn't expired (24 hours)
- Relogin if needed

**Frontend not loading**
- Check if frontend container is running
- Clear browser cache
- Verify VITE_API_BASE_URL is correct

---

## 📈 Performance

### Build Size
- Frontend Bundle: 708 KB (200 KB gzipped)
- CSS: 57.5 KB (8.24 KB gzipped)
- All modules loaded with code-splitting

### Database Performance
- Optimized queries with Prisma
- Indexed primary keys and foreign keys
- Pagination support for large datasets

---

## 🚀 Deployment

### Docker Deployment
```bash
docker-compose -f infra/docker/docker-compose.dev.yml up -d
```

### Cloud Deployment Ready For
- AWS (ECS, RDS, S3)
- Azure (Container Instances, SQL Database)
- Google Cloud (Cloud Run, Cloud SQL)
- DigitalOcean (App Platform)
- Heroku (with Procfile)

---

## 📞 Contact & Support

For issues, suggestions, or questions:
1. Check documentation first
2. Review DEVELOPER_GUIDE.md
3. Check GitHub issues
4. Contact development team

---

## ✅ Checklist

- [x] Backend API fully functional
- [x] Frontend application complete
- [x] All 5 main modules implemented
- [x] Database with sample data
- [x] Docker containerization
- [x] Type-safe TypeScript throughout
- [x] Form modals for all modules
- [x] Authentication & authorization
- [x] Production build optimized
- [x] Documentation complete

---

**Status:** ✅ **PRODUCTION READY**

**Last Updated:** January 27, 2026  
**Version:** 2.0.0  

---

## 🎉 What's Next?

Future enhancements:
- [ ] POS Module (Point of Sale)
- [ ] Advanced Dashboard with Analytics
- [ ] Email Notifications
- [ ] SMS Alerts
- [ ] Mobile Application (React Native)
- [ ] Advanced Reporting & Export
- [ ] Audit Logging
- [ ] Multi-language Support

---

**Happy Coding! 🚀**
