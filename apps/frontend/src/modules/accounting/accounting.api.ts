import api from '@/shared/api/axios';
import {
  Account,
  IncomeStatement,
  BalanceSheet,
  TrialBalance,
  CashFlow,
  FinancialRatios,
  JournalEntry,
  AccountChart,
  AccountingEntry,
} from './accounting.types';

export const accountingApi = {
  // Cuentas
  accounts: () => api.get<{ data: Account[] }>(`/accounting/accounts`),
  accountById: (id: string) => api.get<{ data: Account }>(`/accounting/accounts/${id}`),
  
  // Estados financieros
  incomeStatement: (startDate?: string, endDate?: string) => 
    api.get<{ data: IncomeStatement }>(`/accounting/income-statement${startDate && endDate ? `?startDate=${startDate}&endDate=${endDate}` : ''}`),
  
  balanceSheet: (asOfDate?: string) => 
    api.get<{ data: BalanceSheet }>(`/accounting/balance-sheet${asOfDate ? `?asOfDate=${asOfDate}` : ''}`),
  
  trialBalance: (asOfDate?: string) => 
    api.get<{ data: TrialBalance }>(`/accounting/trial-balance${asOfDate ? `?asOfDate=${asOfDate}` : ''}`),
  
  cashFlow: (startDate?: string, endDate?: string) => 
    api.get<{ data: CashFlow }>(`/accounting/cash-flow${startDate && endDate ? `?startDate=${startDate}&endDate=${endDate}` : ''}`),
  
  // Análisis
  ratios: (startDate?: string, endDate?: string) => 
    api.get<{ data: FinancialRatios }>(`/accounting/ratios${startDate && endDate ? `?startDate=${startDate}&endDate=${endDate}` : ''}`),
  
  chart: (startDate?: string, endDate?: string) => 
    api.get<{ data: AccountChart }>(`/accounting/chart${startDate && endDate ? `?startDate=${startDate}&endDate=${endDate}` : ''}`),
  
  // Asientos
  entries: (page?: number, limit?: number, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (limit) params.append('limit', limit.toString());
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    return api.get<{ data: JournalEntry[], pagination: any }>(`/accounting/entries?${params.toString()}`);
  },
  
  entryById: (id: string) => 
    api.get<{ data: JournalEntry }>(`/accounting/entries/${id}`),
  
  createEntry: (data: AccountingEntry) => 
    api.post<{ data: JournalEntry }>(`/accounting/entries`, data),
  
  // Inicialización
  initializeAccounts: () => 
    api.post(`/accounting/accounts/initialize`),
};
