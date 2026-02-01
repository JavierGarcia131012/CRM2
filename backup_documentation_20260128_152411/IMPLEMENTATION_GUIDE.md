# 🚀 Implementation Guide for Remaining Modules

## Overview

This guide explains how to apply the **premium design patterns** created in Dashboard and POS modules to the remaining modules (Inventory, Leads, Customers, Cash Register, Accounting).

---

## 📋 Pattern Templates

### Pattern 1: Page with Header + Grid Layout

**Used in**: Dashboard, Inventory
**File Pattern**: `src/modules/[module]/[Module]Page.tsx`

```typescript
import { PageHeader, StatsCard, CardGrid } from '@/shared/components/PremiumComponents';

export default function InventoryPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <PageHeader
        title="Inventory Management"
        subtitle="Manage your product inventory efficiently"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Inventory' },
        ]}
      />

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
        <StatsCard
          icon={<PackageIcon className="w-6 h-6" />}
          title="Total Products"
          value="245"
          change={5}
          trend="up"
          color="primary"
        />
        {/* More stats... */}
      </div>

      {/* Content Grid */}
      <CardGrid columns={3}>
        {/* Products rendered here */}
      </CardGrid>
    </div>
  );
}
```

---

### Pattern 2: Kanban Board Layout

**Used in**: Leads
**File Pattern**: `src/modules/[module]/[Module]Page.tsx`

```typescript
export default function LeadsPage() {
  return (
    <div className="space-y-8">
      {/* Header with title */}
      <PageHeader
        title="Sales Pipeline"
        subtitle="Manage your sales opportunities"
      />

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-max">
        {['Prospecting', 'Qualification', 'Proposal', 'Closed'].map((column) => (
          <div key={column} className="space-y-4">
            <h3 className="font-bold text-gray-900 text-lg">{column}</h3>
            <div className="space-y-3">
              {/* Lead cards - use premium styling */}
              <div className="card p-4 hover:shadow-lg transition-shadow cursor-move">
                <h4 className="font-semibold text-gray-900">Lead Name</h4>
                <p className="text-sm text-gray-600">Description</p>
                <StatusBadge status="active" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

---

### Pattern 3: Data Table with Actions

**Used in**: Customers, Cash Register
**File Pattern**: `src/modules/[module]/[Module]Page.tsx`

```typescript
export default function CustomersPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <PageHeader title="Customers" subtitle="Manage customer relationships" />
        <button className="btn btn-primary">+ Add Customer</button>
      </div>

      {/* Search/Filter Bar */}
      <div className="card">
        <div className="p-4 border-b border-gray-100">
          <input
            type="text"
            placeholder="🔍 Search customers..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-6 py-3 font-semibold text-gray-900">Name</th>
                <th className="text-left px-6 py-3 font-semibold text-gray-900">Email</th>
                <th className="text-right px-6 py-3 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Rows here */}
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">Customer Name</td>
                <td className="px-6 py-4">customer@email.com</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary-600 hover:text-primary-800">Edit</button>
                  <button className="text-danger-600 hover:text-danger-800 ml-4">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
```

---

## 🎨 CSS Classes Reference

### Button Classes
```html
<!-- Primary Button (Main Actions) -->
<button class="btn btn-primary">Primary Action</button>

<!-- Secondary Button (Secondary Actions) -->
<button class="btn btn-secondary">Secondary Action</button>

<!-- Accent Button (Highlights) -->
<button class="btn btn-accent">Accent Action</button>

<!-- Danger Button (Deletions) -->
<button class="btn btn-danger">Delete</button>

<!-- Icon Button -->
<button class="p-2 hover:bg-gray-100 rounded-lg">
  <IconComponent />
</button>
```

### Card Classes
```html
<!-- Standard Card -->
<div class="card p-6">
  <h3 class="card-header font-bold">Title</h3>
  <div class="card-body">Content here</div>
</div>

<!-- Premium Card -->
<div class="card bg-gradient-to-br from-white to-gray-50 hover:shadow-lg transition-shadow">
  Content here
</div>
```

### Badge Classes
```html
<!-- Status Badges -->
<span class="badge badge-success">Active</span>
<span class="badge badge-warning">Pending</span>
<span class="badge badge-danger">Inactive</span>
<span class="badge badge-info">Info</span>

<!-- Stock Badges -->
<span class="text-xs px-2 py-1 rounded-full bg-success-100 text-success-700">In Stock</span>
<span class="text-xs px-2 py-1 rounded-full bg-warning-100 text-warning-700">Low Stock</span>
<span class="text-xs px-2 py-1 rounded-full bg-danger-100 text-danger-700">Out of Stock</span>
```

### Grid Classes
```html
<!-- Responsive Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <!-- Items here -->
</div>

<!-- Auto-fit Grid -->
<div class="grid auto-cols-max gap-4">
  <!-- Items here -->
