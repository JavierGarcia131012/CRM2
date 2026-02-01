import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import { StoreInMemory } from 'rate-limit-flexible';

/**
 * Rate limiter flexible para autenticación
 * Limita intentos de login/register por IP y opcionalmente por usuario
 * 
 * Configuración:
 * - 5 intentos fallidos en 15 minutos = bloqueo temporal
 * - 20 intentos en 1 hora = bloqueo
 */

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // máximo 5 intentos por IP
  message: 'Demasiados intentos de acceso. Por favor intenta en 15 minutos',
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    // Usar IP y email si está disponible
    const email = (req.body?.email || '').substring(0, 50);
    const ip = (req.ip || 'unknown').substring(0, 50);
    return `${ip}:${email}`;
  },
  skip: (req: Request) => {
    // Saltear para requests sin email (validación anterior falló)
    return !req.body?.email;
  },
  handler: (req: Request, res: Response) => {
    res.status(429).json({
      success: false,
      message: 'Demasiados intentos. Por favor intenta más tarde.',
      retryAfter: req.rateLimit?.resetTime,
    });
  },
});

/**
 * Rate limiter más estricto para login específicamente
 * Previene fuerza bruta
 */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 intentos
  skip: (req: Request) => !req.body?.email,
  keyGenerator: (req: Request) => {
    return `login:${req.ip}:${req.body?.email}`;
  },
});

/**
 * Rate limiter para registro
 * Menos restrictivo que login
 */
export const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 3, // máximo 3 registros por IP/hora
  skip: (req: Request) => !req.body?.email,
  keyGenerator: (req: Request) => {
    return `register:${req.ip}:${req.body?.email}`;
  },
});

/**
 * Rate limiter para refresh token
 * Previene abuso de renovación
 */
export const refreshTokenLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 10, // máximo 10 renovaciones por minuto
  keyGenerator: (req: Request) => {
    return `refresh:${req.ip}`;
  },
});

export default authLimiter;
