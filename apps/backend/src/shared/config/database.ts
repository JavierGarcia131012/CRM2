import { getPrisma, disconnectPrisma } from './prisma.js';
import { logger } from '../utils/logger.js';

/**
 * Export del Prisma singleton
 * Usar en lugar de crear nuevas instancias de PrismaClient
 */
export const prisma = getPrisma();

/**
 * Conectar a la base de datos
 * Se llama una sola vez al iniciar el servidor
 */
export async function connectDatabase() {
  try {
    await prisma.$connect();
    logger.info('✅ Database connected');
  } catch (error) {
    logger.error('❌ Database connection failed:', error);
    process.exit(1);
  }
}

/**
 * Desconectar de la base de datos
 * Se llama al hacer graceful shutdown del servidor
 */
export async function disconnectDatabase() {
  await disconnectPrisma();
  logger.info('✅ Database disconnected');
}
