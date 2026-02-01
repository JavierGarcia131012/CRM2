export interface CashRegister {
  id: string;
  organizationId?: string;
  name?: string;
  code?: string;
  location?: string;
  openingBalance?: number;
  currentBalance?: number;
  isActive?: boolean;
}

export interface CashMovement {
  id: string;
  cashRegisterId?: string;
  type: 'IN' | 'OUT';
  amount?: number | string;
  concept?: string;
  method?: string;
  notes?: string;
  createdAt?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination?: { page: number; limit: number; total: number; pages: number };
}
