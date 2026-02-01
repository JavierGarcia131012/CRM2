# 👨‍💻 Developer Guide - CRM System

## Project Structure

```
CRM/
├── apps/
│   ├── backend/          # Node.js + Express API
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── modules/
│   │   │   │   ├── auth/          # Authentication
│   │   │   │   ├── inventory/     # Product management
│   │   │   │   ├── crm/           # Leads & Customers
│   │   │   │   ├── accounting/    # Financial records
│   │   │   │   ├── cash-register/ # Cash drawer
│   │   │   │   └── pos/           # Point of sale
│   │   │   └── shared/
│   │   │       ├── config/        # Database, env config
│   │   │       ├── middleware/    # Auth, error handling
│   │   │       └── types/         # Shared TypeScript types
│   │   ├── prisma/
│   │   │   ├── schema.prisma      # Database schema
│   │   │   └── migrations/        # Schema versions
│   │   └── package.json
│   │
│   └── frontend/         # React + Vite application
│       ├── src/
│       │   ├── main.tsx
│       │   ├── App.tsx
│       │   ├── index.css           # Tailwind CSS
│       │   ├── modules/
│       │   │   ├── inventory/      # Product pages
│       │   │   ├── leads/          # Lead pipeline
│       │   │   ├── customers/      # Customer management
│       │   │   ├── cash-register/  # Cash tracking
│       │   │   ├── accounting/     # Financial reports
│       │   │   ├── pos/            # Point of sale
│       │   │   ├── dashboard/      # Overview
│       │   │   └── auth/           # Login/Auth
│       │   └── shared/
│       │       ├── api/            # Axios client
│       │       ├── components/     # Reusable UI components
│       │       ├── hooks/          # Custom React hooks
│       │       ├── stores/         # Zustand state
│       │       └── types/          # TypeScript interfaces
│       └── package.json
│
├── infra/
│   └── docker/
│       ├── docker-compose.dev.yml
│       ├── Dockerfile (backend)
│       └── Dockerfile (frontend)
│
└── docs/                # Documentation
```

## Development Environment Setup

### Prerequisites
- Node.js 20.x
- Docker & Docker Compose
- Git
- VS Code (recommended)

### Initial Setup

```bash
# 1. Clone repository
git clone <repo-url>
cd CRM

# 2. Setup backend
cd apps/backend
npm install

# 3. Setup frontend
cd ../frontend
npm install
cd ../..

# 4. Start Docker containers
docker-compose -f infra/docker/docker-compose.dev.yml up -d

# 5. Run database migrations
cd apps/backend
npx prisma migrate deploy
npx prisma db seed

# 6. Start backend dev server (optional, running in Docker)
npm run dev

# 7. Start frontend dev server
cd ../frontend
npm run dev
```

---

## Backend Development

### Architecture Pattern

Each module follows this structure:

```
module/
├── {module}.controller.ts    # Route handlers
├── {module}.routes.ts        # Express routes
├── {module}.service.ts       # Business logic
└── {module}.types.ts         # TypeScript interfaces
```

### Example: Adding a New API Endpoint

**1. Define the interface** (`inventory.types.ts`)
```typescript
export interface Product {
  id: string;
  name: string;
  sku?: string;
  salePrice?: number;
  currentStock?: number;
}
```

**2. Create service method** (`inventory.service.ts`)
```typescript
export const getProducts = async (organizationId: string) => {
  return await prisma.product.findMany({
    where: { organizationId },
  });
};
```

**3. Create controller** (`inventory.controller.ts`)
```typescript
export const list = async (req: Request, res: Response) => {
  try {
    const products = await inventoryService.getProducts(req.user.organizationId);
    res.json({ data: products });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

**4. Add route** (`inventory.routes.ts`)
```typescript
router.get('/products', authenticate, list);
```

### Database Operations

Using Prisma ORM:

```typescript
// Create
const product = await prisma.product.create({
  data: { name, sku, salePrice, organizationId }
});

