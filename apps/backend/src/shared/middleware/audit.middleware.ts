import { Request, Response, NextFunction } from 'express';
import { AuditLogService } from '../services/audit-log.service.js';
import { getPrisma } from '../config/prisma.js';

const auditLogService = new AuditLogService(getPrisma());

/**
 * Middleware para capturar información de auditoría en cada request
 * Adjunta datos útiles al request para que los servicios puedan usarlos
 */
export interface AuditRequest extends Request {
  auditContext?: {
    ipAddress: string;
    userAgent?: string;
    userId?: string;
    organizationId?: string;
  };
}

export const auditMiddleware = (
  req: AuditRequest,
  res: Response,
  next: NextFunction
) => {
  const ipAddress = (req.ip || req.socket.remoteAddress || 'unknown').toString();
  const userAgent = req.get('user-agent');
  const userId = (req as any).user?.id;
  const organizationId = (req as any).user?.organizationId;

  req.auditContext = {
    ipAddress,
    userAgent,
    userId,
    organizationId,
  };

  // Interceptar respuestas para registrar auditoría
  const originalJson = res.json.bind(res);

  res.json = function (data: any) {
    // Guardar contexto de auditoría si el request lo setea
    if ((req as any).auditLog) {
      const auditLog = (req as any).auditLog;
      auditLogService.log({
        ...auditLog,
        ipAddress,
        userAgent,
        userId,
        organizationId,
      }).catch((error) => {
        console.error('Failed to log audit:', error);
      });
    }

    return originalJson(data);
  };

  next();
};

export { auditLogService };
