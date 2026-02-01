import type { User, UserRole } from '@prisma/client';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        username: string;
        role: UserRole;
        organizationId: string;
        firstName?: string;
        lastName?: string;
      };
    }
  }
}

export interface AuthTokenPayload {
  userId: string;
  email: string;
  organizationId: string;
  role: UserRole;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  email: string;
  username: string;
  password: string;
  firstName?: string;
  lastName?: string;
  organizationName: string;
  organizationSlug: string;
}

export {};