// Read
const products = await prisma.product.findMany({
  where: { organizationId }
});

// Update
await prisma.product.update({
  where: { id },
  data: { name, salePrice }
});

// Delete
await prisma.product.delete({ where: { id } });
```

### Authentication

All protected routes require JWT token:

```typescript
// Middleware automatically extracts and validates token
router.get('/protected', authenticate, handler);

// Access user info in controller
const userId = req.user.id;
const organizationId = req.user.organizationId;
```

---

## Frontend Development

### Module Structure

Each module has:

```typescript
// API wrapper
const moduleApi = {
  list: () => api.get('/api/module'),
  create: (data) => api.post('/api/module', data),
  update: (id, data) => api.put(`/api/module/${id}`, data),
  remove: (id) => api.delete(`/api/module/${id}`),
};

// TypeScript types
interface ModuleItem { ... }

// Custom hook for data fetching
const useModuleList = () => {
  const [items, setItems] = useState([]);
  // ... fetch logic
  return { items, loading, error, refetch };
};

// Form modal component
const ModuleFormModal = ({ isOpen, onClose, item, onSuccess }) => {
  // ... form logic
};

// Main page component
const ModulePage = () => {
  // Uses hook and modal
};
```

### Creating a New Feature

**1. Create API wrapper** (`module.api.ts`)
```typescript
import api from '@/shared/api/axios';

export const moduleApi = {
  list: () => api.get('/api/module'),
  getById: (id: string) => api.get(`/api/module/${id}`),
  create: (data: Partial<ModuleItem>) => api.post('/api/module', data),
  update: (id: string, data: Partial<ModuleItem>) => 
    api.put(`/api/module/${id}`, data),
  remove: (id: string) => api.delete(`/api/module/${id}`),
};
```

**2. Define types** (`module.types.ts`)
```typescript
export interface ModuleItem {
  id: string;
  name: string;
  // ... other fields
}
```

**3. Create hook** (`useModuleList.ts`)
```typescript
import { useState, useEffect } from 'react';
import { moduleApi } from './module.api';

export const useModuleList = () => {
  const [items, setItems] = useState<ModuleItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await moduleApi.list();
      setItems(res.data.data);
    } catch (err) {
      setError(err?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return { items, loading, error, refetch: fetch };
};
```

**4. Create form modal** (`ModuleFormModal.tsx`)
```typescript
import { useState } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  item?: ModuleItem | null;
  onSuccess: () => void;
}

export default function ModuleFormModal({
  isOpen, onClose, item, onSuccess
}: Props) {
  const [formData, setFormData] = useState({ /* ... */ });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (item?.id) {
        await moduleApi.update(item.id, formData);
        toast.success('Actualizado');
      } else {
        await moduleApi.create(formData);
        toast.success('Creado');
      }
      onSuccess();
      onClose();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Error');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg max-w-2xl w-full mx-4">
        {/* Modal content */}
      </div>
    </div>
  );
}
```

**5. Create main page** (`ModulePage.tsx`)
```typescript
import { useState } from 'react';
import { Plus } from 'lucide-react';
import ModuleFormModal from './ModuleFormModal';
import { useModuleList } from './useModuleList';

export default function ModulePage() {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<ModuleItem | null>(null);
  const { items, loading, refetch } = useModuleList();

  return (
    <div className="space-y-6">
      <button onClick={() => setShowModal(true)} className="btn btn-primary">
        <Plus className="w-5 h-5" /> Nuevo
      </button>

      {/* Table/List of items */}

      <ModuleFormModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        item={editingItem}
        onSuccess={() => {
          refetch();
          setEditingItem(null);
        }}
      />
    </div>
  );
}
```

### Component Patterns

**Button Component**
```typescript
<button className="btn btn-primary"> {/* Primary */}
<button className="btn btn-secondary"> {/* Secondary */}
<button className="btn btn-danger"> {/* Danger */}
```

**Card Component**
```typescript
<div className="card">
  <div className="card-body">
    {/* Content */}
  </div>
