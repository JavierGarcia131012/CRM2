import { createClient, RedisClientType } from 'redis';
import { env } from './env.js';
import { logger } from '../utils/logger.js';

/**
 * Singleton Redis Client
 * Maneja la conexión a Redis para caching y sesiones
 */
let redisClient: RedisClientType | null = null;

/**
 * Obtener instancia de Redis
 * Crea la conexión si no existe
 */
export async function getRedisClient(): Promise<RedisClientType> {
  if (redisClient && redisClient.isOpen) {
    return redisClient;
  }

  try {
    redisClient = createClient({
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      password: env.REDIS_PASSWORD || undefined,
      socket: {
        reconnectStrategy: (retries: number) => {
          if (retries > 10) {
            logger.error('Redis connection retries exceeded');
            return new Error('Redis max retries exceeded');
          }
          return retries * 100;
        },
      },
    });

    redisClient.on('error', (err: any) => logger.error('Redis Client Error:', err));
    redisClient.on('connect', () => logger.info('✅ Redis Client Connected'));
    redisClient.on('reconnecting', () => logger.warn('⚠️ Redis Client Reconnecting...'));

    await redisClient.connect();
    logger.info(`🔴 Redis conectado en ${env.REDIS_HOST}:${env.REDIS_PORT}`);

    return redisClient;
  } catch (error) {
    logger.error('Error al conectar a Redis:', error);
    // En desarrollo, continuamos sin Redis
    if (env.isDevelopment) {
      logger.warn('⚠️ Redis no disponible en desarrollo. Algunas características estarán deshabilitadas.');
      return null as any;
    }
    throw error;
  }
}

/**
 * Desconectar Redis
 */
export async function disconnectRedis(): Promise<void> {
  if (redisClient) {
    try {
      await redisClient.quit();
      redisClient = null;
      logger.info('✅ Redis desconectado');
    } catch (error) {
      logger.error('Error al desconectar Redis:', error);
    }
  }
}

/**
 * Obtener instancia actual
 */
export function getRedisInstance(): RedisClientType | null {
  return redisClient;
}

/**
 * Cache helpers
 */
export const cacheService = {
  async set(key: string, value: any, exSeconds = 3600): Promise<void> {
    try {
      const client = await getRedisClient();
      if (!client) return;
      
      const serialized = JSON.stringify(value);
      await client.setEx(key, exSeconds, serialized);
    } catch (error) {
      logger.error(`Cache SET error for key ${key}:`, error);
    }
  },

  async get(key: string): Promise<any | null> {
    try {
      const client = await getRedisClient();
      if (!client) return null;
      
      const value = await client.get(key);
      return value ? JSON.parse(value) : null;
    } catch (error) {
      logger.error(`Cache GET error for key ${key}:`, error);
      return null;
    }
  },

  async del(key: string): Promise<void> {
    try {
      const client = await getRedisClient();
      if (!client) return;
      
      await client.del(key);
    } catch (error) {
      logger.error(`Cache DEL error for key ${key}:`, error);
    }
  },

  async invalidate(pattern: string): Promise<void> {
    try {
      const client = await getRedisClient();
      if (!client) return;
      
      const keys = await client.keys(pattern);
      if (keys.length > 0) {
        await client.del(keys);
      }
    } catch (error) {
      logger.error(`Cache INVALIDATE error for pattern ${pattern}:`, error);
    }
  },
};
