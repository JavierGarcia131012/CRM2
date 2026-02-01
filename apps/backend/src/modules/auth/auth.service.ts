import * as bcrypt from '@node-rs/bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../shared/config/database.js';
import { env } from '../../shared/config/env.js';
import { UnauthorizedError, ConflictError } from '../../shared/utils/errors.js';
import { RefreshTokenService } from '../../shared/services/refresh-token.service.js';
import { AuditLogService } from '../../shared/services/audit-log.service.js';
import { logger } from '../../shared/utils/logger.js';
import { LoginInput, RegisterInput } from './auth.types.js';

export class AuthService {
  private refreshTokenService = new RefreshTokenService(prisma);
  private auditLogService = new AuditLogService(prisma);

  async login(data: LoginInput) {
    try {
      const user = await prisma.user.findUnique({
        where: { email: data.email },
        include: { 
          organization: true, 
          userRoles: { 
            include: { role: true } 
          } 
        },
      });

      if (!user || !user.isActive || user.deletedAt) {
        throw new UnauthorizedError('Credenciales inválidas');
      }

      const isValid = await bcrypt.compare(data.password, user.password);
      if (!isValid) {
        throw new UnauthorizedError('Credenciales inválidas');
      }

      const primaryRole = user.userRoles?.[0]?.role?.name || 'USER';

      const accessToken = jwt.sign(
        { 
          id: user.id, 
          email: user.email, 
          organizationId: user.organizationId, 
          role: primaryRole,
          isSuperAdmin: user.isSuperAdmin
        },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN }
      );

      const refreshToken = await this.refreshTokenService.createRefreshToken(user.id);

      await prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      }).catch(err => {
        logger.warn('Could not update lastLoginAt', err);
      });

      this.auditLogService.log({
        organizationId: user.organizationId,
        userId: user.id,
        action: 'READ',
        resourceType: 'User',
        resourceId: user.id,
        resourceName: user.email,
      }).catch(err => {
        logger.warn('Could not log audit', err);
      });

      logger.info('User logged in', { userId: user.id, email: user.email });

      return {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          role: primaryRole,
          isSuperAdmin: user.isSuperAdmin,
          organizationId: user.organizationId,
          organization: user.organization,
        },
      };
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        throw error;
      }
      logger.error('Login error', { error });
      throw error;
    }
  }

  async register(data: RegisterInput) {
    try {
      const existing = await prisma.user.findFirst({ 
        where: { 
          OR: [{ email: data.email }, { username: data.username }] 
        } 
      });
      
      if (existing) {
        throw new ConflictError('El email o username ya está registrado');
      }

      let organization = null;

      if (data.organizationId) {
        organization = await prisma.organization.findUnique({ 
          where: { id: data.organizationId } 
        });
      }
      
      if (!organization) {
        organization = await prisma.organization.findFirst();
      }
      
      if (!organization) {
        organization = await prisma.organization.create({
          data: {
            name: 'Default Organization',
            slug: `org-${Date.now()}`,
            email: data.email,
          },
        });
      }

      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await prisma.user.create({ 
        data: { 
          email: data.email,
          username: data.username,
          password: hashedPassword,
          firstName: data.firstName,
          lastName: data.lastName,
          organizationId: organization.id,
        }, 
        include: { organization: true, userRoles: { include: { role: true } } } 
      });

      if (!user.userRoles || user.userRoles.length === 0) {
        let defaultRole = await prisma.role.findFirst({
          where: {
            organizationId: user.organizationId,
            name: 'USER'
          }
        });
        
        if (!defaultRole) {
          defaultRole = await prisma.role.findFirst({
            where: { organizationId: user.organizationId }
          });
        }

        if (defaultRole) {
          await prisma.userRole.create({
            data: {
              userId: user.id,
              roleId: defaultRole.id,
            },
          }).catch(err => {
            logger.warn('Could not create user role', err);
          });
        }
      }

      const registeredRole = user.userRoles?.[0]?.role?.name || 'USER';
      const accessToken = jwt.sign(
        { 
          id: user.id, 
          email: user.email, 
          organizationId: user.organizationId, 
          role: registeredRole,
          isSuperAdmin: user.isSuperAdmin
        },
        env.JWT_SECRET,
        { expiresIn: env.JWT_EXPIRES_IN }
      );

      const refreshToken = await this.refreshTokenService.createRefreshToken(user.id);

      this.auditLogService.log({
        organizationId: user.organizationId,
        userId: user.id,
        action: 'CREATE',
        resourceType: 'User',
        resourceId: user.id,
        resourceName: user.email,
      }).catch(err => {
        logger.warn('Could not log audit', err);
      });

      logger.info('User registered successfully', { 
        userId: user.id, 
        email: user.email, 
        username: user.username 
      });

      return { 
        accessToken, 
        refreshToken,
        user: { 
          id: user.id, 
          email: user.email, 
          username: user.username, 
          role: registeredRole,
          isSuperAdmin: user.isSuperAdmin,
          organizationId: user.organizationId,
          organization: user.organization 
        } 
      };
    } catch (error) {
      if (error instanceof ConflictError) {
        throw error;
      }
      logger.error('Registration error', { error });
      throw error;
    }
  }

  async refreshAccessToken(refreshToken: string) {
    const { userId, organizationId } = await this.refreshTokenService.validateRefreshToken(refreshToken);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { organization: true, userRoles: { include: { role: true } } },
    });

    if (!user || !user.isActive || user.deletedAt) {
      throw new UnauthorizedError('Usuario inválido');
    }

    const userRole = user.userRoles?.[0]?.role?.name || 'USER';
    const accessToken = jwt.sign(
      { id: user.id, email: user.email, organizationId, role: userRole, isSuperAdmin: user.isSuperAdmin },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return { accessToken };
  }

  async logout(refreshToken: string) {
    await this.refreshTokenService.revokeRefreshToken(refreshToken);
  }
}
