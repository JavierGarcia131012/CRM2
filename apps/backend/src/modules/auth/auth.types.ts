import { z } from 'zod';

export const LoginSchema = z.object({
  body: z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  }),
});

export const RegisterSchema = z.object({
  body: z.object({
    email: z.string().email('Email inválido'),
    username: z.string().min(3, 'El username debe tener al menos 3 caracteres'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    organizationId: z.string().uuid('ID de organización inválido').optional(),
  }),
});

export type LoginInput = z.infer<typeof LoginSchema>['body'];
export type RegisterInput = z.infer<typeof RegisterSchema>['body'];
