import { prisma } from '../../shared/config/database.js';
import { NotFoundError, ConflictError, BadRequestError } from '../../shared/utils/errors.js';
import { CreateProductInput, UpdateProductInput, AdjustStockInput } from './inventory.types.js';
import { Prisma } from '@prisma/client';

export class InventoryService {
  async createProduct(organizationId: string, data: CreateProductInput) {
    const existing = await prisma.product.findUnique({
      where: { organizationId_sku: { organizationId, sku: data.sku } },
    });
    if (existing) throw new ConflictError('Ya existe un producto con este SKU');

    const [inventoryAccount, cogsAccount, revenueAccount] = await Promise.all([
      prisma.account.findFirst({ where: { organizationId, code: '1104' } }),
      prisma.account.findFirst({ where: { organizationId, code: '5101' } }),
      prisma.account.findFirst({ where: { organizationId, code: '4101' } }),
    ]);

    const product = await prisma.product.create({
      data: {
        organizationId,
        ...data,
        inventoryAccountId: inventoryAccount?.id,
        cogsAccountId: cogsAccount?.id,
        revenueAccountId: revenueAccount?.id,
      },
    });

    if (data.currentStock && data.currentStock > 0) {
      await prisma.stockMovement.create({
        data: {
          organizationId,
          productId: product.id,
          type: 'ADJUSTMENT_IN',
          quantity: data.currentStock,
          previousStock: 0,
          newStock: data.currentStock,
          costPerUnit: data.costPrice,
          totalCost: data.costPrice * data.currentStock,
          notes: 'Stock inicial',
        },
      });
    }
    return product;
  }

  async getProducts(organizationId: string, filters: { search?: string; category?: string; page?: number; limit?: number }) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;
    const where: Prisma.ProductWhereInput = { organizationId, isActive: true };

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { sku: { contains: filters.search, mode: 'insensitive' } },
        { barcode: { contains: filters.search, mode: 'insensitive' } },
      ];
    }
    if (filters.category) where.category = filters.category;

    const [products, total] = await Promise.all([
      prisma.product.findMany({ where, skip, take: limit, orderBy: { name: 'asc' } }),
      prisma.product.count({ where }),
    ]);

    return { data: products, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async getProduct(id: string, organizationId: string) {
    const product = await prisma.product.findFirst({
      where: { id, organizationId },
      include: { inventoryAccount: true, cogsAccount: true, revenueAccount: true },
    });
    if (!product) throw new NotFoundError('Producto no encontrado');
    return product;
  }

  async updateProduct(id: string, organizationId: string, data: UpdateProductInput) {
    await this.getProduct(id, organizationId);
    if (data.sku) {
      const existing = await prisma.product.findUnique({
        where: { organizationId_sku: { organizationId, sku: data.sku } },
      });
      if (existing && existing.id !== id) throw new ConflictError('Ya existe un producto con este SKU');
    }
    return await prisma.product.update({ where: { id }, data });
  }

  async deleteProduct(id: string, organizationId: string) {
    const product = await this.getProduct(id, organizationId);
    if (product.currentStock > 0) throw new BadRequestError('No se puede eliminar un producto con stock');
    return await prisma.product.update({ where: { id }, data: { isActive: false } });
  }

  async adjustStock(id: string, organizationId: string, data: AdjustStockInput) {
    const product = await this.getProduct(id, organizationId);
    const newStock = data.type === 'ADJUSTMENT_IN' ? product.currentStock + data.quantity : product.currentStock - data.quantity;
    if (newStock < 0) throw new BadRequestError('Stock no puede ser negativo');

    return await prisma.$transaction(async (tx) => {
      const updatedProduct = await tx.product.update({ where: { id }, data: { currentStock: newStock } });
      await tx.stockMovement.create({
        data: {
          organizationId,
          productId: id,
          type: data.type,
          quantity: data.quantity,
          previousStock: product.currentStock,
          newStock,
          notes: data.notes,
        },
      });
      return updatedProduct;
    });
  }

  async getStockMovements(productId: string, organizationId: string) {
    await this.getProduct(productId, organizationId);
    return await prisma.stockMovement.findMany({
      where: { productId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async getLowStockProducts(organizationId: string) {
    return await prisma.$queryRaw`
      SELECT * FROM products 
      WHERE "organizationId" = ${organizationId} 
      AND "isActive" = true 
      AND "currentStock" <= "minStock"
      ORDER BY "currentStock" ASC
    `;
  }
}
