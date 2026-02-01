import { Request, Response, NextFunction } from 'express';
import { CashRegisterService } from './cash-register.service.js';
import { AppError } from '../../shared/utils/errors.js';
import { z } from 'zod';
import { getPrisma } from '../../shared/config/prisma.js';

const prisma = getPrisma();
const cashRegisterService = new CashRegisterService(prisma);

const openCashRegisterSchema = z.object({
  cashRegisterId: z.string().uuid(),
  openingBalance: z.number().min(0),
  notes: z.string().optional(),
});

const closeCashRegisterSchema = z.object({
  openingId: z.string().uuid(),
  closingBalance: z.number().min(0),
  notes: z.string().optional(),
});

const createMovementSchema = z.object({
  cashRegisterId: z.string().uuid(),
  type: z.enum(['INCOME', 'EXPENSE', 'WITHDRAWAL', 'DEPOSIT', 'ADJUSTMENT']),
  amount: z.number().positive(),
  concept: z.string().min(1),
  reference: z.string().optional(),
  notes: z.string().optional(),
});

export class CashRegisterController {
  async getCashRegisters(req: Request, res: Response, next: NextFunction) {
    try {
      const cashRegisters = await cashRegisterService.getCashRegisters(req.user!.organizationId);

      res.json({
        success: true,
        data: cashRegisters,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCashRegisterById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const cashRegister = await cashRegisterService.getCashRegisterById(
        id,
        req.user!.organizationId
      );

      res.json({
        success: true,
        data: cashRegister,
      });
    } catch (error) {
      next(error);
    }
  }

  async openCashRegister(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = openCashRegisterSchema.parse(req.body);
      
      const opening = await cashRegisterService.openCashRegister({
        ...validated,
        organizationId: req.user!.organizationId,
        openedById: req.user!.id,
      });

      res.status(201).json({
        success: true,
        message: 'Caja abierta exitosamente',
        data: opening,
      });
    } catch (error) {
      next(error);
    }
  }

  async closeCashRegister(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = closeCashRegisterSchema.parse(req.body);
      
      const closing = await cashRegisterService.closeCashRegister({
        ...validated,
        closedById: req.user!.id,
      });

      res.json({
        success: true,
        message: 'Caja cerrada exitosamente',
        data: closing,
      });
    } catch (error) {
      next(error);
    }
  }

  async getActiveOpening(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const opening = await cashRegisterService.getActiveOpening(
        id,
        req.user!.organizationId
      );

      if (!opening) {
        return res.json({
          success: true,
          data: null,
          message: 'No hay apertura activa',
        });
      }

      res.json({
        success: true,
        data: opening,
      });
    } catch (error) {
      next(error);
    }
  }

  async createMovement(req: Request, res: Response, next: NextFunction) {
    try {
      const validated = createMovementSchema.parse(req.body);
      
      const movement = await cashRegisterService.createCashMovement({
        ...validated,
        organizationId: req.user!.organizationId,
      });

      res.status(201).json({
        success: true,
        message: 'Movimiento registrado exitosamente',
        data: movement,
      });
    } catch (error) {
      next(error);
    }
  }

  async getMovements(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { startDate, endDate, type, page, limit } = req.query;

      const result = await cashRegisterService.getCashMovements(
        id,
        req.user!.organizationId,
        {
          startDate: startDate ? new Date(startDate as string) : undefined,
          endDate: endDate ? new Date(endDate as string) : undefined,
          type: type as any,
          page: page ? parseInt(page as string) : undefined,
          limit: limit ? parseInt(limit as string) : undefined,
        }
      );

      res.json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCashierReport(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { date } = req.query;

      const reportDate = date ? new Date(date as string) : new Date();

      const report = await cashRegisterService.getCashierReport(
        id,
        req.user!.organizationId,
        reportDate
      );

      res.json({
        success: true,
        data: report,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const cashRegisterController = new CashRegisterController();
