import { z } from 'zod';

export const CreateProductSchema = z.object({
  body: z.object({
    sku: z.string().min(1),
    barcode: z.string().optional(),
    name: z.string().min(1),
    description: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    costPrice: z.number().positive(),
    salePrice: z.number().positive(),
    wholeSalePrice: z.number().optional(),
    currentStock: z.number().int().min(0).default(0),
    minStock: z.number().int().min(0).default(0),
    maxStock: z.number().int().optional(),
    unit: z.string().default('PZA'),
    taxRate: z.number().min(0).max(100).default(16),
    imageUrl: z.string().url().optional(),
  }),
});

export const UpdateProductSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    sku: z.string().min(1).optional(),
    barcode: z.string().optional(),
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    brand: z.string().optional(),
    costPrice: z.number().positive().optional(),
    salePrice: z.number().positive().optional(),
    wholeSalePrice: z.number().optional(),
    currentStock: z.number().int().min(0).optional(),
    minStock: z.number().int().min(0).optional(),
    maxStock: z.number().int().optional(),
    unit: z.string().optional(),
    taxRate: z.number().min(0).max(100).optional(),
    imageUrl: z.string().url().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const AdjustStockSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    quantity: z.number().int(),
    type: z.enum(['ADJUSTMENT_IN', 'ADJUSTMENT_OUT']),
    notes: z.string().optional(),
  }),
});

export type CreateProductInput = z.infer<typeof CreateProductSchema>['body'];
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>['body'];
export type AdjustStockInput = z.infer<typeof AdjustStockSchema>['body'];
