// User types
export interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  role: 'admin' | 'manager' | 'cashier' | 'accountant' | 'user';
  organizationId: string;
  isActive: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

// Product types
export interface Product {
  id: string;
  sku: string;
  name: string;
  description?: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock: number;
  barcode?: string;
  image?: string;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

// Customer types
export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  birthDate?: string;
  isActive: boolean;
  creditLimit?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

// Sale / Transaction types
export interface SaleItem {
  id?: string;
  productId: string;
  quantity: number;
  price: number;
  discount?: number;
  total: number;
}

export interface Sale {
  id: string;
  number: string;
  customerId?: string;
  items: SaleItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'credit_card' | 'debit_card' | 'check' | 'transfer';
  notes?: string;
  status: 'pending' | 'completed' | 'cancelled';
  saleDate: string;
  organizationId: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

// Cash Register types
export interface CashRegisterSession {
  id: string;
  userId: string;
  openingBalance: number;
  closingBalance?: number;
  openedAt: string;
  closedAt?: string;
  status: 'open' | 'closed';
  notes?: string;
  organizationId: string;
}

// Organization types
export interface Organization {
  id: string;
  name: string;
  slug: string;
  taxId: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  logo?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
