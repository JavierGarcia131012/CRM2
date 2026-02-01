import { PrismaClient, Prisma, LeadStatus, Priority, CustomerType } from '@prisma/client';
import { AppError } from '../../shared/utils/errors.js';

export interface CreateCustomerDTO {
  organizationId: string;
  type: CustomerType;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  taxId?: string;
  email?: string;
  phone?: string;
  mobile?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  creditLimit?: number;
  notes?: string;
}

export interface CreateLeadDTO {
  organizationId: string;
  customerId?: string;
  source: string;
  status?: LeadStatus;
  priority?: Priority;
  contactName: string;
  contactEmail?: string;
  contactPhone?: string;
  companyName?: string;
  estimatedValue?: number;
  notes?: string;
  assignedToId?: string;
}

export class CRMService {
  constructor(private prisma: PrismaClient) {}

  // ============================================
  // CUSTOMERS (CLIENTES)
  // ============================================

  async createCustomer(data: CreateCustomerDTO) {
    // Validar email único si se proporciona
    if (data.email) {
      const existing = await this.prisma.customer.findFirst({
        where: {
          organizationId: data.organizationId,
          email: data.email,
          isActive: true,
        },
      });

      if (existing) {
        throw new AppError('Ya existe un cliente con este email', 400);
      }
    }

    return this.prisma.customer.create({
      data: {
        organizationId: data.organizationId,
        type: data.type,
        firstName: data.firstName,
        lastName: data.lastName,
        companyName: data.companyName,
        taxId: data.taxId,
        email: data.email,
        phone: data.phone,
        mobile: data.mobile,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country || 'MX',
        creditLimit: data.creditLimit ? new Prisma.Decimal(data.creditLimit) : new Prisma.Decimal(0),
        notes: data.notes,
      },
    });
  }

  async updateCustomer(id: string, organizationId: string, data: Partial<CreateCustomerDTO>) {
    const customer = await this.prisma.customer.findFirst({
      where: { id, organizationId, isActive: true },
    });

    if (!customer) {
      throw new AppError('Cliente no encontrado', 404);
    }

    return this.prisma.customer.update({
      where: { id },
      data: {
        type: data.type,
        firstName: data.firstName,
        lastName: data.lastName,
        companyName: data.companyName,
        taxId: data.taxId,
        email: data.email,
        phone: data.phone,
        mobile: data.mobile,
        address: data.address,
        city: data.city,
        state: data.state,
        zipCode: data.zipCode,
        country: data.country,
        creditLimit: data.creditLimit ? new Prisma.Decimal(data.creditLimit) : undefined,
        notes: data.notes,
      },
    });
  }

