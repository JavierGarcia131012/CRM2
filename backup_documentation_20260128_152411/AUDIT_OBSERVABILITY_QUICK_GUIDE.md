# 📊 Guía Rápida de Auditoría y Observabilidad

## Para Developers

### 1. Loguear una operación en un servicio

```typescript
import { ServiceLogger } from '../../shared/utils/service-logger.js';
import { PerformanceMonitor } from '../../shared/utils/performance-monitor.js';

class MiService {
  private serviceLogger = new ServiceLogger('MiService');

  async obtenerDatos(id: string) {
    // Medir performance automáticamente
    const result = await PerformanceMonitor.measure('MiService.obtenerDatos', 
      async () => {
        return this.serviceLogger.logQuery('Datos', async () => {
          return await prisma.miModelo.findUnique({ where: { id } });
        });
      },
      { userId: '123' }
    );
    return result;
  }

  async crearDatos(data: any) {
    return this.serviceLogger.logCreate('MiModelo', async () => {
      return await prisma.miModelo.create({ data });
    });
  }

  async actualizarDatos(id: string, data: any) {
    return this.serviceLogger.logUpdate('MiModelo', id, async () => {
      return await prisma.miModelo.update({ where: { id }, data });
    });
  }
}
```

### 2. Registrar acción en auditoría

```typescript
import { AuditLogService } from '../../shared/services/audit-log.service.js';
import { AuditAction } from '@prisma/client';

const auditLogService = new AuditLogService();

// Después de crear un recurso
await auditLogService.log({
  organizationId: '123',
  userId: '456',
  action: AuditAction.CREATE,
  resourceType: 'Lead',
  resourceId: lead.id,
  resourceName: lead.name,
  changes: {
    before: null,
    after: lead
  }
});

// Después de actualizar
await auditLogService.log({
  organizationId: '123',
  userId: '456',
  action: AuditAction.UPDATE,
  resourceType: 'Lead',
  resourceId: lead.id,
  resourceName: lead.name,
  changes: {
    before: oldLead,
    after: newLead
  }
});

// Cuando ocurre un error
await auditLogService.log({
  organizationId: '123',
  userId: '456',
  action: AuditAction.CREATE,
  resourceType: 'Lead',
  resourceId: '?',
  status: AuditStatus.FAILURE,
  errorMessage: 'Lead validation failed'
});
```

### 3. Reportar un error

```typescript
import { ErrorReporter } from '../../shared/utils/error-reporter.js';

try {
  // Tu código
} catch (error) {
  ErrorReporter.captureException(error, {
    operation: 'create_lead',
    userId: '123',
    organizationId: '456'
  });
  
  // Para errores específicos
  ErrorReporter.captureMessage('Operación crítica fallida', 'error');
}
```

---

## Para Administradores

### 1. Ver registros de auditoría

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/audit-logs?action=CREATE&resourceType=Lead&limit=10"
```

### 2. Ver historial de cambios de un recurso

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/audit-logs/resource/Lead/lead-id-123"
```

### 3. Ver actividad de un usuario

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/audit-logs/user/user-id-456/activity"
```

### 4. Obtener estadísticas del dashboard

```bash
curl -H "Authorization: Bearer <token>" \
  "http://localhost:3000/api/audit-logs/stats?days=7"
```

---

## Para Analistas de Datos

### Consultas útiles a la base de datos

```sql
-- Últimos 100 registros de auditoría
SELECT * FROM "AuditLog" 
ORDER BY "createdAt" DESC 
LIMIT 100;

-- Actividad por usuario en los últimos 7 días
SELECT "userId", COUNT(*) as "totalActions"
FROM "AuditLog"
WHERE "createdAt" > NOW() - INTERVAL '7 days'
GROUP BY "userId"
ORDER BY "totalActions" DESC;

-- Acciones fallidas
SELECT * FROM "AuditLog"
WHERE status = 'FAILURE'
ORDER BY "createdAt" DESC;

