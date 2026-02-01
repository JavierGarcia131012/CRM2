import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';
import { env } from '../config/env.js';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('🔴 ERROR HANDLER CAUGHT:', err);

  logger.error('Error:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
  });

  if (err instanceof AppError) {
    console.log(`📤 Responding with AppError: ${err.statusCode} - ${err.message}`);
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err instanceof Error && 'errors' in err && { errors: (err as any).errors }),
    });
  }

  console.log(`📤 Responding with generic error: 500`);
  return res.status(500).json({
    success: false,
    message: env.isDevelopment ? err.message : 'Error interno del servidor',
    ...(env.isDevelopment && { stack: err.stack, details: err.toString() }),
  });
};
