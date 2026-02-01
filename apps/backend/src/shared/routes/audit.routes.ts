import { Router, Request, Response } from 'express';
import { authenticate } from '../middleware/auth.middleware.js';
import { prisma } from '../config/database.js';
import { logger } from '../utils/logger.js';

export const auditRouter = Router();

/**
 * GET /api/audit-logs
 * Obtener todos los logs de auditoría con paginación
 */
auditRouter.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const userId = (req as any).user?.id;
    const organizationId = (req as any).user?.organizationId;

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where: { organizationId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.auditLog.count({ where: { organizationId } }),
    ]);

    res.json({
      success: true,
      data: logs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error('Error fetching audit logs:', error);
    res.status(500).json({ success: false, message: 'Error al obtener logs de auditoría' });
  }
});

/**
 * GET /api/audit-logs/:id
 * Obtener un log específico
 */
auditRouter.get('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const organizationId = (req as any).user?.organizationId;
    const log = await prisma.auditLog.findFirst({
      where: { id: req.params.id, organizationId },
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Log de auditoría no encontrado' });
    }

    res.json({ success: true, data: log });
  } catch (error) {
    logger.error('Error fetching audit log:', error);
    res.status(500).json({ success: false, message: 'Error al obtener el log de auditoría' });
  }
});

/**
 * GET /api/audit-logs/user/:userId
 * Obtener logs de un usuario específico
 */
auditRouter.get('/user/:userId', authenticate, async (req: Request, res: Response) => {
  try {
    const organizationId = (req as any).user?.organizationId;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const skip = (page - 1) * limit;

    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where: {
          organizationId,
          userId: req.params.userId,
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.auditLog.count({
        where: {
          organizationId,
          userId: req.params.userId,
        },
      }),
    ]);

    res.json({
      success: true,
      data: logs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    logger.error('Error fetching user audit logs:', error);
    res.status(500).json({ success: false, message: 'Error al obtener logs del usuario' });
  }
});

/**
 * GET /api/audit-logs/resource/:resourceType/:resourceId
 * Obtener logs de un recurso específico
 */
auditRouter.get('/resource/:resourceType/:resourceId', authenticate, async (req: Request, res: Response) => {
  try {
    const organizationId = (req as any).user?.organizationId;
    const { resourceType, resourceId } = req.params;

    const logs = await prisma.auditLog.findMany({
      where: {
        organizationId,
        resourceType,
        resourceId,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: logs });
  } catch (error) {
    logger.error('Error fetching resource audit logs:', error);
    res.status(500).json({ success: false, message: 'Error al obtener logs del recurso' });
  }
});

/**
 * GET /api/audit-logs/report
 * Obtener reporte resumido de auditoría
 */
auditRouter.get('/report/summary', authenticate, async (req: Request, res: Response) => {
  try {
    const organizationId = (req as any).user?.organizationId;
    const startDate = req.query.startDate ? new Date(req.query.startDate as string) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const endDate = req.query.endDate ? new Date(req.query.endDate as string) : new Date();

    const logs = await prisma.auditLog.findMany({
      where: {
        organizationId,
        createdAt: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // Agregar estadísticas
    const stats = {
      totalActions: logs.length,
      successCount: logs.filter((l) => l.status === 'SUCCESS').length,
      failureCount: logs.filter((l) => l.status === 'FAILURE').length,
      byAction: {} as Record<string, number>,
      byResourceType: {} as Record<string, number>,
      byUser: {} as Record<string, number>,
    };

    logs.forEach((log) => {
      stats.byAction[log.action] = (stats.byAction[log.action] || 0) + 1;
      stats.byResourceType[log.resourceType] = (stats.byResourceType[log.resourceType] || 0) + 1;
      if (log.userId) {
        stats.byUser[log.userId] = (stats.byUser[log.userId] || 0) + 1;
      }
    });

    res.json({ success: true, data: stats, startDate, endDate });
  } catch (error) {
    logger.error('Error generating audit report:', error);
    res.status(500).json({ success: false, message: 'Error al generar reporte de auditoría' });
  }
});