-- Cambios en un recurso específico
SELECT "action", "changes", "createdAt"
FROM "AuditLog"
WHERE "resourceType" = 'Lead' AND "resourceId" = 'lead-id-123'
ORDER BY "createdAt";

-- Estadísticas por tipo de recurso
SELECT "resourceType", COUNT(*) as "totalActions"
FROM "AuditLog"
WHERE "createdAt" > NOW() - INTERVAL '30 days'
GROUP BY "resourceType"
ORDER BY "totalActions" DESC;
```

---

## Dashboard de Auditoría

Acceder en: `http://localhost:3000/audit-dashboard`

**Funcionalidades:**
- 📊 Métricas principales (total acciones, tasa éxito, errores)
- 📈 Gráficos de distribución de acciones
- 👥 Ranking de usuarios más activos
- ⚠️ Listado de errores recientes
- 📅 Filtro por período (1, 7, 30 días)

---

## Performance Monitoring

### Verificar estadísticas de performance

```typescript
import { PerformanceMonitor } from '../../shared/utils/performance-monitor.js';

// En un endpoint o scheduled task
const stats = PerformanceMonitor.getStats('Leads.getAllLeads');
console.log(stats);
// Output:
// {
//   count: 145,
//   successRate: '99.31%',
//   avgDuration: '234.56ms',
//   minDuration: '45ms',
//   maxDuration: '2341ms',
//   p95Duration: '845.23ms',
//   p99Duration: '1203.45ms'
// }
```

---

## Logging Levels

```typescript
import { logger } from '../../shared/utils/logger.js';

// DEBUG - información detallada para debugging
logger.debug('Operación iniciada', { param1: 'valor1' });

// INFO - eventos importantes
logger.info('Usuario logueado', { userId: '123' });

// WARN - advertencias, operaciones fallidas recuperables
logger.warn('Reintento de conexión', { attempt: 2 });

// ERROR - errores que necesitan atención
logger.error('Error en operación', { error: 'message' });
```

---

## Troubleshooting

### 1. Los logs no aparecen
- Verificar que `NODE_ENV` no esté en `silent`
- Revisar permisos de carpeta `logs/`
- Verificar que el servicio esté utilizando `ServiceLogger`

### 2. Auditoría no registra cambios
- Verificar que el middleware de auditoría esté integrado en `main.ts`
- Confirmar que `AuditLogService` está inicializado en el servicio
- Revisar que la base de datos tenga la tabla `AuditLog`

### 3. Performance lento
- Ejecutar `PerformanceMonitor.getStats()` para identificar operaciones lentas
- Revisar si hay queries N+1 en Prisma
- Considerar agregar índices en base de datos

### 4. Errores no reportados
- Verificar que `errorHandlingMiddleware` esté en `main.ts`
- Confirmar que el servicio tiene acceso a `ErrorReporter`
- Para Sentry, descomenta las líneas en `error-reporter.ts`

---

## Mejores Prácticas

✅ **Hacer:**
- Loguear acciones críticas (CREATE, UPDATE, DELETE, CONVERT)
- Incluir userId y organizationId en contexto
- Usar niveles de log apropiados
- Sanitizar datos sensibles
- Medir operaciones largas (> 1s)

❌ **NO hacer:**
- Loguear passwords o tokens
- Crear logs para cada lectura trivial
- Loguear en bucles ajustados
- Guardar datos personales innecesarios
- Reportar errores de validación como exceptions

---

## Próximos Pasos

1. **Alertas Automáticas**: Configura alertas cuando:
   - Tasa de error > 1%
   - Operación > 5 segundos
   - Más de 100 intentos fallidos de login

2. **Exportar Datos**: Crea reportes diarios de auditoría

3. **Integrar Sentry**: Para error tracking en producción

4. **Dashboards**: Personaliza visualizaciones según nécessidad

---

**Última actualización:** 27 de Enero 2026
