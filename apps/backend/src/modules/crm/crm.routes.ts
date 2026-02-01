import { Router } from 'express';
import { crmController } from './crm.controller.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { authorize } from '../../shared/middleware/role.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

// ============================================
// CUSTOMERS (CLIENTES)
// ============================================

// POST /api/crm/customers - Crear cliente
router.post('/customers',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.createCustomer(req, res, next)
);

// GET /api/crm/customers - Listar clientes
router.get('/customers',
  authorize(['ADMIN', 'MANAGER', 'SALES', 'CASHIER']),
  (req, res, next) => crmController.getCustomers(req, res, next)
);

// GET /api/crm/customers/:id - Ver detalle de cliente
router.get('/customers/:id',
  authorize(['ADMIN', 'MANAGER', 'SALES', 'CASHIER']),
  (req, res, next) => crmController.getCustomerById(req, res, next)
);

// PUT /api/crm/customers/:id - Actualizar cliente
router.put('/customers/:id',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.updateCustomer(req, res, next)
);

// DELETE /api/crm/customers/:id - Eliminar cliente
router.delete('/customers/:id',
  authorize(['ADMIN', 'MANAGER']),
  (req, res, next) => crmController.deleteCustomer(req, res, next)
);

// ============================================
// LEADS
// ============================================

// POST /api/crm/leads - Crear lead
router.post('/leads',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.createLead(req, res, next)
);

// GET /api/crm/leads - Listar leads
router.get('/leads',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.getLeads(req, res, next)
);

// GET /api/crm/leads/pipeline - Ver pipeline de leads
router.get('/leads/pipeline',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.getLeadsPipeline(req, res, next)
);

// GET /api/crm/leads/:id - Ver detalle de lead
router.get('/leads/:id',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.getLeadById(req, res, next)
);

// PUT /api/crm/leads/:id - Actualizar lead
router.put('/leads/:id',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.updateLead(req, res, next)
);

// POST /api/crm/leads/:id/convert - Convertir lead a cliente
router.post('/leads/:id/convert',
  authorize(['ADMIN', 'MANAGER', 'SALES']),
  (req, res, next) => crmController.convertLeadToCustomer(req, res, next)
);

export default router;
