import { Request, Response, NextFunction } from 'express';
import { CRMService } from './crm.service.js';
import { AppError } from '../../shared/utils/errors.js';
import { z } from 'zod';
import { getPrisma } from '../../shared/config/prisma.js';

const prisma = getPrisma();
const crmService = new CRMService(prisma);

const createCustomerSchema = z.object({
  type: z.enum(['INDIVIDUAL', 'BUSINESS']),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  companyName: z.string().optional(),
  taxId: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  mobile: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  country: z.string().optional(),
  creditLimit: z.number().min(0).optional(),
  notes: z.string().optional(),
});

const createLeadSchema = z.object({
  customerId: z.string().uuid().optional(),
  source: z.string().min(1),
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST']).optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  contactName: z.string().min(1),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  companyName: z.string().optional(),
  estimatedValue: z.number().min(0).optional(),
  notes: z.string().optional(),
  assignedToId: z.string().uuid().optional(),
});

export class CRMController {
  // ============================================
  // CUSTOMERS
  // ============================================

  async createCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = createCustomerSchema.parse(req.body);
      
      const customer = await crmService.createCustomer({
        ...validated,
        organizationId: req.user!.organizationId,
      });

      res.status(201).json({
        success: true,
        message: 'Cliente creado exitosamente',
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCustomers(req: Request, res: Response, next: NextFunction) {
    try {
      const { search, type, page, limit } = req.query;

      const result = await crmService.getCustomers(req.user!.organizationId, {
        search: search as string,
        type: type as any,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCustomerById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const customer = await crmService.getCustomerById(id, req.user!.organizationId);

      res.json({
        success: true,
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const validated = createCustomerSchema.partial().parse(req.body);
      
      const customer = await crmService.updateCustomer(
        id,
        req.user!.organizationId,
        validated
      );

      res.json({
        success: true,
        message: 'Cliente actualizado exitosamente',
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await crmService.deleteCustomer(id, req.user!.organizationId);

      res.json({
        success: true,
        message: 'Cliente eliminado exitosamente',
      });
    } catch (error) {
      next(error);
    }
  }

  // ============================================
  // LEADS
  // ============================================

  async createLead(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = createLeadSchema.parse(req.body);
      
      const lead = await crmService.createLead({
        ...validated,
        organizationId: req.user!.organizationId,
      });

      res.status(201).json({
        success: true,
        message: 'Lead creado exitosamente',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  async getLeads(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, priority, assignedToId, search, page, limit } = req.query;

      const result = await crmService.getLeads(req.user!.organizationId, {
        status: status as any,
        priority: priority as any,
        assignedToId: assignedToId as string,
        search: search as string,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getLeadById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const lead = await crmService.getLeadById(id, req.user!.organizationId);

      res.json({
        success: true,
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLead(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const validated = createLeadSchema.partial().parse(req.body);
      
      const lead = await crmService.updateLead(
        id,
        req.user!.organizationId,
        validated
      );

      res.json({
        success: true,
        message: 'Lead actualizado exitosamente',
        data: lead,
      });
    } catch (error) {
      next(error);
    }
  }

  async convertLeadToCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      
      const customer = await crmService.convertLeadToCustomer(
        id,
        req.user!.organizationId
      );

      res.json({
        success: true,
        message: 'Lead convertido a cliente exitosamente',
        data: customer,
      });
    } catch (error) {
      next(error);
    }
  }

  async getLeadsPipeline(req: Request, res: Response, next: NextFunction) {
    try {
      const pipeline = await crmService.getLeadsPipeline(req.user!.organizationId);

      res.json({
        success: true,
        data: pipeline,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const crmController = new CRMController();
