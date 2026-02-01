import { PrismaClient, Prisma, LeadStatus, Priority } from '@prisma/client';
import { AppError } from '../../shared/utils/errors.js';
import { ServiceLogger } from '../../shared/utils/service-logger.js';
import { logger } from '../../shared/utils/logger.js';
import {
  CreateLeadDTO,
  UpdateLeadDTO,
  UpdateLeadStatusDTO,
  UpdateLeadPriorityDTO,
  ConvertLeadToCustomerDTO,
  LeadFiltersDTO,
  LeadMetricsDTO,
  LeadPipelineDTO,
} from './leads.types.js';

export class LeadsService {
  private serviceLogger = new ServiceLogger('LeadsService');

  constructor(private prisma: PrismaClient) {}

  /**
   * Crear un nuevo lead
   */
  async createLead(data: CreateLeadDTO) {
    try {
      // Validar que el contacto sea válido
      if (!data.contactName || !data.contactEmail) {
        throw new AppError(400, 'El nombre y email del contacto son requeridos');
      }

      // Si tiene customerId, validar que exista
      if (data.customerId) {
        const customer = await this.prisma.customer.findUnique({
          where: { id: data.customerId },
        });
        if (!customer) {
          throw new AppError(404, 'El cliente no existe');
        }
      }

      const lead = await this.prisma.lead.create({
        data: {
          organizationId: data.organizationId,
          source: data.source,
          status: LeadStatus.NEW,
          priority: Priority.MEDIUM,
          contactName: data.contactName,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone,
          companyName: data.companyName,
          customerId: data.customerId,
          estimatedValue: data.estimatedValue ? new Prisma.Decimal(data.estimatedValue) : null,
          notes: data.notes,
        },
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      this.serviceLogger.logCreate('Lead', data, lead);
      return lead;
    } catch (error) {
      this.serviceLogger.logError('createLead', error as Error, { data });
      throw error;
    }
  }

  /**
   * Obtener todos los leads
   */
  async getAllLeads(filters: LeadFiltersDTO) {
    try {
      const {
        organizationId,
        status,
        priority,
        source,
        assignedToId,
        customerId,
        skip = 0,
        take = 20,
      } = filters;

      const where: Prisma.LeadWhereInput = {
        organizationId,
        status: status ? (status as LeadStatus) : undefined,
        priority: priority ? (priority as Priority) : undefined,
        source: source ? { contains: source, mode: 'insensitive' } : undefined,
        assignedToId: assignedToId,
        customerId: customerId,
        deletedAt: null,
      };

      // Remover undefined del where
      Object.keys(where).forEach((key) => {
        if (where[key as keyof typeof where] === undefined) {
          delete where[key as keyof typeof where];
        }
      });

      const [leads, total] = await Promise.all([
        this.prisma.lead.findMany({
          where,
          skip,
          take,
          orderBy: { createdAt: 'desc' },
          include: {
            customer: true,
            assignedTo: {
              select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        }),
        this.prisma.lead.count({ where }),
      ]);

      this.serviceLogger.logQuery('getAllLeads', filters, total);

      return {
        data: leads,
        pagination: {
          total,
          skip,
          take,
          pages: Math.ceil(total / take),
        },
      };
    } catch (error) {
      this.serviceLogger.logError('getAllLeads', error as Error, { filters });
      throw error;
    }
  }

  /**
   * Obtener un lead por ID
   */
  async getLeadById(leadId: string, organizationId: string) {
    try {
      const lead = await this.prisma.lead.findFirst({
        where: { 
          id: leadId,
          organizationId,
        },
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      if (!lead) {
        throw new AppError(404, 'El lead no existe');
      }

      return lead;
    } catch (error) {
      this.serviceLogger.logError('getLeadById', error as Error, { leadId, organizationId });
      throw error;
    }
  }

  /**
   * Actualizar un lead
   */
  async updateLead(leadId: string, data: UpdateLeadDTO, organizationId: string) {
    try {
      const lead = await this.getLeadById(leadId, organizationId);

      // Si cambia el customer, validar que exista
      if (data.customerId && data.customerId !== lead.customerId) {
        const customer = await this.prisma.customer.findUnique({
          where: { id: data.customerId },
        });
        if (!customer) {
          throw new AppError(404, 'El cliente no existe');
        }
      }

      const updated = await this.prisma.lead.update({
        where: { id: leadId },
        data: {
          contactName: data.contactName,
          contactEmail: data.contactEmail,
          contactPhone: data.contactPhone,
          companyName: data.companyName,
          customerId: data.customerId,
          estimatedValue: data.estimatedValue ? new Prisma.Decimal(data.estimatedValue) : undefined,
          notes: data.notes,
          priority: data.priority ? (data.priority as Priority) : undefined,
        },
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      this.serviceLogger.logUpdate('Lead', leadId, data);
      return updated;
    } catch (error) {
      this.serviceLogger.logError('updateLead', error as Error, { leadId, data });
      throw error;
    }
  }

  /**
   * Cambiar estado del lead
   */
  async updateLeadStatus(leadId: string, data: UpdateLeadStatusDTO, organizationId: string) {
    try {
      const lead = await this.getLeadById(leadId, organizationId);
      const newStatus = data.status as LeadStatus;

      // Si cambia a WON, actualizar convertedAt
      const updateData: Prisma.LeadUpdateInput = {
        status: newStatus,
      };

      if (newStatus === LeadStatus.WON && !lead.convertedAt) {
        updateData.convertedAt = new Date();
      }

      const updated = await this.prisma.lead.update({
        where: { id: leadId },
        data: updateData,
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      logger.info(`Lead status updated to ${newStatus}`, { leadId });
      this.serviceLogger.logUpdate('Lead Status', leadId, { status: newStatus });
      return updated;
    } catch (error) {
      this.serviceLogger.logError('updateLeadStatus', error as Error, { leadId, status: data.status });
      throw error;
    }
  }

  /**
   * Cambiar prioridad del lead
   */
  async updateLeadPriority(leadId: string, data: UpdateLeadPriorityDTO, organizationId: string) {
    try {
      await this.getLeadById(leadId, organizationId);

      const updated = await this.prisma.lead.update({
        where: { id: leadId },
        data: {
          priority: data.priority as Priority,
        },
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      this.serviceLogger.logUpdate('Lead Priority', leadId, { priority: data.priority });
      return updated;
    } catch (error) {
      this.serviceLogger.logError('updateLeadPriority', error as Error, { leadId, priority: data.priority });
      throw error;
    }
  }

  /**
   * Asignar lead a un usuario
   */
  async assignLead(leadId: string, userId: string, organizationId: string) {
    try {
      await this.getLeadById(leadId, organizationId);

      // Validar que el usuario existe
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });

      if (!user) {
        throw new AppError(404, 'El usuario no existe');
      }

      const updated = await this.prisma.lead.update({
        where: { id: leadId },
        data: {
          assignedToId: userId,
        },
        include: {
          customer: true,
          assignedTo: {
            select: {
              id: true,
              email: true,
              firstName: true,
              lastName: true,
            },
          },
        },
      });

      logger.info(`Lead assigned to user`, { leadId, userId, assignedTo: user.email });
      this.serviceLogger.logUpdate('Lead Assignment', leadId, { assignedToId: userId });
      return updated;
    } catch (error) {
      this.serviceLogger.logError('assignLead', error as Error, { leadId, userId });
      throw error;
    }
  }

  /**
   * Convertir lead a cliente
   */
  async convertLeadToCustomer(leadId: string, data: ConvertLeadToCustomerDTO, organizationId: string) {
    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const lead = await tx.lead.findFirst({
          where: {
            id: leadId,
            organizationId,
          },
        });

        if (!lead) {
          throw new AppError(404, 'El lead no existe');
        }

        if (lead.customerId) {
          throw new AppError(400, 'Este lead ya está asociado a un cliente');
        }

        // Crear el cliente
        const customer = await tx.customer.create({
          data: {
            organizationId: lead.organizationId,
            type: data.type,
            firstName: data.firstName,
            lastName: data.lastName,
            companyName: data.companyName,
            taxId: data.taxId,
            email: lead.contactEmail,
            phone: data.phone,
            mobile: data.mobile,
            address: data.address,
            city: data.city,
            state: data.state,
            zipCode: data.zipCode,
            country: 'MX',
          },
        });

        // Actualizar el lead con el cliente
        const updatedLead = await tx.lead.update({
          where: { id: leadId },
          data: {
            customerId: customer.id,
            status: LeadStatus.WON,
            convertedAt: new Date(),
          },
        });

        return {
          lead: updatedLead,
          customer,
        };
      });

      logger.info('Lead converted to customer', { leadId, customerId: result.customer.id });
      this.serviceLogger.logCreate('Customer from Lead', data, result.customer);
      return result;
    } catch (error) {
      this.serviceLogger.logError('convertLeadToCustomer', error as Error, { leadId });
      throw error;
    }
  }

  /**
   * Eliminar un lead (soft delete)
   */
  async deleteLead(leadId: string, organizationId: string) {
    try {
      await this.getLeadById(leadId, organizationId);

      const deleted = await this.prisma.lead.update({
        where: { id: leadId },
        data: { deletedAt: new Date() },
      });

      logger.info('Lead soft deleted', { leadId });
      this.serviceLogger.logDelete('Lead', leadId);
      return deleted;
    } catch (error) {
      this.serviceLogger.logError('deleteLead', error as Error, { leadId });
      throw error;
    }
  }

  /**
   * Obtener pipeline de leads
   */
  async getLeadsPipeline(organizationId: string): Promise<LeadPipelineDTO[]> {
    const statuses = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'];

    const pipeline = await Promise.all(
      statuses.map(async (status) => {
        const leads = await this.prisma.lead.findMany({
          where: {
            organizationId,
            status: status as LeadStatus,
            deletedAt: null,
          },
        });

        const totalValue = leads.reduce((sum, lead) => {
          return sum + (lead.estimatedValue ? Number(lead.estimatedValue) : 0);
        }, 0);

        return {
          status,
          count: leads.length,
          totalValue,
          avgValue: leads.length > 0 ? totalValue / leads.length : 0,
        };
      })
    );

    return pipeline;
  }

  /**
   * Obtener métricas de leads
   */
  async getLeadsMetrics(organizationId: string): Promise<LeadMetricsDTO> {
    const leads = await this.prisma.lead.findMany({
      where: { 
        organizationId,
        deletedAt: null,
      },
    });

    const wonLeads = leads.filter((l) => l.status === LeadStatus.WON);
    const lostLeads = leads.filter((l) => l.status === LeadStatus.LOST);
    const newLeads = leads.filter((l) => l.status === LeadStatus.NEW);

    const totalValue = leads.reduce((sum, lead) => {
      return sum + (lead.estimatedValue ? Number(lead.estimatedValue) : 0);
    }, 0);

    const conversionRate = leads.length > 0 ? (wonLeads.length / leads.length) * 100 : 0;

    // Calcular tiempo promedio de conversión
    const convertedLeads = wonLeads.filter((l) => l.createdAt && l.convertedAt);
    const avgTimeToConversion =
      convertedLeads.length > 0
        ? convertedLeads.reduce((sum, lead) => {
            const time = lead.convertedAt!.getTime() - lead.createdAt.getTime();
            return sum + time;
          }, 0) / convertedLeads.length
        : 0;

    const pipeline = await this.getLeadsPipeline(organizationId);

    return {
      totalLeads: leads.length,
      newLeads: newLeads.length,
      wonLeads: wonLeads.length,
      lostLeads: lostLeads.length,
      conversionRate,
      avgTimeToConversion,
      totalValue,
      avgValue: leads.length > 0 ? totalValue / leads.length : 0,
      pipeline,
    };
  }

  /**
   * Buscar leads
   */
  async searchLeads(organizationId: string, query: string) {
    return this.prisma.lead.findMany({
      where: {
        organizationId,
        deletedAt: null,
        OR: [
          { contactName: { contains: query, mode: 'insensitive' } },
          { contactEmail: { contains: query, mode: 'insensitive' } },
          { companyName: { contains: query, mode: 'insensitive' } },
          { contactPhone: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        customer: true,
        assignedTo: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      take: 20,
    });
  }
}
