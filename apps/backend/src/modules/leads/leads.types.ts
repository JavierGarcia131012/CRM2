// Types y DTOs para el módulo de LEADS

export interface CreateLeadDTO {
  organizationId: string;
  source: string;
  contactName: string;
  contactEmail?: string;
  contactPhone?: string;
  companyName?: string;
  customerId?: string;
  estimatedValue?: number;
  notes?: string;
}

export interface UpdateLeadDTO {
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  companyName?: string;
  customerId?: string;
  estimatedValue?: number;
  notes?: string;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface UpdateLeadStatusDTO {
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL' | 'NEGOTIATION' | 'WON' | 'LOST';
}

export interface UpdateLeadPriorityDTO {
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface ConvertLeadToCustomerDTO {
  type: 'INDIVIDUAL' | 'BUSINESS';
  firstName?: string;
  lastName?: string;
  companyName?: string;
  taxId?: string;
  phone?: string;
  mobile?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface LeadFiltersDTO {
  organizationId: string;
  status?: string;
  priority?: string;
  source?: string;
  assignedToId?: string;
  customerId?: string | null;
  skip?: number;
  take?: number;
}

export interface LeadPipelineDTO {
  status: string;
  count: number;
  totalValue: number;
  avgValue: number;
}

export interface LeadMetricsDTO {
  totalLeads: number;
  newLeads: number;
  wonLeads: number;
  lostLeads: number;
  conversionRate: number;
  avgTimeToConversion: number;
  totalValue: number;
  avgValue: number;
  pipeline: LeadPipelineDTO[];
}
