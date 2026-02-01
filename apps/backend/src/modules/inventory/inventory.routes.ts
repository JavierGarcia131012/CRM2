import { Router } from 'express';
import { InventoryController } from './inventory.controller.js';
import { validate } from '../../shared/middleware/validation.middleware.js';
import { authenticate, authorize } from '../../shared/middleware/auth.middleware.js';
import { CreateProductSchema, UpdateProductSchema, AdjustStockSchema } from './inventory.types.js';

const router = Router();
const inventoryController = new InventoryController();

router.use(authenticate);

router.post('/products', authorize('ADMIN', 'MANAGER'), validate(CreateProductSchema), inventoryController.createProduct);
router.get('/products', inventoryController.getProducts);
router.get('/products/low-stock', inventoryController.getLowStockProducts);
router.get('/products/:id', inventoryController.getProduct);
router.put('/products/:id', authorize('ADMIN', 'MANAGER'), validate(UpdateProductSchema), inventoryController.updateProduct);
router.delete('/products/:id', authorize('ADMIN'), inventoryController.deleteProduct);
router.post('/products/:id/adjust-stock', authorize('ADMIN', 'MANAGER'), validate(AdjustStockSchema), inventoryController.adjustStock);
router.get('/products/:id/movements', inventoryController.getStockMovements);

export default router;
