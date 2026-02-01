export interface Customer {
  id: string;
  type?: 'INDIVIDUAL' | 'BUSINESS';
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string;
  companyName?: string | null;
  taxId?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
  creditLimit?: number;
  currentBalance?: number;
  isActive?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination?: { page: number; limit: number; total: number; pages: number };
}
