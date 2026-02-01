import { env } from '../config/env.js';
import { logger } from './logger.js';

/**
 * Servicio de reporte de errores con Sentry
 * 
 * Nota: Sentry está deshabilitado de forma opcional en desarrollo
 * Para producción, descomenta las líneas de Sentry
 */

// import * as Sentry from "@sentry/node";
// Sentry.init({
//   dsn: process.env.SENTRY_DSN,
//   environment: env.NODE_ENV,
//   tracesSampleRate: 1.0,
// });

export class ErrorReporter {
  /**
   * Reportar error a Sentry
   */
  static captureException(error: Error, context?: Record<string, any>) {
    // Descomentar para producción
    // Sentry.captureException(error, { extra: context });

    // Loguear localmente siempre
    logger.error('Error reported', {
      message: error.message,
      stack: error.stack,
      ...context,
    });
  }

  /**
   * Reportar un evento de error
   */
  static captureMessage(message: string, level: 'fatal' | 'error' | 'warning' | 'info' = 'error') {
    // Descomentar para producción
    // Sentry.captureMessage(message, level);

    logger.log(message, { level });
  }

  /**
   * Agregar contexto adicional al reporte
   */
  static setContext(key: string, value: Record<string, any>) {
    // Descomentar para producción
    // Sentry.setContext(key, value);

    logger.debug(`Context set: ${key}`, value);
  }

  /**
   * Agregar información del usuario
   */
  static setUser(userId: string, email?: string) {
    // Descomentar para producción
    // Sentry.setUser({ id: userId, email });

    logger.debug('User context set', { userId, email });
  }
}
