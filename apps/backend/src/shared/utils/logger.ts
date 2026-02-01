import winston from 'winston';
import { env } from '../config/env.js';

/**
 * Configuración de Logger Winston
 * 
 * Características:
 * - Múltiples transports (archivo y consola)
 * - Niveles de log configurables
 * - Formato personalizado con timestamps
 * - Errores capturados en archivos separados
 */

const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  debug: 4,
};

const colors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  http: 'magenta',
  debug: 'white',
};

winston.addColors(colors);

const format = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss:ms' }),
  winston.format.colorize({ all: true }),
  winston.format.printf(
    (info) => {
      const { timestamp, level, message, ...args } = info;
      const ts = timestamp?.slice(0, 19).replace('T', ' ');
      const meta = Object.keys(args).length ? JSON.stringify(args, null, 2) : '';
      return `${ts} [${level}]: ${message} ${meta}`;
    }
  )
);

const transports = [
  // Consola en desarrollo
  ...(env.isDevelopment
    ? [
        new winston.transports.Console({
          level: 'debug',
        }),
      ]
    : [
        new winston.transports.Console({
          level: 'error',
        }),
      ]),

  // Archivo general
  new winston.transports.File({
    filename: 'logs/error.log',
    level: 'error',
    format: winston.format.uncolorize(),
  }),

  new winston.transports.File({
    filename: 'logs/all.log',
    format: winston.format.uncolorize(),
  }),

  // Archivo combinado
  ...(env.isDevelopment
    ? [
        new winston.transports.File({
          filename: 'logs/combined.log',
          format: winston.format.uncolorize(),
        }),
      ]
    : []),
];

export const logger = winston.createLogger({
  level: env.isDevelopment ? 'debug' : 'warn',
  levels,
  format,
  transports,
  exceptionHandlers: [
    new winston.transports.File({ filename: 'logs/exceptions.log' }),
  ],
  rejectionHandlers: [
    new winston.transports.File({ filename: 'logs/rejections.log' }),
  ],
});

/**
 * Métodos de conveniencia para logging
 */
const loggerInstance = {
  error: (message: string, meta?: any) => logger.error(message, meta),
  warn: (message: string, meta?: any) => logger.warn(message, meta),
  info: (message: string, meta?: any) => logger.info(message, meta),
  http: (message: string, meta?: any) => logger.http(message, meta),
  debug: (message: string, meta?: any) => logger.debug(message, meta),
};

export default loggerInstance;
