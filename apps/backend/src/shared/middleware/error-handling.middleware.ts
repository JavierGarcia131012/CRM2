import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger.js';
import { ErrorReporter } from '../utils/error-reporter.js';
import { AppError } from '../utils/errors.js';

export function errorHandlingMiddleware(
  error: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  const timestamp = new Date().toISOString();
  const requestId = (req as any).id || 'unknown';

  console.error('🔴 Error Handling Middleware:', error);

  // Loguear contexto de la solicitud
  logger.error('Unhandled error', {
    timestamp,
    requestId,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userId: (req as any).user?.id,
    error: error.message,
    stack: error.stack,
  });

  // Reportar a Sentry (si está configurado)
  try {
    ErrorReporter.captureException(error, {
      requestId,
      method: req.method,
      url: req.originalUrl,
      userId: (req as any).user?.id,
      organizationId: (req as any).user?.organizationId,
    });
  } catch (reportErr) {
    console.warn('⚠️ Could not report to error reporter:', reportErr);
  }

  // Enviar respuesta apropiada
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      error: error.message,
      type: error.constructor.name,
      requestId,
    });
  }

  // Error genérico
  res.status(500).json({
    error: 'Internal Server Error',
    requestId,
    ...(process.env.NODE_ENV === 'development' && { details: error.message, stack: error.stack }),
  });
}

export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((error) => {
      console.error('🔴 Async Handler caught error:', error);
      errorHandlingMiddleware(error, req, res, next);
    });
  };
}
