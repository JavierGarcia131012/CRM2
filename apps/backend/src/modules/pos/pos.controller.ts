import { Response, NextFunction } from 'express';
import { POSService } from './pos.service.js';
import { AuthRequest } from '../../shared/middleware/auth.middleware.js';
import { successResponse, paginatedResponse } from '../../shared/utils/response.js';

export class POSController {
  private posService = new POSService();

  createSale = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const sale = await this.posService.createSale(req.user!.organizationId, req.user!.id, req.body);
      successResponse(res, sale, 'Venta registrada exitosamente', 201);
    } catch (error) {
      next(error);
    }
  };

  getSales = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { startDate, endDate, customerId, sellerId, page, limit } = req.query;
      const result = await this.posService.getSales(req.user!.organizationId, {
        startDate: startDate ? new Date(startDate as string) : undefined,
        endDate: endDate ? new Date(endDate as string) : undefined,
        customerId: customerId as string,
        sellerId: sellerId as string,
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
      });
      paginatedResponse(res, result.data, result.pagination.total, result.pagination.page, result.pagination.limit);
    } catch (error) {
      next(error);
    }
  };

  getSale = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const sale = await this.posService.getSale(req.params.id, req.user!.organizationId);
      successResponse(res, sale);
    } catch (error) {
      next(error);
    }
  };
}
