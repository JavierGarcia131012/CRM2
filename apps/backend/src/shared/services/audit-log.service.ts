import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger.js';

export interface AuditLogOptions {
  organizationId: string;
  userId?: string;
  action: string;
  resourceType: string;
  resourceId: string;
  resourceName?: string;
  before?: any;
  after?: any;
  ipAddress?: string;
  userAgent?: string;
  error?: Error;
}

/**
 * Servicio centralizado para registrar auditoría
 * Registra todos los cambios importantes en la base de datos
 */
export class AuditLogService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Registrar una operación en auditoría
   */
  async log(options: AuditLogOptions): Promise<void> {
    try {
      const {
        organizationId,
        userId,
        action,
        resourceType,
        resourceId,
        resourceName,
        before,
        after,
        ipAddress,
        userAgent,
        error,
      } = options;

      // Calcular cambios (qué campos cambiaron)
      const changes = this.calculateChanges(before, after);

      const auditLog = await this.prisma.auditLog.create({
        data: {
          organizationId,
          userId,
          action,
          resourceType,
          resourceId,
          resourceName,
          before: before ? JSON.stringify(before) : null,
          after: after ? JSON.stringify(after) : null,
          changes: changes ? JSON.stringify(changes) : null,
          ipAddress,
          userAgent,
          status: error ? 'FAILURE' : 'SUCCESS',
          error: error?.message || null,
        },
      });

      // No esperar a que se complete
      logger.debug(`Audit logged: ${action} ${resourceType}`, {
        resourceId,
        userId,
        organizationId,
      });
    } catch (err) {
      // No fallar la operación principal por error en auditoría
      logger.error('Failed to log audit', {
        error: err instanceof Error ? err.message : String(err),
        options,
      });
    }
  }

  /**
   * Calcular qué campos cambiaron entre before y after
   */
  private calculateChanges(before: any, after: any): Record<string, any> | null {
    if (!before || !after) return null;

    const changes: Record<string, { before: any; after: any }> = {};

    // Campos en 'after'
    for (const key of Object.keys(after)) {
      if (before[key] !== after[key]) {
        changes[key] = {
          before: before[key],
          after: after[key],
        };
      }
    }

    // Campos que se eliminaron
    for (const key of Object.keys(before)) {
      if (!(key in after)) {
        changes[key] = {
          before: before[key],
          after: undefined,
        };
      }
    }

    return Object.keys(changes).length > 0 ? changes : null;
  }

  /**
   * Obtener logs de auditoría con filtros
   */
  async getLogs(
    organizationId: string,
    filters?: {
      userId?: string;
      action?: string;
      resourceType?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
    }
  ) {
    const limit = filters?.limit || 100;

    const logs = await this.prisma.auditLog.findMany({
      where: {
        organizationId,
        userId: filters?.userId,
        action: filters?.action,
        resourceType: filters?.resourceType,
        createdAt: {
          ...(filters?.startDate && { gte: filters.startDate }),
          ...(filters?.endDate && { lte: filters.endDate }),
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return logs;
  }

  /**
   * Obtener logs por recurso (auditoría de cambios de un registro específico)
   */
  async getResourceHistory(
    organizationId: string,
    resourceType: string,
    resourceId: string
  ) {
    const logs = await this.prisma.auditLog.findMany({
      where: {
        organizationId,
        resourceType,
        resourceId,
      },
      orderBy: { createdAt: 'asc' },
    });

    return logs;
  }

  /**
   * Obtener actividad de un usuario
   */
  async getUserActivity(
    organizationId: string,
    userId: string,
    limit: number = 100
  ) {
    const logs = await this.prisma.auditLog.findMany({
      where: {
        organizationId,
        userId,
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });

    return logs;
  }

  /**
   * Estadísticas de auditoría para dashboard
   */
  async getAuditStats(organizationId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const [totalActions, actionsByType, failureCount, topUsers] = await Promise.all([
      // Total de acciones
      this.prisma.auditLog.count({
        where: {
          organizationId,
          createdAt: { gte: startDate },
        },
      }),

      // Acciones por tipo
      this.prisma.auditLog.groupBy({
        by: ['action'],
        where: {
          organizationId,
          createdAt: { gte: startDate },
        },
        _count: { id: true },
      }),

      // Fallos
      this.prisma.auditLog.count({
        where: {
          organizationId,
          status: 'FAILURE',
          createdAt: { gte: startDate },
        },
      }),

      // Top usuarios activos
      this.prisma.auditLog.groupBy({
        by: ['userId'],
        where: {
          organizationId,
          createdAt: { gte: startDate },
        },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 5,
      }),
    ]);

    return {
      period: { startDate, endDate: new Date() },
      totalActions,
      actionsByType: actionsByType.map((a) => ({
        action: a.action,
        count: a._count.id,
      })),
      failures: failureCount,
      topUsers: topUsers.map((u) => ({
        userId: u.userId,
        count: u._count.id,
      })),
    };
  }
}