</div>
```

---

## 🎯 Module Implementation Roadmap

### Module 1: Inventory Page
**Priority**: HIGH (Operational critical)
**Estimated Time**: 2-3 hours

**Steps**:
1. Import `StatsCard`, `CardGrid` components
2. Create stats section (Total Products, Low Stock, Categories)
3. Build product grid with premium cards
4. Add search/filter functionality
5. Implement quick actions (Edit, Delete, Reorder)

**Key Features**:
- Product cards with images and stock indicators
- Color-coded stock status
- Quick add/edit forms
- Batch operations

---

### Module 2: Leads Page (Kanban)
**Priority**: HIGH (Sales critical)
**Estimated Time**: 3-4 hours

**Steps**:
1. Create Kanban column structure
2. Build draggable lead cards
3. Implement drag-and-drop functionality
4. Add quick status changes
5. Create lead detail modals

**Key Features**:
- 4-column Kanban board (Prospecting → Closed)
- Drag-and-drop leads between columns
- Color-coded deal values
- Quick lead creation
- Activity timeline per lead

---

### Module 3: Customers Page
**Priority**: MEDIUM (CRM essential)
**Estimated Time**: 2-3 hours

**Steps**:
1. Build customer list table
2. Create search/filter interface
3. Implement customer cards or rows
4. Add CRUD modals
5. Integrate with backend API

**Key Features**:
- Customer information table
- Advanced filtering
- Add/edit/delete customer forms
- Customer activity timeline
- Contact history

---

### Module 4: Cash Register Page
**Priority**: MEDIUM (Daily operations)
**Estimated Time**: 2-3 hours

**Steps**:
1. Create opening/closing interface
2. Build cash count forms
3. Display register status
4. Show transaction history
5. Create reconciliation UI

**Key Features**:
- Opening balance input
- Transaction listing
- Closing balance calculation
- Discrepancy alerts
- Print receipts

---

### Module 5: Accounting Page
**Priority**: MEDIUM (Financial)
**Estimated Time**: 3-4 hours

**Steps**:
1. Create journal entry form
2. Build transaction table
3. Implement chart of accounts
4. Create financial reports
5. Add export functionality

**Key Features**:
- Journal entry creation
- Transaction listing with filters
- Chart of accounts selector
- Financial statement reports
- Export to PDF/Excel

---

## 📝 Component Usage Examples

### Example 1: StatsCard Usage
```typescript
<StatsCard
  icon={<ShoppingCart className="w-6 h-6" />}
  title="Total Sales"
  value="$1,245.00"
  change={12.5}
  trend="up"
  color="success"
  loading={isLoading}
/>
```

### Example 2: StatusBadge Usage
```typescript
<StatusBadge status="completed" />  // Green checkmark
<StatusBadge status="pending" />    // Yellow dot
<StatusBadge status="cancelled" />  // Red x
<StatusBadge status="active" />     // Blue indicator
<StatusBadge status="inactive" />   // Gray indicator
```

### Example 3: EmptyState Usage
```typescript
<EmptyState
  icon={<InboxIcon className="w-16 h-16" />}
  title="No products found"
  description="Try adjusting your search filters"
  action={{
    label: "Clear filters",
    onClick: () => setFilters({})
  }}
/>
```

### Example 4: ProgressBar Usage
```typescript
<ProgressBar 
  value={65}  // 0-100
  color="primary"
  animated={true}
/>
```

---

## 🎨 Tailwind CSS Tips

### Responsive Classes
```html
<!-- Hide on mobile, show on tablet+ -->
<div class="hidden md:block">Content</div>

<!-- Show on mobile, hide on tablet+ -->
<div class="md:hidden">Mobile only</div>

<!-- Different grid columns per breakpoint -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">...</div>
```

### Gradient Examples
```html
<!-- Left to right gradient -->
<div class="bg-gradient-to-r from-indigo-600 to-purple-600">...</div>

<!-- Top to bottom gradient -->
<div class="bg-gradient-to-b from-white to-gray-50">...</div>

<!-- Text gradient -->
<h1 class="text-transparent bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text">
  Gradient Text
</h1>
```

### Animation Classes
```html
<!-- Fade in -->
<div class="animate-fade-in">Content</div>

<!-- Slide up -->
<div class="animate-slideInUp">Content</div>

<!-- Scale in -->
<div class="animate-scaleIn">Content</div>

<!-- Hover lift -->
<div class="hover:-translate-y-1 transition-transform">Content</div>
```

---

## 🔗 Integration Checklist

Before implementing each module, ensure:
- [ ] All imports are correct
- [ ] Component props are properly typed
- [ ] No unused imports
- [ ] CSS classes are valid
- [ ] Responsive design tested
- [ ] API endpoints configured
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Empty states handled
- [ ] Accessibility considered

---

## 🚀 Quick Start Template

```typescript
import { useState, useEffect } from 'react';
import {
  // Icons needed
} from 'lucide-react';
import api from '@/shared/api/axios';
import toast from 'react-hot-toast';
import {
  StatsCard,
  PageHeader,
  CardGrid,
  StatusBadge,
  EmptyState,
} from '@/shared/components/PremiumComponents';

export default function NewModulePage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await api.get('/endpoint/path');
      setData(response.data.data);
    } catch (error) {
      console.error('Error:', error);
      setError(error.message);
      toast.error('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="spinner w-12 h-12 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Module Title"
        subtitle="Module description"
      />

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Stats here */}
      </div>

      {/* Content Section */}
      {data.length > 0 ? (
        <div className="card">
          {/* Content here */}
        </div>
      ) : (
        <EmptyState
          icon={<IconComponent />}
          title="No data"
          description="Add some data to get started"
        />
      )}
    </div>
  );
}
```

---

## 📚 Additional Resources

- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Lucide Icons**: https://lucide.dev
- **React Docs**: https://react.dev
- **TypeScript Handbook**: https://www.typescriptlang.org/docs

---

## 🎓 Best Practices

1. **Component Reusability**: Always use shared components
2. **Type Safety**: Keep TypeScript types strict
3. **Responsive Design**: Test on mobile, tablet, desktop
4. **Accessibility**: Use semantic HTML and ARIA labels
5. **Performance**: Memoize expensive components
6. **Code Organization**: Keep files small and focused
7. **Error Handling**: Always handle API errors gracefully
8. **User Feedback**: Provide loading and error states

---

**Next Steps**: Choose a module to implement and follow the patterns above.
**Questions**: Refer to Dashboard and POS modules as reference implementations.
**Help**: Check the component prop types in `src/shared/components/PremiumComponents.tsx`
