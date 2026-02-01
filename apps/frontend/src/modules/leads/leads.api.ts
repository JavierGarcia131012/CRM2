import api from '@/shared/api/axios';
import { Lead, PaginatedResponse, LeadMetrics } from './leads.types';

export const leadsApi = {
  // Listar leads con filtros
  list: (filters?: {
    status?: string;
    priority?: string;
    source?: string;
    assignedToId?: string;
    customerId?: string;
    skip?: number;
    take?: number;
  }) => api.get<PaginatedResponse<Lead>>(`/leads`, { params: filters }),

  // Obtener un lead por ID
  getById: (id: string) => api.get<Lead>(`/leads/${id}`),

  // Crear un nuevo lead
  create: (payload: Partial<Lead>) => api.post<Lead>(`/leads`, payload),

  // Actualizar un lead
  update: (id: string, payload: Partial<Lead>) => api.put<Lead>(`/leads/${id}`, payload),

  // Cambiar estado del lead
  updateLeadStatus: (id: string, data: { status: string }) =>
    api.put<Lead>(`/leads/${id}/status`, data),

  // Cambiar prioridad del lead
  updateLeadPriority: (id: string, data: { priority: string }) =>
    api.put<Lead>(`/leads/${id}/priority`, data),

  // Asignar lead a un usuario
  assignLead: (id: string, userId: string) =>
    api.put<Lead>(`/leads/${id}/assign`, { userId }),

  // Convertir lead a cliente
  convertToCustomer: (id: string, customerData: any) =>
    api.post(`/leads/${id}/convert`, customerData),

  // Eliminar un lead
  delete: (id: string) => api.delete(`/leads/${id}`),

  // Obtener pipeline de leads
  getPipeline: () => api.get(`/leads/pipeline/view`),

  // Obtener métricas de leads
  getMetrics: () => api.get<LeadMetrics>(`/leads/metrics/view`),

  // Buscar leads
  search: (query: string) => api.get<Lead[]>(`/leads/search/${query}`),
};
