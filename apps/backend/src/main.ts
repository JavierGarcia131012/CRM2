import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './shared/config/env.js';
import { connectDatabase, disconnectDatabase } from './shared/config/database.js';
import { disconnectRedis } from './shared/config/redis.js';
import { logger } from './shared/utils/logger.js';
import { errorHandler } from './shared/middleware/error.middleware.js';
import { errorHandlingMiddleware } from './shared/middleware/error-handling.middleware.js';
import { auditMiddleware } from './shared/middleware/audit.middleware.js';

// Importar rutas
import authRoutes from './modules/auth/auth.routes.js';
import posRoutes from './modules/pos/pos.routes.js';
import inventoryRoutes from './modules/inventory/inventory.routes.js';
import accountingRoutes from './modules/accounting/accounting.routes.js';
import cashRegisterRoutes from './modules/cash-register/cash-register.routes.js';
import crmRoutes from './modules/crm/crm.routes.js';
import { leadsRouter } from './modules/leads/leads.routes.js';
import { auditRouter } from './shared/routes/audit.routes.js';

const app = express();

// ✅ CORS mejorado con validación
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
];

const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (!origin || allowedOrigins.includes(origin) || env.NODE_ENV === 'development') {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  exposedHeaders: ['Content-Range', 'X-Content-Range', 'Authorization'],
  maxAge: 86400,
  optionsSuccessStatus: 204,
};

// Middleware de seguridad y configuración
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors(corsOptions));

// Middleware adicional para preflight
app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,PATCH,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization,X-Requested-With');
    return res.status(204).end();
  }
  next();
});

// Rate limiting: 1000 peticiones por 15 minutos en desarrollo
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 1000, skip: () => env.NODE_ENV === 'development' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Middleware de auditoría (capturar contexto de solicitud)
app.use(auditMiddleware);

// Health check
app.get('/health', (_, res) => res.json({ 
  status: 'ok', 
  timestamp: new Date().toISOString(),
  version: '2.0.0',
  modules: [
    'auth',
    'pos',
    'inventory',
    'accounting',
    'cash-register',
    'crm',
    'leads'
  ]
}));

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/pos', posRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/cash-register', cashRegisterRoutes);
app.use('/api/leads', leadsRouter);
app.use('/api/crm', crmRoutes);
app.use('/api/audit-logs', auditRouter);

// Manejo de rutas no encontradas y errores
app.use((req, res) => res.status(404).json({ 
  success: false, 
  message: 'Ruta no encontrada',
  path: req.path
}));
app.use(errorHandler);
app.use(errorHandlingMiddleware);

async function startServer() {
  try {
    await connectDatabase();
    const server = app.listen(env.PORT, () => {
      logger.info(`🚀 Servidor corriendo en http://localhost:${env.PORT}`);
      logger.info(`📊 Ambiente: ${env.NODE_ENV}`);
      logger.info(`🔐 CORS habilitado para: ${env.CORS_ORIGINS}`);
      logger.info(`✅ Módulos activos: Auth, POS, Inventory, Accounting, Cash Register, CRM, Leads`);
    });
    
    const shutdown = async (signal: string) => {
      logger.info(`${signal} recibido, cerrando servidor...`);
      server.close(async () => {
        await disconnectDatabase();
        await disconnectRedis();
        logger.info('Servidor cerrado correctamente');
        process.exit(0);
      });
    };
    
    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    logger.error('Error al iniciar servidor:', error);
    process.exit(1);
  }
}

startServer();
