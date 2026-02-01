import { z } from 'zod';

/**
 * Schemas de validación para el módulo de Leads
 * Frontend - Validación de datos antes de enviar al servidor
 */

export const CreateLeadSchema = z.object({
  source: z.string()
    .min(1, 'La fuente es requerida')
    .max(100, 'La fuente debe tener máximo 100 caracteres'),
  
  contactName: z.string()
    .min(2, 'El nombre del contacto debe tener al menos 2 caracteres')
    .max(100, 'El nombre debe tener máximo 100 caracteres'),
  
  contactEmail: z.string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  
  contactPhone: z.string()
    .optional()
    .or(z.literal('')),
  
  companyName: z.string()
    .optional()
    .or(z.literal('')),
  
  customerId: z.string()
    .uuid('ID de cliente inválido')
    .optional()
    .or(z.literal('')),
  
  estimatedValue: z.number()
    .positive('El valor debe ser positivo')
    .optional()
    .or(z.nan()),
  
  notes: z.string()
    .optional()
    .or(z.literal('')),
});

export const UpdateLeadSchema = z.object({
  contactName: z.string()
    .min(2, 'El nombre del contacto debe tener al menos 2 caracteres')
    .optional()
    .or(z.literal('')),
  
  contactEmail: z.string()
    .email('Email inválido')
    .optional()
    .or(z.literal('')),
  
  contactPhone: z.string()
    .optional()
    .or(z.literal('')),
  
  companyName: z.string()
    .optional()
    .or(z.literal('')),
  
  customerId: z.string()
    .uuid('ID de cliente inválido')
    .optional()
    .or(z.literal(''))
    .or(z.null()),
  
  estimatedValue: z.number()
    .positive('El valor debe ser positivo')
    .optional()
    .or(z.nan()),
  
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH'])
    .optional(),
  
  notes: z.string()
    .optional()
    .or(z.literal('')),
});

export const UpdateLeadStatusSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL', 'NEGOTIATION', 'WON', 'LOST'],
    { errorMap: () => ({ message: 'Estado inválido' }) }
  ),
});

export const UpdateLeadPrioritySchema = z.object({
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH'],
    { errorMap: () => ({ message: 'Prioridad inválida' }) }
  ),
});

export const ConvertLeadToCustomerSchema = z.object({
  type: z.enum(['INDIVIDUAL', 'BUSINESS']),
  firstName: z.string().optional().or(z.literal('')),
  lastName: z.string().optional().or(z.literal('')),
  companyName: z.string().optional().or(z.literal('')),
  taxId: z.string().optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  mobile: z.string().optional().or(z.literal('')),
  address: z.string().optional().or(z.literal('')),
  city: z.string().optional().or(z.literal('')),
  state: z.string().optional().or(z.literal('')),
  zipCode: z.string().optional().or(z.literal('')),
});

// Tipos inferidos de Zod
export type CreateLeadInput = z.infer<typeof CreateLeadSchema>;
export type UpdateLeadInput = z.infer<typeof UpdateLeadSchema>;
export type UpdateLeadStatusInput = z.infer<typeof UpdateLeadStatusSchema>;
export type UpdateLeadPriorityInput = z.infer<typeof UpdateLeadPrioritySchema>;
export type ConvertLeadToCustomerInput = z.infer<typeof ConvertLeadToCustomerSchema>;
