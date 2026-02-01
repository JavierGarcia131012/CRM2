import api from '@/shared/api/axios';
import { Product, PaginatedResponse } from './inventory.types';

export const inventoryApi = {
  list: (page = 1, limit = 50) => api.get<PaginatedResponse<Product>>(`/inventory/products?page=${page}&limit=${limit}`),
  getById: (id: string) => api.get<{ data: Product }>(`/inventory/products/${id}`),
  create: (payload: Partial<Product>) => api.post<{ data: Product }>(`/inventory/products`, payload),
  update: (id: string, payload: Partial<Product>) => api.put<{ data: Product }>(`/inventory/products/${id}`, payload),
  remove: (id: string) => api.delete(`/inventory/products/${id}`),
};
