import { Request, Response, NextFunction } from 'express';
import { LeadsService } from './leads.service.js';
import { z } from 'zod';
import { getPrisma } from '../../shared/config/prisma.js';

const prisma = getPrisma();
const leadsService = new LeadsService(prisma);

// Schemas de validación
const createLeadSchema = z.object({
  source: z.string().min(1, 'La fuente es requerida'),
  contactName: z.string().min(1, 'El nombre del contacto es requerido'),
  contactEmail: z.string().email('Email inválido'),
  contactPhone: z.string().optional(),
  companyName: z.string().optional(),
  customerId: z.string().optional(),
  estimatedValue: z.number().positive().optional(),
  notes: z.string().optional(),
});

const updateLeadSchema = z.object({
  contactName: z.string().optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().optional(),
  companyName: z.string().optional(),
  customerId: z.string().optional(),
  estimatedValue: z.number().positive().optional(),
  notes: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']).optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST']),
});

const updatePrioritySchema = z.object({
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH']),
});

const convertLeadSchema = z.object({
  type: z.enum(['INDIVIDUAL', 'BUSINESS']),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  companyName: z.string().optional(),
  taxId: z.string().optional(),
  phone: z.string().optional(),
  mobile: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
});

export class LeadsController {
  /**
   * GET /leads - Obtener todos los leads
   */
  async getAllLeads(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, priority, source, assignedToId, customerId, skip, take } = req.query;
      const organizationId = (req as any).user?.organizationId;

      const result = await leadsService.getAllLeads({
        organizationId,
        status: status as string,
        priority: priority as string,
        source: source as string,
        assignedToId: assignedToId as string,
        customerId: customerId ? (customerId as string) : undefined,
        skip: skip ? parseInt(skip as string) : 0,
        take: take ? parseInt(take as string) : 20,
      });

      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /leads - Crear un nuevo lead
   */
  async createLead(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = createLeadSchema.parse(req.body);

      const lead = await leadsService.createLead({
        ...validated,
        organizationId: (req as any).user.organizationId,
      });

      res.status(201).json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /leads/:id - Obtener un lead por ID
   */
  async getLeadById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;

      const lead = await leadsService.getLeadById(id, organizationId);

      res.json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /leads/:id - Actualizar un lead
   */
  async updateLead(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;
      const validated = updateLeadSchema.parse(req.body);

      const lead = await leadsService.updateLead(id, validated, organizationId);

      res.json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /leads/:id/status - Cambiar estado del lead
   */
  async updateLeadStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;
      const validated = updateStatusSchema.parse(req.body);

      const lead = await leadsService.updateLeadStatus(id, validated, organizationId);

      res.json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /leads/:id/priority - Cambiar prioridad del lead
   */
  async updateLeadPriority(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;
      const validated = updatePrioritySchema.parse(req.body);

      const lead = await leadsService.updateLeadPriority(id, validated, organizationId);

      res.json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /leads/:id/assign - Asignar lead a un usuario
   */
  async assignLead(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;
      const { userId } = req.body;

      if (!userId) {
        res.status(400).json({ error: 'El userId es requerido' });
        return;
      }

      const lead = await leadsService.assignLead(id, userId, organizationId);

      res.json(lead);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /leads/:id/convert - Convertir lead a cliente
   */
  async convertLeadToCustomer(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;
      const validated = convertLeadSchema.parse(req.body);

      const result = await leadsService.convertLeadToCustomer(id, validated, organizationId);

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /leads/:id - Eliminar un lead
   */
  async deleteLead(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params as { id: string };
      const organizationId = (req as any).user?.organizationId;

      await leadsService.deleteLead(id, organizationId);

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /leads/pipeline/view - Obtener pipeline de leads
   */
  async getLeadsPipeline(req: Request, res: Response, next: NextFunction) {
    try {
      const pipeline = await leadsService.getLeadsPipeline((req as any).user.organizationId);

      res.json({ pipeline });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /leads/metrics/view - Obtener métricas de leads
   */
  async getLeadsMetrics(req: Request, res: Response, next: NextFunction) {
    try {
      const metrics = await leadsService.getLeadsMetrics((req as any).user.organizationId);

      res.json(metrics);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /leads/search/:query - Buscar leads
   */
  async searchLeads(req: Request, res: Response, next: NextFunction) {
    try {
      const { query } = req.params as { query: string };

      const results = await leadsService.searchLeads((req as any).user.organizationId, query);

      res.json(results);
    } catch (error) {
      next(error);
    }
  }
}

export const leadsController = new LeadsController();
