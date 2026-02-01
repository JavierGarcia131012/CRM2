import { Response, NextFunction } from 'express';
import { InventoryService } from './inventory.service.js';
import { AuthRequest } from '../../shared/middleware/auth.middleware.js';
import { successResponse, paginatedResponse } from '../../shared/utils/response.js';

export class InventoryController {
  private inventoryService = new InventoryService();

  createProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.createProduct(req.user!.organizationId, req.body);
      successResponse(res, product, 'Producto creado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  };

  getProducts = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { search, category, page, limit } = req.query;
      const result = await this.inventoryService.getProducts(req.user!.organizationId, {
        search: search as string,
        category: category as string,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });
      paginatedResponse(res, result.data, result.pagination.total, result.pagination.page, result.pagination.limit);
    } catch (error) {
      next(error);
    }
  };

  getProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.getProduct(req.params.id, req.user!.organizationId);
      successResponse(res, product);
    } catch (error) {
      next(error);
    }
  };

  updateProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.updateProduct(req.params.id, req.user!.organizationId, req.body);
      successResponse(res, product, 'Producto actualizado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  deleteProduct = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      await this.inventoryService.deleteProduct(req.params.id, req.user!.organizationId);
      successResponse(res, null, 'Producto eliminado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  adjustStock = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const product = await this.inventoryService.adjustStock(req.params.id, req.user!.organizationId, req.body);
      successResponse(res, product, 'Stock ajustado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  getStockMovements = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const movements = await this.inventoryService.getStockMovements(req.params.id, req.user!.organizationId);
      successResponse(res, movements);
    } catch (error) {
      next(error);
    }
  };

  getLowStockProducts = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const products = await this.inventoryService.getLowStockProducts(req.user!.organizationId);
      successResponse(res, products);
    } catch (error) {
      next(error);
    }
  };
}
