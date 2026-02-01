import api from '@/shared/api/axios';
import { CashRegister, CashMovement, PaginatedResponse } from './cashRegister.types';

export const cashRegisterApi = {
  list: () => api.get<{ data: CashRegister[] }>(`/cash-register`),
  getById: (id: string) => api.get<{ data: CashRegister }>(`/cash-register/${id}`),
  open: (payload: { cashRegisterId: string; amount: number }) => api.post(`/cash-register/open`, payload),
  close: (payload: { cashRegisterId: string; amounts: any }) => api.post(`/cash-register/close`, payload),
  movements: (id: string) => api.get<PaginatedResponse<CashMovement>>(`/cash-register/${id}/movements`),
  createMovement: (payload: Partial<CashMovement>) => api.post(`/cash-register/movements`, payload),
};
