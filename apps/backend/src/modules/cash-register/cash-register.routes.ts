import { Router } from 'express';
import { cashRegisterController } from './cash-register.controller.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { authorize } from '../../shared/middleware/role.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

// GET /api/cash-register - Listar cajas registradoras
router.get('/',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.getCashRegisters(req, res, next)
);

// GET /api/cash-register/:id - Ver detalle de caja
router.get('/:id',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.getCashRegisterById(req, res, next)
);

// GET /api/cash-register/:id/active-opening - Ver apertura activa
router.get('/:id/active-opening',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.getActiveOpening(req, res, next)
);

// POST /api/cash-register/open - Abrir caja
router.post('/open',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.openCashRegister(req, res, next)
);

// POST /api/cash-register/close - Cerrar caja
router.post('/close',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.closeCashRegister(req, res, next)
);

// POST /api/cash-register/movements - Crear movimiento de caja
router.post('/movements',
  authorize(['ADMIN', 'MANAGER', 'CASHIER']),
  (req, res, next) => cashRegisterController.createMovement(req, res, next)
);

// GET /api/cash-register/:id/movements - Listar movimientos de caja
router.get('/:id/movements',
  authorize(['ADMIN', 'MANAGER', 'CASHIER', 'ACCOUNTANT']),
  (req, res, next) => cashRegisterController.getMovements(req, res, next)
);

// GET /api/cash-register/:id/report - Reporte de cajero
router.get('/:id/report',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => cashRegisterController.getCashierReport(req, res, next)
);

export default router;
