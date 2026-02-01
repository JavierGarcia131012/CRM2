import { Router } from 'express';
import { accountingController } from './accounting.controller.js';
import { authenticate } from '../../shared/middleware/auth.middleware.js';
import { authorize } from '../../shared/middleware/role.middleware.js';

const router = Router();

// Todas las rutas requieren autenticación
router.use(authenticate);

// GET /api/accounting/accounts - Catálogo de cuentas
router.get('/accounts',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getAccounts(req, res, next)
);

// GET /api/accounting/accounts/:id - Ver detalle de cuenta
router.get('/accounts/:id',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getAccountById(req, res, next)
);

// POST /api/accounting/accounts/initialize - Inicializar catálogo de cuentas
router.post('/accounts/initialize',
  authorize(['ADMIN']),
  (req, res, next) => accountingController.initializeAccounts(req, res, next)
);

// GET /api/accounting/entries - Listar asientos contables
router.get('/entries',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getAccountingEntries(req, res, next)
);

// GET /api/accounting/entries/:id - Ver detalle de asiento
router.get('/entries/:id',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getEntryById(req, res, next)
);

// GET /api/accounting/income-statement - Estado de resultados
router.get('/income-statement',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getIncomeStatement(req, res, next)
);

// GET /api/accounting/balance-sheet - Balance general
router.get('/balance-sheet',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getBalanceSheet(req, res, next)
);

// GET /api/accounting/trial-balance - Balance de comprobación
router.get('/trial-balance',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getTrialBalance(req, res, next)
);

// GET /api/accounting/cash-flow - Flujo de caja
router.get('/cash-flow',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getCashFlow(req, res, next)
);

// GET /api/accounting/ratios - Ratios financieros
router.get('/ratios',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getRatios(req, res, next)
);

// GET /api/accounting/chart - Gráfico de cuentas
router.get('/chart',
  authorize(['ADMIN', 'MANAGER', 'ACCOUNTANT']),
  (req, res, next) => accountingController.getAccountChart(req, res, next)
);

// POST /api/accounting/entries - Crear asiento manual
router.post('/entries',
  authorize(['ADMIN', 'ACCOUNTANT']),
  (req, res, next) => accountingController.createJournalEntry(req, res, next)
);

export default router;
