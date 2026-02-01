import { Router } from 'express';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { authorize } from '../../shared/middleware/role.middleware.js';
import { leadsController } from './leads.controller.js';

export const leadsRouter = Router();

// Roles permitidos para acceder a leads
const leadsRoles = ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'SALES', 'SELLER'];

// Rutas específicas (deben ir primero para no ser capturadas por :id)
leadsRouter.get('/pipeline/view', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.getLeadsPipeline(req, res, next)
);

leadsRouter.get('/metrics/view', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.getLeadsMetrics(req, res, next)
);

leadsRouter.get('/search/:query', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.searchLeads(req, res, next)
);

// Rutas generales (van después de las específicas)
leadsRouter.get('/', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.getAllLeads(req, res, next)
);

leadsRouter.post('/', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.createLead(req, res, next)
);

// Rutas por ID (van al final)
leadsRouter.get('/:id', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.getLeadById(req, res, next)
);

leadsRouter.put('/:id', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.updateLead(req, res, next)
);

leadsRouter.put('/:id/status', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.updateLeadStatus(req, res, next)
);

leadsRouter.put('/:id/priority', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.updateLeadPriority(req, res, next)
);

leadsRouter.put('/:id/assign', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.assignLead(req, res, next)
);

leadsRouter.post('/:id/convert', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.convertLeadToCustomer(req, res, next)
);

leadsRouter.delete('/:id', authenticate, authorize(leadsRoles), (req, res, next) =>
  leadsController.deleteLead(req, res, next)
);
