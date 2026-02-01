import { logger } from './logger.js';

/**
 * Decorador/Wrapper para agregar logging automático a servicios
 * 
 * Uso:
 *   withLogging(this.leadsService.createLead, 'LeadsService.createLead')
 */
export function withLogging<T extends any[], R>(
  fn: (...args: T) => Promise<R>,
  operationName: string,
  context?: Record<string, any>
) {
  return async (...args: T): Promise<R> => {
    const startTime = Date.now();
    
    try {
      logger.debug(`[START] ${operationName}`, {
        args: sanitizeArgs(args),
        ...context,
      });

      const result = await fn(...args);

      const duration = Date.now() - startTime;
      logger.debug(`[SUCCESS] ${operationName}`, {
        duration: `${duration}ms`,
        ...context,
      });

      return result;
    } catch (error) {
      const duration = Date.now() - startTime;
      logger.error(`[FAILED] ${operationName}`, {
        error: error instanceof Error ? error.message : String(error),
        duration: `${duration}ms`,
        ...context,
        stack: error instanceof Error ? error.stack : undefined,
      });
      throw error;
    }
  };
}

/**
 * Eliminar datos sensibles de los logs
 */
function sanitizeArgs(args: any[]): any[] {
  return args.map((arg) => {
    if (!arg || typeof arg !== 'object') return arg;

    const sensitiveFields = ['password', 'token', 'secret', 'apiKey'];
    const sanitized = { ...arg };

    for (const field of sensitiveFields) {
      if (field in sanitized) {
        sanitized[field] = '***REDACTED***';
      }
    }

    return sanitized;
  });
}

/**
 * Logger específico para operaciones CRUD
 */
export class ServiceLogger {
  constructor(private serviceName: string) {}

  logCreate(resourceType: string, data: any, result: any) {
    logger.info(`CREATE ${resourceType}`, {
      service: this.serviceName,
      id: result?.id,
      timestamp: new Date().toISOString(),
    });
  }

  logUpdate(resourceType: string, id: string, data: any) {
    logger.info(`UPDATE ${resourceType}`, {
      service: this.serviceName,
      id,
      fields: Object.keys(data),
      timestamp: new Date().toISOString(),
    });
  }

  logDelete(resourceType: string, id: string) {
    logger.info(`DELETE ${resourceType}`, {
      service: this.serviceName,
      id,
      timestamp: new Date().toISOString(),
    });
  }

  logQuery(operation: string, filters: any, resultCount?: number) {
    logger.debug(`QUERY ${operation}`, {
      service: this.serviceName,
      filters: sanitizeArgs([filters])[0],
      results: resultCount,
    });
  }

  logError(operation: string, error: Error, context?: any) {
    logger.error(`ERROR in ${operation}`, {
      service: this.serviceName,
      error: error.message,
      ...context,
    });
  }
}
