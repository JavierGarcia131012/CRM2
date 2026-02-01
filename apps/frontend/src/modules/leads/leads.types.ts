export interface Lead {
  id: string;
  organizationId: string;
  customerId?: string | null;
  customer?: any;
  source: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'PROPOSAL' | 'NEGOTIATION' | 'WON' | 'LOST';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  contactName: string;
  contactEmail?: string;
  contactPhone?: string;
  companyName?: string | null;
  estimatedValue?: number | null;
  notes?: string | null;
  assignedToId?: string;
  assignedTo?: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
  };
  convertedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LeadPipeline {
  status: string;
  count: number;
  totalValue: number;
  avgValue: number;
}

export interface LeadMetrics {
  totalLeads: number;
  newLeads: number;
  wonLeads: number;
  lostLeads: number;
  conversionRate: number;
  avgTimeToConversion: number;
  totalValue: number;
  avgValue: number;
  pipeline: LeadPipeline[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    skip: number;
    take: number;
    pages: number;
  };
}

export interface CreateLeadDTO {
  source: string;
  contactName: string;
  contactEmail: string;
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
