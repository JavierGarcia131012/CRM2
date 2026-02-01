import { prisma } from '../../shared/config/database.js';
import { NotFoundError, BadRequestError } from '../../shared/utils/errors.js';
import { CreateSaleInput } from './pos.types.js';
import { Prisma } from '@prisma/client';

export class POSService {
  async createSale(organizationId: string, sellerId: string, data: CreateSaleInput) {
    const productIds = data.items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds }, organizationId, isActive: true },
    });
    if (products.length !== productIds.length) throw new NotFoundError('Uno o más productos no encontrados');

    for (const item of data.items) {
      const product = products.find((p) => p.id === item.productId);
      if (product && product.currentStock < item.quantity) {
        throw new BadRequestError(`Stock insuficiente para ${product.name}`);
      }
    }

    let subtotal = 0;
    let totalTax = 0;
    const itemsWithCalc = data.items.map((item) => {
      const product = products.find((p) => p.id === item.productId)!;
      const itemSubtotal = item.quantity * item.unitPrice - item.discount;
      const itemTax = itemSubtotal * (Number(product.taxRate) / 100);
      subtotal += itemSubtotal;
      totalTax += itemTax;
      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        unitCost: Number(product.costPrice),
        discount: item.discount,
        taxRate: Number(product.taxRate),
        taxAmount: itemTax,
        subtotal: itemSubtotal,
        total: itemSubtotal + itemTax,
      };
    });

    const finalSubtotal = subtotal - data.discount;
    const total = finalSubtotal + totalTax;

    return await prisma.$transaction(async (tx) => {
      const saleNumber = await this.generateSaleNumber(tx, organizationId);
      const sale = await tx.sale.create({
        data: {
          organizationId,
          saleNumber,
          customerId: data.customerId,
          cashRegisterId: data.cashRegisterId,
          subtotal: finalSubtotal,
          tax: totalTax,
          discount: data.discount,
          total,
          paymentMethod: data.paymentMethod,
          paymentStatus: 'PAID',
          paidAmount: total,
          changeAmount: 0,
          sellerId,
          notes: data.notes,
          items: { create: itemsWithCalc },
        },
        include: { items: { include: { product: true } }, customer: true, seller: true },
      });

      for (const item of data.items) {
        const product = products.find((p) => p.id === item.productId)!;
        await tx.product.update({ where: { id: item.productId }, data: { currentStock: { decrement: item.quantity } } });
        await tx.stockMovement.create({
          data: {
            organizationId,
            productId: item.productId,
            type: 'SALE',
            quantity: -item.quantity,
            previousStock: product.currentStock,
            newStock: product.currentStock - item.quantity,
            costPerUnit: Number(product.costPrice),
            totalCost: Number(product.costPrice) * item.quantity,
            reference: sale.id,
            referenceType: 'SALE',
          },
        });
      }

      if (data.cashRegisterId) {
        await tx.cashRegister.update({
          where: { id: data.cashRegisterId },
          data: { currentBalance: { increment: total } },
        });
      }

      return sale;
    });
  }

  async getSales(organizationId: string, filters: any) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;
    const where: Prisma.SaleWhereInput = { organizationId };
    if (filters.startDate) where.createdAt = { gte: filters.startDate };
    if (filters.endDate) where.createdAt = { ...where.createdAt, lte: filters.endDate };
    if (filters.customerId) where.customerId = filters.customerId;
    if (filters.sellerId) where.sellerId = filters.sellerId;

    const [sales, total] = await Promise.all([
      prisma.sale.findMany({
        where,
        skip,
        take: limit,
        include: { customer: true, seller: true, items: { include: { product: true } } },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.sale.count({ where }),
    ]);

    return { data: sales, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async getSale(id: string, organizationId: string) {
    const sale = await prisma.sale.findFirst({
      where: { id, organizationId },
      include: { customer: true, seller: true, items: { include: { product: true } }, cashRegister: true },
    });
    if (!sale) throw new NotFoundError('Venta no encontrada');
    return sale;
  }

  private async generateSaleNumber(tx: any, organizationId: string): Promise<string> {
    const today = new Date();
    const prefix = `V${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}`;
    const lastSale = await tx.sale.findFirst({
      where: { organizationId, saleNumber: { startsWith: prefix } },
      orderBy: { saleNumber: 'desc' },
    });
    const sequence = lastSale ? parseInt(lastSale.saleNumber.slice(-6)) + 1 : 1;
    return `${prefix}${String(sequence).padStart(6, '0')}`;
  }
}
