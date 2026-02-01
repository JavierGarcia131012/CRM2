import { PrismaClient, Prisma } from '@prisma/client';
import { AppError } from '../../shared/utils/errors.js';

export class AccountingService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Crea asiento contable para una venta
   */
  async createSaleEntry(tx: any, sale: any) {
    const entryNumber = await this.generateEntryNumber(tx, sale.organizationId);
    
    // Obtener cuentas contables necesarias
    const accounts = await this.getRequiredAccounts(tx, sale.organizationId);
    
    // Calcular costo total de la venta
    const totalCost = sale.items.reduce((sum: number, item: any) => 
      sum + (Number(item.unitCost) * item.quantity), 0
    );

    // ASIENTO 1: Registro de la venta
    const saleEntry = await tx.accountingEntry.create({
      data: {
        organizationId: sale.organizationId,
        entryNumber,
        date: new Date(),
        description: `Venta ${sale.saleNumber}`,
        reference: sale.id,
        referenceType: 'SALE',
        saleId: sale.id,
        journalEntries: {
          create: [
            // Débito: Caja o Cuentas por Cobrar
            {
              debitAccountId: sale.paymentMethod === 'CREDIT' 
                ? accounts.accountsReceivable.id 
                : accounts.cash.id,
              amount: sale.total,
              memo: `Ingreso por venta ${sale.saleNumber}`,
            },
            // Crédito: Ingresos por Ventas
            {
              creditAccountId: accounts.revenue.id,
              amount: sale.subtotal,
              memo: `Ingresos venta ${sale.saleNumber}`,
            },
            // Crédito: IVA por Pagar
            {
              creditAccountId: accounts.taxPayable.id,
              amount: sale.tax,
              memo: `IVA cobrado en venta ${sale.saleNumber}`,
            },
          ],
        },
      },
    });

    // ASIENTO 2: Costo de Mercancía Vendida (CMV)
    if (totalCost > 0) {
      const cogsEntryNumber = await this.generateEntryNumber(tx, sale.organizationId);
      
      await tx.accountingEntry.create({
        data: {
          organizationId: sale.organizationId,
          entryNumber: cogsEntryNumber,
          date: new Date(),
          description: `Costo de venta ${sale.saleNumber}`,
          reference: sale.id,
          referenceType: 'SALE_COGS',
          journalEntries: {
            create: [
              // Débito: Costo de Ventas
              {
                debitAccountId: accounts.cogs.id,
                amount: new Prisma.Decimal(totalCost),
                memo: `CMV venta ${sale.saleNumber}`,
              },
              // Crédito: Inventario
              {
                creditAccountId: accounts.inventory.id,
                amount: new Prisma.Decimal(totalCost),
                memo: `Salida de inventario venta ${sale.saleNumber}`,
              },
            ],
          },
        },
      });
    }

    // Actualizar saldos de las cuentas
    await this.updateAccountBalances(tx, saleEntry);

    return saleEntry;
  }

  /**
   * Genera número de asiento contable
   */
  private async generateEntryNumber(tx: any, organizationId: string): Promise<string> {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const prefix = `AC${year}${month}`;

    const count = await tx.accountingEntry.count({
      where: {
        organizationId,
        entryNumber: {
          startsWith: prefix,
        },
      },
    });

    const sequence = String(count + 1).padStart(6, '0');
    return `${prefix}${sequence}`;
  }

  /**
   * Obtiene o crea las cuentas contables requeridas
   */
  private async getRequiredAccounts(tx: any, organizationId: string) {
    // Buscar TODAS las cuentas necesarias, incluyendo inventario
    const accounts = await tx.account.findMany({
      where: {
        organizationId,
        code: {
          in: ['1010', '1110', '1120', '2110', '4010', '5010'], // Agregado 1120
        },
      },
    });

    const accountMap = new Map(accounts.map((a: any) => [a.code, a]));

    // Si no existen todas las cuentas, crear el catálogo completo
    if (accounts.length < 6) {
      // Verificar si ya existen ALGUNAS cuentas para evitar duplicados
      const existingCount = await tx.account.count({
        where: { organizationId }
      });
      
      // Solo crear si NO existe ninguna cuenta
      if (existingCount === 0) {
        await this.createDefaultAccounts(tx, organizationId);
      }
      
      // Volver a buscar después de crear
      const newAccounts = await tx.account.findMany({
        where: {
          organizationId,
          code: {
            in: ['1010', '1110', '1120', '2110', '4010', '5010'],
          },
        },
      });
      
      const newAccountMap = new Map(newAccounts.map((a: any) => [a.code, a]));
      
      return {
        cash: newAccountMap.get('1010')!,
        accountsReceivable: newAccountMap.get('1110')!,
        inventory: newAccountMap.get('1120')!,
        taxPayable: newAccountMap.get('2110')!,
        revenue: newAccountMap.get('4010')!,
        cogs: newAccountMap.get('5010')!,
      };
    }

    return {
      cash: accountMap.get('1010')!,
      accountsReceivable: accountMap.get('1110')!,
      inventory: accountMap.get('1120')!,
      taxPayable: accountMap.get('2110')!,
      revenue: accountMap.get('4010')!,
      cogs: accountMap.get('5010')!,
    };
  }

  /**
   * Crea catálogo de cuentas por defecto
   */
  async createDefaultAccounts(tx: any, organizationId: string) {
    const defaultAccounts = [
      // ACTIVOS
      {
        code: '1000',
        name: 'ACTIVOS',
        type: 'ASSET',
        category: 'CURRENT_ASSET',
        parentId: null,
      },
      {
        code: '1010',
        name: 'Caja',
        type: 'ASSET',
        category: 'CURRENT_ASSET',
        parentCode: '1000',
      },
      {
        code: '1020',
        name: 'Bancos',
        type: 'ASSET',
        category: 'CURRENT_ASSET',
        parentCode: '1000',
      },
      {
        code: '1110',
        name: 'Cuentas por Cobrar',
        type: 'ASSET',
        category: 'CURRENT_ASSET',
        parentCode: '1000',
      },
      {
        code: '1120',
        name: 'Inventario',
        type: 'ASSET',
        category: 'CURRENT_ASSET',
        parentCode: '1000',
      },

      // PASIVOS
      {
        code: '2000',
        name: 'PASIVOS',
        type: 'LIABILITY',
        category: 'CURRENT_LIABILITY',
        parentId: null,
      },
      {
        code: '2010',
        name: 'Cuentas por Pagar',
        type: 'LIABILITY',
        category: 'CURRENT_LIABILITY',
        parentCode: '2000',
      },
      {
        code: '2110',
        name: 'IVA por Pagar',
        type: 'LIABILITY',
        category: 'CURRENT_LIABILITY',
        parentCode: '2000',
      },

      // CAPITAL
      {
        code: '3000',
        name: 'CAPITAL',
        type: 'EQUITY',
        category: 'EQUITY',
        parentId: null,
      },
      {
        code: '3010',
        name: 'Capital Social',
        type: 'EQUITY',
        category: 'EQUITY',
        parentCode: '3000',
      },

      // INGRESOS
      {
        code: '4000',
        name: 'INGRESOS',
        type: 'REVENUE',
        category: 'OPERATING_REVENUE',
        parentId: null,
      },
      {
        code: '4010',
        name: 'Ingresos por Ventas',
        type: 'REVENUE',
        category: 'OPERATING_REVENUE',
        parentCode: '4000',
      },

      // GASTOS
      {
        code: '5000',
        name: 'COSTOS Y GASTOS',
        type: 'EXPENSE',
        category: 'OPERATING_EXPENSE',
        parentId: null,
      },
      {
        code: '5010',
        name: 'Costo de Ventas',
        type: 'EXPENSE',
        category: 'COST_OF_GOODS_SOLD',
        parentCode: '5000',
      },
      {
        code: '5020',
        name: 'Gastos de Operación',
        type: 'EXPENSE',
        category: 'OPERATING_EXPENSE',
        parentCode: '5000',
      },
    ];

    // Crear cuentas padre primero
    const parents = defaultAccounts.filter(a => !a.parentCode);
    const createdParents = new Map();

    for (const account of parents) {
      const created = await tx.account.create({
        data: {
          organizationId,
          code: account.code,
          name: account.name,
          type: account.type,
          category: account.category,
        },
      });
      createdParents.set(account.code, created.id);
    }

    // Crear cuentas hijas
    const children = defaultAccounts.filter(a => a.parentCode);
    for (const account of children) {
      await tx.account.create({
        data: {
          organizationId,
          code: account.code,
          name: account.name,
          type: account.type,
          category: account.category,
          parentId: createdParents.get(account.parentCode!),
        },
      });
    }
  }

  /**
   * Actualiza saldos de las cuentas involucradas en un asiento
   */
  private async updateAccountBalances(tx: any, entry: any) {
    const journalEntries = await tx.journalEntry.findMany({
      where: { entryId: entry.id },
    });

    for (const je of journalEntries) {
      if (je.debitAccountId) {
        const account = await tx.account.findUnique({
          where: { id: je.debitAccountId },
        });

        let newBalance: Prisma.Decimal;
        if (account.type === 'ASSET' || account.type === 'EXPENSE') {
          newBalance = account.currentBalance.add(je.amount);
        } else {
          newBalance = account.currentBalance.sub(je.amount);
        }

        await tx.account.update({
          where: { id: je.debitAccountId },
          data: { currentBalance: newBalance },
        });
      }

      if (je.creditAccountId) {
        const account = await tx.account.findUnique({
          where: { id: je.creditAccountId },
        });

        let newBalance: Prisma.Decimal;
        if (account.type === 'LIABILITY' || account.type === 'EQUITY' || account.type === 'REVENUE') {
          newBalance = account.currentBalance.add(je.amount);
        } else {
          newBalance = account.currentBalance.sub(je.amount);
        }

        await tx.account.update({
          where: { id: je.creditAccountId },
          data: { currentBalance: newBalance },
        });
      }
    }
  }

  /**
   * Obtiene estado de resultados
   */
  async getIncomeStatement(organizationId: string, startDate: Date, endDate: Date) {
    const entries = await this.prisma.accountingEntry.findMany({
      where: {
        organizationId,
        date: {
          gte: startDate,
          lte: endDate,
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

    let revenue = new Prisma.Decimal(0);
    let cogs = new Prisma.Decimal(0);
    let expenses = new Prisma.Decimal(0);

    for (const entry of entries) {
      for (const je of entry.journalEntries) {
        if (je.creditAccount?.type === 'REVENUE') {
          revenue = revenue.add(je.amount);
        }
        if (je.debitAccount?.category === 'COST_OF_GOODS_SOLD') {
          cogs = cogs.add(je.amount);
        }
        if (je.debitAccount?.type === 'EXPENSE' && je.debitAccount?.category !== 'COST_OF_GOODS_SOLD') {
          expenses = expenses.add(je.amount);
        }
      }
    }

    const grossProfit = revenue.sub(cogs);
    const netIncome = grossProfit.sub(expenses);
    const grossMargin = revenue.gt(0) ? grossProfit.div(revenue).mul(100) : new Prisma.Decimal(0);

    return {
      period: {
        startDate,
        endDate,
      },
      revenue: Number(revenue),
      cogs: Number(cogs),
      grossProfit: Number(grossProfit),
      grossMargin: Number(grossMargin),
      expenses: Number(expenses),
      netIncome: Number(netIncome),
    };
  }

  /**
   * Obtiene balance general
   */
  async getBalanceSheet(organizationId: string, asOfDate: Date) {
    const accounts = await this.prisma.account.findMany({
      where: { organizationId, isActive: true },
    });

    const assets = accounts
      .filter(a => a.type === 'ASSET')
      .reduce((sum, a) => sum + Number(a.currentBalance), 0);

    const liabilities = accounts
      .filter(a => a.type === 'LIABILITY')
      .reduce((sum, a) => sum + Number(a.currentBalance), 0);

    const equity = accounts
      .filter(a => a.type === 'EQUITY')
      .reduce((sum, a) => sum + Number(a.currentBalance), 0);

    return {
      asOfDate,
      assets,
      liabilities,
      equity,
      totalLiabilitiesAndEquity: liabilities + equity,
    };
  }

  /**
   * Obtiene balance de comprobación
   */
  async getTrialBalance(organizationId: string, asOfDate: Date) {
    const accounts = await this.prisma.account.findMany({
      where: { organizationId, isActive: true },
      include: {
        debitEntries: {
          include: { entry: true },
        },
        creditEntries: {
          include: { entry: true },
        },
      },
    });

    let totalDebits = new Prisma.Decimal(0);
    let totalCredits = new Prisma.Decimal(0);

    const balances = accounts.map(account => {
      const debits = account.debitEntries
        .filter(de => de.entry.date <= asOfDate)
        .reduce((sum, de) => sum.add(de.amount), new Prisma.Decimal(0));

      const credits = account.creditEntries
        .filter(ce => ce.entry.date <= asOfDate)
        .reduce((sum, ce) => sum.add(ce.amount), new Prisma.Decimal(0));

      if (account.type === 'ASSET' || account.type === 'EXPENSE') {
        totalDebits = totalDebits.add(debits);
        totalCredits = totalCredits.add(credits);
      } else {
        totalDebits = totalDebits.add(credits);
        totalCredits = totalCredits.add(debits);
      }

      return {
        id: account.id,
        code: account.code,
        name: account.name,
        type: account.type,
        debits: Number(debits),
        credits: Number(credits),
        balance: Number(debits.sub(credits)),
      };
    });

    return {
      asOfDate,
      accounts: balances.filter(b => b.balance !== 0),
      totalDebits: Number(totalDebits),
      totalCredits: Number(totalCredits),
      balanced: totalDebits.equals(totalCredits),
    };
  }

  /**
   * Obtiene flujo de caja
   */
  async getCashFlow(organizationId: string, startDate: Date, endDate: Date) {
    const cashAccount = await this.prisma.account.findFirst({
      where: { organizationId, code: '1010' },
    });

    if (!cashAccount) {
      throw new Error('Cuenta de caja no encontrada');
    }

    const entries = await this.prisma.accountingEntry.findMany({
      where: {
        organizationId,
        date: { gte: startDate, lte: endDate },
      },
      include: {
        journalEntries: true,
      },
    });

    let operatingCash = new Prisma.Decimal(0);
    let investingCash = new Prisma.Decimal(0);
    let financingCash = new Prisma.Decimal(0);

    for (const entry of entries) {
      for (const je of entry.journalEntries) {
        if (je.debitAccountId === cashAccount.id) {
          // Entrada de caja
          if (entry.referenceType === 'SALE') {
            operatingCash = operatingCash.add(je.amount);
          }
        }
        if (je.creditAccountId === cashAccount.id) {
          // Salida de caja
          operatingCash = operatingCash.sub(je.amount);
        }
      }
    }

    return {
      period: { startDate, endDate },
      operatingCash: Number(operatingCash),
      investingCash: Number(investingCash),
      financingCash: Number(financingCash),
      netCashFlow: Number(operatingCash.add(investingCash).add(financingCash)),
    };
  }

  /**
   * Obtiene ratios financieros
   */
  async getFinancialRatios(organizationId: string, startDate: Date, endDate: Date) {
    const incomeStatement = await this.getIncomeStatement(organizationId, startDate, endDate);
    const balanceSheet = await this.getBalanceSheet(organizationId, endDate);

    const currentAssets = (await this.prisma.account.findMany({
      where: {
        organizationId,
        category: 'CURRENT_ASSET',
      },
    })).reduce((sum, a) => sum + Number(a.currentBalance), 0);

    const currentLiabilities = (await this.prisma.account.findMany({
      where: {
        organizationId,
        category: 'CURRENT_LIABILITY',
      },
    })).reduce((sum, a) => sum + Number(a.currentBalance), 0);

    const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
    const debtRatio = balanceSheet.assets > 0 ? balanceSheet.liabilities / balanceSheet.assets : 0;
    const roe = balanceSheet.equity > 0 ? (incomeStatement.netIncome / balanceSheet.equity) * 100 : 0;
    const roa = balanceSheet.assets > 0 ? (incomeStatement.netIncome / balanceSheet.assets) * 100 : 0;

    return {
      liquidity: {
        currentRatio: parseFloat(currentRatio.toFixed(2)),
        quickRatio: parseFloat(((currentAssets - 0) / currentLiabilities).toFixed(2)),
      },
      profitability: {
        grossMargin: parseFloat(incomeStatement.grossMargin.toFixed(2)),
        netMargin: incomeStatement.revenue > 0 
          ? parseFloat(((incomeStatement.netIncome / incomeStatement.revenue) * 100).toFixed(2))
          : 0,
        roe: parseFloat(roe.toFixed(2)),
        roa: parseFloat(roa.toFixed(2)),
      },
      solvency: {
        debtRatio: parseFloat(debtRatio.toFixed(2)),
        debtToEquity: balanceSheet.equity > 0
          ? parseFloat((balanceSheet.liabilities / balanceSheet.equity).toFixed(2))
          : 0,
      },
    };
  }

  /**
   * Obtiene gráfico de cuentas
   */
  async getAccountChart(organizationId: string, startDate?: Date, endDate?: Date) {
    const accounts = await this.prisma.account.findMany({
      where: {
        organizationId,
        type: { in: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
      },
    });

    return {
      byType: [
        {
          type: 'ACTIVOS',
          value: accounts
            .filter(a => a.type === 'ASSET')
            .reduce((sum, a) => sum + Number(a.currentBalance), 0),
        },
        {
          type: 'PASIVOS',
          value: accounts
            .filter(a => a.type === 'LIABILITY')
            .reduce((sum, a) => sum + Number(a.currentBalance), 0),
        },
        {
          type: 'CAPITAL',
          value: accounts
            .filter(a => a.type === 'EQUITY')
            .reduce((sum, a) => sum + Number(a.currentBalance), 0),
        },
        {
          type: 'INGRESOS',
          value: accounts
            .filter(a => a.type === 'REVENUE')
            .reduce((sum, a) => sum + Number(a.currentBalance), 0),
        },
        {
          type: 'GASTOS',
          value: accounts
            .filter(a => a.type === 'EXPENSE')
            .reduce((sum, a) => sum + Number(a.currentBalance), 0),
        },
      ],
      accounts: accounts.map(a => ({
        name: a.name,
        balance: Number(a.currentBalance),
        type: a.type,
      })),
    };
  }
}