  async getCustomers(organizationId: string, filters?: {
    search?: string;
    type?: CustomerType;
    page?: number;
    limit?: number;
  }) {
    const page = filters?.page || 1;
    const limit = filters?.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = {
      organizationId,
      isActive: true,
    };

    if (filters?.search) {
      where.OR = [
        { firstName: { contains: filters.search, mode: 'insensitive' } },
        { lastName: { contains: filters.search, mode: 'insensitive' } },
        { companyName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
        { phone: { contains: filters.search, mode: 'insensitive' } },
        { taxId: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    const [customers, total] = await Promise.all([
      this.prisma.customer.findMany({
        where,
        orderBy: [
          { companyName: 'asc' },
          { firstName: 'asc' },
        ],
        skip,
        take: limit,
      }),
      this.prisma.customer.count({ where }),
    ]);

    return {
      data: customers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getCustomerById(id: string, organizationId: string) {
    const customer = await this.prisma.customer.findFirst({
      where: { id, organizationId },
      include: {
        sales: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        leads: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
    });

    if (!customer) {
      throw new AppError('Cliente no encontrado', 404);
    }

    // Calcular estadísticas
    const totalSales = await this.prisma.sale.count({
      where: {
        customerId: id,
        organizationId,
        paymentStatus: { in: ['PAID', 'PARTIAL'] },
      },
    });

    const totalRevenue = await this.prisma.sale.aggregate({
      where: {
        customerId: id,
        organizationId,
        paymentStatus: { in: ['PAID', 'PARTIAL'] },
      },
      _sum: {
        total: true,
      },
    });

    return {
      ...customer,
      stats: {
        totalSales,
        totalRevenue: Number(totalRevenue._sum.total || 0),
        avgTicket: totalSales > 0 ? Number(totalRevenue._sum.total || 0) / totalSales : 0,
      },
    };
  }

  async deleteCustomer(id: string, organizationId: string) {
    const customer = await this.prisma.customer.findFirst({
      where: { id, organizationId },
    });

    if (!customer) {
      throw new AppError('Cliente no encontrado', 404);
    }

    // Soft delete
    return this.prisma.customer.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // ============================================
  // LEADS
  // ============================================

  async createLead(data: CreateLeadDTO) {
    return this.prisma.lead.create({
      data: {
        organizationId: data.organizationId,
        customerId: data.customerId,
        source: data.source,
        status: data.status || 'NEW',
        priority: data.priority || 'MEDIUM',
        contactName: data.contactName,
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone,
        companyName: data.companyName,
        estimatedValue: data.estimatedValue ? new Prisma.Decimal(data.estimatedValue) : null,
        notes: data.notes,
        assignedToId: data.assignedToId,
      },
      include: {
        customer: true,
        assignedTo: true,
      },
    });
  }

  async updateLead(id: string, organizationId: string, data: Partial<CreateLeadDTO>) {
    const lead = await this.prisma.lead.findFirst({
      where: { id, organizationId },
    });

    if (!lead) {
      throw new AppError('Lead no encontrado', 404);
    }

    return this.prisma.lead.update({
      where: { id },
      data: {
        customerId: data.customerId,
        source: data.source,
        status: data.status,
        priority: data.priority,
        contactName: data.contactName,
        contactEmail: data.contactEmail,
        contactPhone: data.contactPhone,
        companyName: data.companyName,
        estimatedValue: data.estimatedValue ? new Prisma.Decimal(data.estimatedValue) : undefined,
        notes: data.notes,
        assignedToId: data.assignedToId,
      },
      include: {
        customer: true,
        assignedTo: true,
      },
    });
  }

  async getLeads(organizationId: string, filters?: {
    status?: LeadStatus;
    priority?: Priority;
    assignedToId?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const page = filters?.page || 1;
    const limit = filters?.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = { organizationId };

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.priority) {
      where.priority = filters.priority;
    }

    if (filters?.assignedToId) {
      where.assignedToId = filters.assignedToId;
    }

    if (filters?.search) {
      where.OR = [
        { contactName: { contains: filters.search, mode: 'insensitive' } },
        { contactEmail: { contains: filters.search, mode: 'insensitive' } },
        { companyName: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    const [leads, total] = await Promise.all([
      this.prisma.lead.findMany({
        where,
        include: {
          customer: true,
          assignedTo: true,
        },
        orderBy: [
          { priority: 'desc' },
          { createdAt: 'desc' },
        ],
        skip,
        take: limit,
      }),
      this.prisma.lead.count({ where }),
    ]);

    return {
      data: leads,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getLeadById(id: string, organizationId: string) {
    const lead = await this.prisma.lead.findFirst({
      where: { id, organizationId },
      include: {
        customer: true,
        assignedTo: true,
      },
    });

    if (!lead) {
      throw new AppError('Lead no encontrado', 404);
    }

    return lead;
  }

  async convertLeadToCustomer(leadId: string, organizationId: string) {
    return this.prisma.$transaction(async (tx) => {
      const lead = await tx.lead.findFirst({
        where: { id: leadId, organizationId },
      });

      if (!lead) {
        throw new AppError('Lead no encontrado', 404);
      }

      if (lead.customerId) {
        throw new AppError('Este lead ya está asociado a un cliente', 400);
      }

      // Crear cliente desde el lead
      const customer = await tx.customer.create({
        data: {
          organizationId,
          type: lead.companyName ? 'BUSINESS' : 'INDIVIDUAL',
          firstName: !lead.companyName ? lead.contactName.split(' ')[0] : undefined,
          lastName: !lead.companyName ? lead.contactName.split(' ').slice(1).join(' ') : undefined,
          companyName: lead.companyName,
          email: lead.contactEmail,
          phone: lead.contactPhone,
        },
      });

      // Actualizar lead
      await tx.lead.update({
        where: { id: leadId },
        data: {
          customerId: customer.id,
          status: 'WON',
          convertedAt: new Date(),
        },
      });

      return customer;
    });
  }

  async getLeadsPipeline(organizationId: string) {
    const leads = await this.prisma.lead.findMany({
      where: { organizationId },
      include: {
        customer: true,
        assignedTo: true,
      },
    });

    const pipeline = {
      NEW: [] as any[],
      CONTACTED: [] as any[],
      QUALIFIED: [] as any[],
      PROPOSAL: [] as any[],
      NEGOTIATION: [] as any[],
      WON: [] as any[],
      LOST: [] as any[],
    };

    leads.forEach(lead => {
      pipeline[lead.status].push(lead);
    });

    const totalValue = leads.reduce((sum, lead) => 
      sum + Number(lead.estimatedValue || 0), 0
    );

    return {
      pipeline,
      stats: {
        total: leads.length,
        totalValue,
        byStatus: {
          NEW: pipeline.NEW.length,
          CONTACTED: pipeline.CONTACTED.length,
          QUALIFIED: pipeline.QUALIFIED.length,
          PROPOSAL: pipeline.PROPOSAL.length,
          NEGOTIATION: pipeline.NEGOTIATION.length,
          WON: pipeline.WON.length,
          LOST: pipeline.LOST.length,
        },
      },
    };
  }
}
