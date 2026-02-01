import { Request, Response, NextFunction } from 'express';
import { AccountingService } from './accounting.service.js';
import { AppError } from '../../shared/utils/errors.js';
import { z } from 'zod';
import { getPrisma } from '../../shared/config/prisma.js';

const prisma = getPrisma();
const accountingService = new AccountingService(prisma);

const dateRangeSchema = z.object({
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
});

export class AccountingController {
  async getAccounts(req: Request, res: Response, next: NextFunction) {
    try {
      const accounts = await prisma.account.findMany({
        where: {
          organizationId: req.user!.organizationId,
          isActive: true,
        },
        orderBy: { code: 'asc' },
        include: {
          parent: true,
          children: true,
        },
      });

      res.json({
        success: true,
        data: accounts,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAccountById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      
      const account = await prisma.account.findFirst({
        where: {
          id,
          organizationId: req.user!.organizationId,
        },
        include: {
          parent: true,
          children: true,
          debitEntries: {
            include: {
              entry: true,
            },
            take: 50,
            orderBy: {
              entry: {
                date: 'desc',
              },
            },
          },
          creditEntries: {
            include: {
              entry: true,
            },
            take: 50,
            orderBy: {
              entry: {
                date: 'desc',
              },
            },
          },
        },
      });

      if (!account) {
        throw new AppError('Cuenta no encontrada', 404);
      }

      res.json({
        success: true,
        data: account,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAccountingEntries(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate, page = '1', limit = '50' } = req.query;
      const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

      const where: any = {
        organizationId: req.user!.organizationId,
      };

      if (startDate && endDate) {
        where.date = {
          gte: new Date(startDate as string),
          lte: new Date(endDate as string),
        };
      }

      const [entries, total] = await Promise.all([
        prisma.accountingEntry.findMany({
          where,
          include: {
            journalEntries: {
              include: {
                debitAccount: true,
                creditAccount: true,
              },
            },
          },
          orderBy: { date: 'desc' },
          skip,
          take: parseInt(limit as string),
        }),
        prisma.accountingEntry.count({ where }),
      ]);

      res.json({
        success: true,
        data: entries,
        pagination: {
          page: parseInt(page as string),
          limit: parseInt(limit as string),
          total,
          pages: Math.ceil(total / parseInt(limit as string)),
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async getEntryById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      
      const entry = await prisma.accountingEntry.findFirst({
        where: {
          id,
          organizationId: req.user!.organizationId,
        },
        include: {
          journalEntries: {
            include: {
              debitAccount: true,
              creditAccount: true,
            },
          },
          sale: {
            include: {
              customer: true,
              items: {
                include: {
                  product: true,
                },
              },
            },
          },
        },
      });

      if (!entry) {
        throw new AppError('Asiento contable no encontrado', 404);
      }

      res.json({
        success: true,
        data: entry,
      });
    } catch (error) {
      next(error);
    }
  }

  async getIncomeStatement(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        throw new AppError('Se requieren fechas de inicio y fin', 400);
      }

      const result = await accountingService.getIncomeStatement(
        req.user!.organizationId,
        new Date(startDate as string),
        new Date(endDate as string)
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getBalanceSheet(req: Request, res: Response, next: NextFunction) {
    try {
      const { asOfDate } = req.query;

      const date = asOfDate ? new Date(asOfDate as string) : new Date();

      const result = await accountingService.getBalanceSheet(
        req.user!.organizationId,
        date
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async initializeAccounts(req: Request, res: Response, next: NextFunction) {
    try {
      await prisma.$transaction(async (tx) => {
        await accountingService.createDefaultAccounts(tx, req.user!.organizationId);
      });

      res.json({
        success: true,
        message: 'Catálogo de cuentas inicializado exitosamente',
      });
    } catch (error) {
      next(error);
    }
  }

  async getCashFlow(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        throw new AppError('Se requieren fechas de inicio y fin', 400);
      }

      const result = await accountingService.getCashFlow(
        req.user!.organizationId,
        new Date(startDate as string),
        new Date(endDate as string)
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getTrialBalance(req: Request, res: Response, next: NextFunction) {
    try {
      const { asOfDate } = req.query;
      const date = asOfDate ? new Date(asOfDate as string) : new Date();

      const result = await accountingService.getTrialBalance(req.user!.organizationId, date);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getRatios(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate } = req.query;

      if (!startDate || !endDate) {
        throw new AppError('Se requieren fechas de inicio y fin', 400);
      }

      const result = await accountingService.getFinancialRatios(
        req.user!.organizationId,
        new Date(startDate as string),
        new Date(endDate as string)
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async createJournalEntry(req: Request, res: Response, next: NextFunction) {
    try {
      const { description, date, entries, reference, referenceType } = req.body;

      const validationSchema = z.object({
        description: z.string().min(1, 'La descripción es requerida'),
        date: z.string().datetime(),
        entries: z.array(z.object({
          debitAccountId: z.string().optional(),
          creditAccountId: z.string().optional(),
          amount: z.number().positive('El monto debe ser positivo'),
          memo: z.string().optional(),
        })).min(2, 'Se requieren mínimo 2 líneas'),
        reference: z.string().optional(),
        referenceType: z.string().optional(),
      });

      const validation = validationSchema.safeParse({
        description,
        date,
        entries,
        reference,
        referenceType,
      });

      if (!validation.success) {
        throw new AppError(validation.error.errors[0].message, 400);
      }

      // Validar que débitos = créditos
      const totalDebits = entries
        .filter((e: any) => e.debitAccountId)
        .reduce((sum: number, e: any) => sum + e.amount, 0);

      const totalCredits = entries
        .filter((e: any) => e.creditAccountId)
        .reduce((sum: number, e: any) => sum + e.amount, 0);

      if (Math.abs(totalDebits - totalCredits) > 0.01) {
        throw new AppError('Los débitos y créditos no son iguales', 400);
      }

      const result = await prisma.$transaction(async (tx) => {
        const entryNumber = await accountingService['generateEntryNumber'](
          tx,
          req.user!.organizationId
        );

        return await tx.accountingEntry.create({
          data: {
            organizationId: req.user!.organizationId,
            entryNumber,
            date: new Date(date),
            description,
            reference,
            referenceType,
            journalEntries: {
              create: entries.map((e: any) => ({
                debitAccountId: e.debitAccountId,
                creditAccountId: e.creditAccountId,
                amount: e.amount,
                memo: e.memo,
              })),
            },
          },
          include: {
            journalEntries: {
              include: {
                debitAccount: true,
                creditAccount: true,
              },
            },
          },
        });
      });

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAccountChart(req: Request, res: Response, next: NextFunction) {
    try {
      const { startDate, endDate } = req.query;

      const result = await accountingService.getAccountChart(
        req.user!.organizationId,
        startDate ? new Date(startDate as string) : undefined,
        endDate ? new Date(endDate as string) : undefined
      );

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

export const accountingController = new AccountingController();
