import { Response, NextFunction } from 'express';
import { AuthService } from './auth.service.js';
import { AuthRequest } from '../../shared/middleware/auth.middleware.js';
import { successResponse } from '../../shared/utils/response.js';
import { ValidationError } from '../../shared/utils/errors.js';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Contraseña requerida'),
});

const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token requerido'),
});

export class AuthController {
  private authService = new AuthService();

  login = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const validated = loginSchema.parse(req.body);
      const result = await this.authService.login(validated);
      successResponse(res, result, 'Login exitoso');
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string[]> = {};
        error.errors.forEach((err) => {
          const path = err.path.join('.');
          if (!fieldErrors[path]) fieldErrors[path] = [];
          fieldErrors[path].push(err.message);
        });
        return next(new ValidationError('Errores de validación', fieldErrors));
      }
      next(error);
    }
  };

  register = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const result = await this.authService.register(req.body);
      successResponse(res, result, 'Usuario registrado exitosamente', 201);
    } catch (error) {
      next(error);
    }
  };

  refresh = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = refreshTokenSchema.parse(req.body);
      const result = await this.authService.refreshAccessToken(refreshToken);
      successResponse(res, result, 'Token renovado exitosamente');
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = refreshTokenSchema.parse(req.body);
      await this.authService.logout(refreshToken);
      successResponse(res, {}, 'Sesión cerrada correctamente');
    } catch (error) {
      next(error);
    }
  };
}