</div>
```

**Form Input**
```typescript
<input
  type="text"
  placeholder="..."
  className="w-full px-3 py-2 border rounded-lg 
    focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
```

---

## Database Schema

### Key Tables

**users**
```sql
id, email, password_hash, role, organizationId, createdAt
```

**products**
```sql
id, sku, name, description, category, salePrice, costPrice,
currentStock, minStock, maxStock, unit, organizationId
```

**leads**
```sql
id, name, email, phone, company, source, status, priority,
estimatedValue, organizationId, createdAt
```

**customers**
```sql
id, type (INDIVIDUAL|BUSINESS), firstName, lastName, companyName,
email, phone, creditLimit, currentBalance, organizationId
```

**cash_registers**
```sql
id, name, currentBalance, isActive, organizationId
```

**cash_movements**
```sql
id, cashRegisterId, type (IN|OUT), amount, concept, createdAt
```

---

## Testing

### Backend Tests
```bash
cd apps/backend
npm run test
```

### Frontend Tests
```bash
cd apps/frontend
npm run test
```

### Manual Testing
```bash
# Use API client (Postman, Insomnia, or REST Client)
# Test endpoints with JWT token in Authorization header
```

---

## Deployment

### Build for Production

**Backend**
```bash
cd apps/backend
npm run build
npm run start
```

**Frontend**
```bash
cd apps/frontend
npm run build
# dist folder ready for deployment
```

### Docker Deployment
```bash
docker-compose -f infra/docker/docker-compose.dev.yml up -d
```

### Environment Variables

Create `.env` files:

**Backend (.env)**
```
DATABASE_URL=postgresql://user:pass@localhost:5432/crm
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
NODE_ENV=production
```

**Frontend (.env)**
```
VITE_API_BASE_URL=http://localhost:3000/api
```

---

## Code Standards

### TypeScript
- Use explicit types, avoid `any`
- Define interfaces for all data structures
- Use strict mode: `"strict": true`

### React
- Use functional components with hooks
- Destructure props
- Use custom hooks for logic reuse
- Memoize expensive computations

### CSS
- Use Tailwind CSS classes
- Avoid inline styles
- Use CSS Grid/Flexbox for layouts

### Git Commits
```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Code style changes
refactor: Refactor code
test: Add tests
```

---

## Useful Commands

```bash
# Backend
npm run dev           # Start dev server
npm run build         # Build for production
npm run start         # Start production server
npx prisma studio    # Open database GUI

# Frontend
npm run dev           # Start dev server
npm run build         # Build for production
npm run preview       # Preview production build

# Docker
docker-compose up -d           # Start containers
docker-compose down            # Stop containers
docker-compose logs -f backend # View logs
```

---

## Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## Common Issues & Solutions

### Issue: TypeScript errors after changes
**Solution:** 
```bash
npx tsc --noEmit  # Check without emitting
npm run build     # Full build to catch all errors
```

### Issue: Database connection failed
**Solution:**
```bash
# Check PostgreSQL is running
docker ps | grep postgres

# Check connection string in .env
# Reset database: npx prisma migrate reset
```

### Issue: API returns 401 Unauthorized
**Solution:**
- Check JWT token is in Authorization header
- Verify token hasn't expired (24 hours)
- Check token format: `Bearer <token>`

### Issue: Frontend not connecting to backend
**Solution:**
- Check backend is running on port 3000
- Verify VITE_API_BASE_URL in .env
- Check CORS settings in backend

---

## Next Phase Tasks

Priority enhancements:
1. [ ] POS module integration
2. [ ] Dashboard analytics
3. [ ] Advanced reporting
4. [ ] Email notifications
5. [ ] SMS alerts
6. [ ] Mobile app (React Native)
7. [ ] Audit logging
8. [ ] Multi-language support

---

**Last Updated:** January 27, 2026  
**Version:** 2.0.0
