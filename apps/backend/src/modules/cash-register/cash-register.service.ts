import { PrismaClient, Prisma, CashMovementType } from '@prisma/client';
import { AppError } from '../../shared/utils/errors.js';

export interface OpenCashRegisterDTO {
  organizationId: string;
  cashRegisterId: string;
  openedById: string;
  openingBalance: number;
  notes?: string;
}

export interface CloseCashRegisterDTO {
  openingId: string;
  closedById: string;
  closingBalance: number;
  notes?: string;
}

export interface CreateCashMovementDTO {
  organizationId: string;
  cashRegisterId: string;
  type: CashMovementType;
  amount: number;
  concept: string;
  reference?: string;
  notes?: string;
}

export class CashRegisterService {
  constructor(private prisma: PrismaClient) {}

  async openCashRegister(data: OpenCashRegisterDTO) {
    return this.prisma.$transaction(async (tx) => {
      // Verificar que la caja existe y está activa
      const cashRegister = await tx.cashRegister.findFirst({
        where: {
          id: data.cashRegisterId,
          organizationId: data.organizationId,
          isActive: true,
        },
      });

      if (!cashRegister) {
        throw new AppError('Caja registradora no encontrada', 404);
      }

      // Verificar que no haya una apertura activa
      const activeOpening = await tx.cashRegisterOpening.findFirst({
        where: {
          cashRegisterId: data.cashRegisterId,
          closedAt: null,
        },
      });

      if (activeOpening) {
        throw new AppError('La caja ya tiene una apertura activa', 400);
      }

      // Crear apertura
      const opening = await tx.cashRegisterOpening.create({
        data: {
          cashRegisterId: data.cashRegisterId,
          openedById: data.openedById,
          openingBalance: new Prisma.Decimal(data.openingBalance),
          notes: data.notes,
        },
        include: {
          cashRegister: true,
          openedBy: true,
        },
      });

      // Actualizar saldo actual de la caja
      await tx.cashRegister.update({
        where: { id: data.cashRegisterId },
        data: {
          currentBalance: new Prisma.Decimal(data.openingBalance),
        },
      });

      return opening;
    });
  }

  async closeCashRegister(data: CloseCashRegisterDTO) {
    return this.prisma.$transaction(async (tx) => {
      // Obtener apertura activa
      const opening = await tx.cashRegisterOpening.findFirst({
        where: {
          id: data.openingId,
          closedAt: null,
        },
        include: {
          cashRegister: true,
        },
      });

      if (!opening) {
        throw new AppError('Apertura no encontrada o ya cerrada', 404);
      }

      // Calcular totales de ventas durante la apertura
      const sales = await tx.sale.findMany({
        where: {
          cashRegisterId: opening.cashRegisterId,
          createdAt: {
            gte: opening.openedAt,
          },
          paymentStatus: { in: ['PAID', 'PARTIAL'] },
        },
      });

      const totalSales = sales.reduce((sum, sale) => sum + Number(sale.total), 0);
      const totalCash = sales
        .filter(s => s.paymentMethod === 'CASH')
        .reduce((sum, sale) => sum + Number(sale.total), 0);
      const totalCard = sales
        .filter(s => s.paymentMethod === 'CARD')
        .reduce((sum, sale) => sum + Number(sale.total), 0);

      // Calcular movimientos de caja
      const movements = await tx.cashMovement.findMany({
        where: {
          cashRegisterId: opening.cashRegisterId,
          createdAt: {
            gte: opening.openedAt,
          },
        },
      });

      const totalIncome = movements
        .filter(m => ['INCOME', 'DEPOSIT'].includes(m.type))
        .reduce((sum, m) => sum + Number(m.amount), 0);
      
      const totalExpense = movements
        .filter(m => ['EXPENSE', 'WITHDRAWAL'].includes(m.type))
        .reduce((sum, m) => sum + Number(m.amount), 0);

      // Calcular saldo esperado
      const expectedBalance = 
        Number(opening.openingBalance) + 
        totalCash + 
        totalIncome - 
        totalExpense;

      const difference = data.closingBalance - expectedBalance;

      // Cerrar apertura
      const closedOpening = await tx.cashRegisterOpening.update({
        where: { id: data.openingId },
        data: {
          closedAt: new Date(),
          closedById: data.closedById,
          closingBalance: new Prisma.Decimal(data.closingBalance),
          expectedBalance: new Prisma.Decimal(expectedBalance),
          difference: new Prisma.Decimal(difference),
          totalSales: new Prisma.Decimal(totalSales),
          totalCash: new Prisma.Decimal(totalCash),
          totalCard: new Prisma.Decimal(totalCard),
          notes: data.notes,
        },
        include: {
          cashRegister: true,
          openedBy: true,
          closedBy: true,
        },
      });

      // Actualizar saldo de la caja
      await tx.cashRegister.update({
        where: { id: opening.cashRegisterId },
        data: {
          currentBalance: new Prisma.Decimal(data.closingBalance),
        },
      });

      return closedOpening;
    });
  }

