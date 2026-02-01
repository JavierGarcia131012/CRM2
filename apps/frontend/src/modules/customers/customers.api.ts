import api from '@/shared/api/axios';
import { Customer, PaginatedResponse } from './customers.types';

export const customersApi = {
  list: (page = 1, limit = 50) => api.get<PaginatedResponse<Customer>>(`/crm/customers?page=${page}&limit=${limit}`),
  getById: (id: string) => api.get<{ data: Customer }>(`/crm/customers/${id}`),
  create: (payload: Partial<Customer>) => api.post<{ data: Customer }>(`/crm/customers`, payload),
  update: (id: string, payload: Partial<Customer>) => api.put<{ data: Customer }>(`/crm/customers/${id}`, payload),
  remove: (id: string) => api.delete(`/crm/customers/${id}`),
};
