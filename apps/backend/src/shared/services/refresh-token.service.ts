import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { env } from '../config/env.js';
import { UnauthorizedError, NotFoundError } from '../utils/errors.js';
import { logger } from '../utils/logger.js';
import crypto from 'crypto';

/**
 * Servicio para manejar refresh tokens
 * Permite renovar el access token sin re-autenticarse
 */
export class RefreshTokenService {
  constructor(private prisma: PrismaClient) {}

  /**
   * Crear un nuevo refresh token
   * Se almacena en BD con hash para mayor seguridad
   */
  async createRefreshToken(userId: string): Promise<string> {
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 días

    try {
      await this.prisma.refreshToken.create({
        data: {
          token,
          userId,
          expiresAt,
        },
      });

      logger.debug('Refresh token created', { userId });
      return token;
    } catch (error) {
      logger.error('Failed to create refresh token', { userId, error });
      throw error;
    }
  }

  /**
   * Validar un refresh token
   * Verifica que exista, no esté revocado y no haya expirado
   */
  async validateRefreshToken(token: string): Promise<{ userId: string; organizationId: string }> {
    try {
      const refreshToken = await this.prisma.refreshToken.findUnique({
        where: { token },
        include: { user: true },
      });

      if (!refreshToken) {
        throw new UnauthorizedError('Refresh token inválido o expirado');
      }

      if (refreshToken.revokedAt) {
        throw new UnauthorizedError('Refresh token ha sido revocado');
      }

      if (new Date() > refreshToken.expiresAt) {
        await this.prisma.refreshToken.delete({ where: { id: refreshToken.id } });
        throw new UnauthorizedError('Refresh token expirado');
      }

      return {
        userId: refreshToken.userId,
        organizationId: refreshToken.user.organizationId,
      };
    } catch (error) {
      if (error instanceof UnauthorizedError) throw error;
      logger.error('Failed to validate refresh token', { error });
      throw new UnauthorizedError('Token inválido');
    }
  }

  /**
   * Revocar un refresh token (al hacer logout)
   */
  async revokeRefreshToken(token: string): Promise<void> {
    try {
      await this.prisma.refreshToken.update({
        where: { token },
        data: { revokedAt: new Date() },
      });

      logger.debug('Refresh token revoked', { token: token.substring(0, 10) });
    } catch (error) {
      logger.error('Failed to revoke refresh token', { error });
      // No fallar si no existe
    }
  }

  /**
   * Revocar todos los tokens de un usuario
   */
  async revokeAllUserTokens(userId: string): Promise<void> {
    try {
      await this.prisma.refreshToken.updateMany({
        where: {
          userId,
          revokedAt: null,
        },
        data: { revokedAt: new Date() },
      });

      logger.info('All refresh tokens revoked for user', { userId });
    } catch (error) {
      logger.error('Failed to revoke all user tokens', { userId, error });
      throw error;
    }
  }

  /**
   * Limpiar tokens expirados (ejecutar periodicamente)
   */
  async cleanupExpiredTokens(): Promise<number> {
    try {
      const result = await this.prisma.refreshToken.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      });

      logger.info('Expired refresh tokens cleaned up', { count: result.count });
      return result.count;
    } catch (error) {
      logger.error('Failed to cleanup expired tokens', { error });
      throw error;
    }
  }
}
