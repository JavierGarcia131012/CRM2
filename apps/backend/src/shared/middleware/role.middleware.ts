import { Request, Response, NextFunction } from 'express';
import { ForbiddenError } from '../utils/errors.js';

/**
 * Middleware para validar rol del usuario
 * Uso: router.get('/endpoint', authenticate, authorize(['ADMIN', 'MANAGER']), handler)
 */
export const authorize = (allowedRoles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    const user = (req as any).user;
    
    if (!user) {
      return next(new ForbiddenError('Usuario no autenticado'));
    }

    // SUPER_ADMIN siempre tiene acceso
    if (user.role === 'SUPER_ADMIN') {
      return next();
    }

    // Verificar si el rol está en la lista de permitidos
    if (!allowedRoles.includes(user.role)) {
      return next(
        new ForbiddenError(
          `No tienes permiso. Roles requeridos: ${allowedRoles.join(', ')}`
        )
      );
    }

    next();
  };
};

/**
 * Validador de organización - Asegura que solo accedas a tu organización
 */
export const validateOrganization = (req: Request, _res: Response, next: NextFunction) => {
  const user = (req as any).user;
  
  if (!user) {
    return next(new ForbiddenError('Usuario no autenticado'));
  }

  // Si hay un organizationId en params, verificar que coincida con el del usuario
  const paramOrgId = req.params.organizationId || (req.query as any).organizationId;
  if (paramOrgId && paramOrgId !== user.organizationId) {
    return next(new ForbiddenError('No tienes acceso a esta organización'));
  }

  next();
};