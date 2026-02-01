import { Router } from 'express';
import { posController } from './pos.controller.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { authorize } from '../../shared/middleware/role.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

// POST /api/pos/sales - Crear venta
router.post('/sales', 
  authorize(['ADMIN', 'MANAGER', 'CASHIER', 'SALES']),
  (req, res, next) => posController.createSale(req, res, next)
);

// GET /api/pos/sales - Listar ventas
router.get('/sales',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT', 'CASHIER', 'SALES']),
  (req, res, next) => posController.getSales(req, res, next)
);

// GET /api/pos/sales/:id - Ver detalle de venta
router.get('/sales/:id',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT', 'CASHIER', 'SALES']),
  (req, res, next) => posController.getSaleById(req, res, next)
);

// GET /api/pos/dashboard - Dashboard de ventas
router.get('/dashboard',
  authorize(['ADMIN', 'MANAGER']),
  (req, res, next) => posController.getDashboard(req, res, next)
);

export default router;
