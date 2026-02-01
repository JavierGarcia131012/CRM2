import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger.js';

/**
 * Singleton pattern para Prisma Client
 * 
 * Asegura que solo haya UNA instancia de conexión a la base de datos
 * en toda la aplicación, evitando connection leaks y mejorando performance.
 * 
 * Uso:
 *   import { getPrisma } from './prisma.js';
 *   const prisma = getPrisma();
 */

let prismaInstance: PrismaClient | null = null;

export function getPrisma(): PrismaClient {
  if (!prismaInstance) {
    prismaInstance = new PrismaClient({
      log: [
        {
          emit: 'event',
          level: 'query',
        },
        {
          emit: 'event',
          level: 'error',
        },
        {
          emit: 'event',
          level: 'warn',
        },
      ],
    });

    // Event listeners para logging
    prismaInstance.$on('query', (e: any) => {
      logger.debug(`Query: ${e.query}`, {
        duration: `${e.duration}ms`,
      });
    });

    prismaInstance.$on('error', (e: any) => {
      logger.error(`Prisma Error: ${e.message}`);
    });

    prismaInstance.$on('warn', (e: any) => {
      logger.warn(`Prisma Warning: ${e.message}`);
    });

    logger.info('🔌 Prisma Client initialized (singleton)');
  }

  return prismaInstance;
}

/**
 * Desconectar Prisma (útil para graceful shutdown)
 */
export async function disconnectPrisma(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
    logger.info('🔌 Prisma Client disconnected');
  }
}

/**
 * Obtener la instancia actual (si existe)
 */
export function getPrismaInstance(): PrismaClient | null {
  return prismaInstance;
}