  async createCashMovement(data: CreateCashMovementDTO) {
    return this.prisma.$transaction(async (tx) => {
      // Verificar que la caja existe
      const cashRegister = await tx.cashRegister.findFirst({
        where: {
          id: data.cashRegisterId,
          organizationId: data.organizationId,
          isActive: true,
        },
      });

      if (!cashRegister) {
        throw new AppError('Caja registradora no encontrada', 404);
      }

      // Verificar que hay apertura activa
      const activeOpening = await tx.cashRegisterOpening.findFirst({
        where: {
          cashRegisterId: data.cashRegisterId,
          closedAt: null,
        },
      });

      if (!activeOpening) {
        throw new AppError('No hay apertura activa en esta caja', 400);
      }

      // Crear movimiento
      const movement = await tx.cashMovement.create({
        data: {
          cashRegisterId: data.cashRegisterId,
          type: data.type,
          amount: new Prisma.Decimal(data.amount),
          concept: data.concept,
          reference: data.reference,
          notes: data.notes,
        },
      });

      // Actualizar saldo de la caja
      let newBalance = cashRegister.currentBalance;

      if (['INCOME', 'DEPOSIT'].includes(data.type)) {
        newBalance = newBalance.add(data.amount);
      } else if (['EXPENSE', 'WITHDRAWAL'].includes(data.type)) {
        newBalance = newBalance.sub(data.amount);
        if (newBalance.lt(0)) {
          throw new AppError('Saldo insuficiente en la caja', 400);
        }
      }

      await tx.cashRegister.update({
        where: { id: data.cashRegisterId },
        data: {
          currentBalance: newBalance,
        },
      });

      return movement;
    });
  }

  async getCashRegisters(organizationId: string) {
    return this.prisma.cashRegister.findMany({
      where: {
        organizationId,
        isActive: true,
      },
      include: {
        cashAccount: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  async getCashRegisterById(id: string, organizationId: string) {
    const cashRegister = await this.prisma.cashRegister.findFirst({
      where: { id, organizationId },
      include: {
        cashAccount: true,
        openings: {
          orderBy: { openedAt: 'desc' },
          take: 10,
          include: {
            openedBy: true,
            closedBy: true,
          },
        },
        movements: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });

    if (!cashRegister) {
      throw new AppError(404, 'Caja registradora no encontrada');
    }

    return cashRegister;
  }

  async getActiveOpening(cashRegisterId: string, organizationId: string) {
    const opening = await this.prisma.cashRegisterOpening.findFirst({
      where: {
        cashRegisterId,
        cashRegister: {
          organizationId,
        },
        closedAt: null,
      },
      include: {
        cashRegister: true,
        openedBy: true,
      },
    });

    return opening;
  }

  async getCashMovements(
    cashRegisterId: string,
    organizationId: string,
    filters?: {
      startDate?: Date;
      endDate?: Date;
      type?: CashMovementType;
      page?: number;
      limit?: number;
    }
  ) {
    const page = filters?.page || 1;
    const limit = filters?.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = {
      cashRegisterId,
      cashRegister: {
        organizationId,
      },
    };

    if (filters?.startDate && filters?.endDate) {
      where.createdAt = {
        gte: filters.startDate,
        lte: filters.endDate,
      };
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    const [movements, total] = await Promise.all([
      this.prisma.cashMovement.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      this.prisma.cashMovement.count({ where }),
    ]);

    return {
      data: movements,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getCashierReport(
    cashRegisterId: string,
    organizationId: string,
    date: Date
  ) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    // Obtener aperturas del día
    const openings = await this.prisma.cashRegisterOpening.findMany({
      where: {
        cashRegisterId,
        cashRegister: {
          organizationId,
        },
        openedAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
      include: {
        openedBy: true,
        closedBy: true,
      },
      orderBy: { openedAt: 'desc' },
    });

    // Obtener ventas del día
    const sales = await this.prisma.sale.findMany({
      where: {
        cashRegisterId,
        organizationId,
        createdAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
        paymentStatus: { in: ['PAID', 'PARTIAL'] },
      },
    });

    // Obtener movimientos del día
    const movements = await this.prisma.cashMovement.findMany({
      where: {
        cashRegisterId,
        cashRegister: {
          organizationId,
        },
        createdAt: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const totalSales = sales.reduce((sum, sale) => sum + Number(sale.total), 0);
    const totalCash = sales
      .filter(s => s.paymentMethod === 'CASH')
      .reduce((sum, sale) => sum + Number(sale.total), 0);
    const totalCard = sales
      .filter(s => s.paymentMethod === 'CARD')
      .reduce((sum, sale) => sum + Number(sale.total), 0);

    const totalIncome = movements
      .filter(m => ['INCOME', 'DEPOSIT'].includes(m.type))
      .reduce((sum, m) => sum + Number(m.amount), 0);
    
    const totalExpense = movements
      .filter(m => ['EXPENSE', 'WITHDRAWAL'].includes(m.type))
      .reduce((sum, m) => sum + Number(m.amount), 0);

    return {
      date,
      openings,
      summary: {
        totalSales,
        totalCash,
        totalCard,
        totalIncome,
        totalExpense,
        salesCount: sales.length,
      },
      sales,
      movements,
    };
  }
}
