import { z } from 'zod';

const SaleItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
  discount: z.number().min(0).default(0),
});

export const CreateSaleSchema = z.object({
  body: z.object({
    customerId: z.string().uuid().optional(),
    cashRegisterId: z.string().uuid().optional(),
    paymentMethod: z.enum(['CASH', 'CARD', 'TRANSFER', 'CHECK', 'CREDIT', 'MULTIPLE']),
    items: z.array(SaleItemSchema).min(1),
    notes: z.string().optional(),
    discount: z.number().min(0).default(0),
  }),
});

export const RefundSaleSchema = z.object({
  params: z.object({ id: z.string().uuid() }),
  body: z.object({
    reason: z.string().min(1),
  }),
});

export type CreateSaleInput = z.infer<typeof CreateSaleSchema>['body'];
export type RefundSaleInput = z.infer<typeof RefundSaleSchema>['body'];
