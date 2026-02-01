export interface Product {
  id: string;
  sku?: string;
  barcode?: string;
  name: string;
  description?: string;
  category?: string;
  brand?: string;
  salePrice?: number | string;
  costPrice?: number | string;
  currentStock?: number;
  minStock?: number;
  unit?: string;
  isActive?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
