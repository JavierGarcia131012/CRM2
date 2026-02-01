# 🎯 COMANDOS ÚTILES - REFERENCIA RÁPIDA

## 🚀 Iniciar Sistema (Completo)

### 1. Backend
```bash
cd apps/backend

# Instalar dependencias
npm install

# Generar tipos Prisma
npx prisma generate

# Aplicar migraciones (CRÍTICO FASE 2)
npx prisma migrate deploy
# o para desarrollo
npx prisma migrate dev --name description

# Iniciar servidor
npm run dev

# Ver logs en tiempo real
tail -f logs/app.log

# Ver logs con filtros
grep \"ERROR\" logs/app.log
grep \"USER_ID=123\" logs/app.log
```

### 2. Frontend
```bash
cd apps/frontend

# Instalar dependencias
npm install

# Iniciar dev server
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

### 3. Base de Datos
```bash
# Abrir Prisma Studio (UI visual)
npx prisma studio

# Ver tablas
\dt

# Ver datos de tabla
SELECT * FROM "AuditLog" LIMIT 10;
SELECT * FROM "User" LIMIT 10;

# Contar registros
SELECT TABLE_NAME, COUNT(*) FROM information_schema.tables GROUP BY TABLE_NAME;
```

---

## 🧪 Testing - Audit API

### A. Registrarse
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!",
    "username": "testuser",
    "organizationId": "org-test-123"
  }'

# Guardar el token retornado
TOKEN="eyJ..."
```

### B. Obtener Logs de Auditoría
```bash
# Últimos 10 logs
curl -X GET "http://localhost:3000/api/audit-logs?limit=10" \
  -H "Authorization: Bearer $TOKEN"

# Logs de un usuario específico
curl -X GET "http://localhost:3000/api/audit-logs?userId=USER_ID" \
  -H "Authorization: Bearer $TOKEN"

# Logs de un tipo de acción
curl -X GET "http://localhost:3000/api/audit-logs?action=CREATE&resourceType=Lead" \
  -H "Authorization: Bearer $TOKEN"

# Logs con rango de fechas
curl -X GET "http://localhost:3000/api/audit-logs?startDate=2026-01-20&endDate=2026-01-27" \
  -H "Authorization: Bearer $TOKEN"
```

### C. Historial de un Recurso
```bash
curl -X GET "http://localhost:3000/api/audit-logs/resource/Lead/LEAD_ID_123" \
  -H "Authorization: Bearer $TOKEN"

# Output: Todos los cambios realizados a ese Lead
```

### D. Actividad de Usuario
```bash
curl -X GET "http://localhost:3000/api/audit-logs/user/USER_ID/activity?days=7" \
  -H "Authorization: Bearer $TOKEN"

# Output: Todas las acciones de ese usuario en los últimos 7 días
```

### E. Estadísticas Dashboard
```bash
# Últimos 7 días
curl -X GET "http://localhost:3000/api/audit-logs/stats?days=7" \
  -H "Authorization: Bearer $TOKEN"

# Últimos 30 días
curl -X GET "http://localhost:3000/api/audit-logs/stats?days=30" \
  -H "Authorization: Bearer $TOKEN"

# Output JSON:
# {
#   "totalActions": 145,
#   "successRate": "99.31%",
#   "failureCount": 1,
#   "actionsByType": {...},
#   "topUsers": [...],
#   "recentErrors": [...]
# }
```

### F. Crear Lead (para test)
```bash
curl -X POST http://localhost:3000/api/leads \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Lead",
    "email": "lead@test.com",
    "status": "NEW",
    "source": "manual",
    "organizationId": "org-test-123"
  }'
```

---

## 📊 Consultas SQL Útiles

### Auditoría
```sql
-- Ver últimos 100 registros
SELECT * FROM "AuditLog" 
ORDER BY "createdAt" DESC 
LIMIT 100;

-- Acciones fallidas
SELECT * FROM "AuditLog"
WHERE "status" = 'FAILURE'
ORDER BY "createdAt" DESC;

-- Actividad por usuario (últimos 7 días)
SELECT "userId", "action", COUNT(*) as count
FROM "AuditLog"
WHERE "createdAt" > NOW() - INTERVAL '7 days'
GROUP BY "userId", "action"
ORDER BY count DESC;

-- Cambios en un Lead específico
SELECT "action", "changes", "createdAt"
FROM "AuditLog"
WHERE "resourceType" = 'Lead' AND "resourceId" = 'LEAD_ID'
ORDER BY "createdAt" DESC;

-- Estadísticas por tipo de acción
SELECT "action", COUNT(*) as count
FROM "AuditLog"
WHERE "createdAt" > NOW() - INTERVAL '30 days'
GROUP BY "action"
ORDER BY count DESC;

-- Usuarios más activos
SELECT "userId", COUNT(*) as totalActions
FROM "AuditLog"
WHERE "createdAt" > NOW() - INTERVAL '30 days'
GROUP BY "userId"
ORDER BY totalActions DESC
LIMIT 10;
```

### Tokens
```sql
-- Tokens expirados
SELECT * FROM "RefreshToken"
WHERE "expiresAt" < NOW();

-- Tokens revocados
SELECT * FROM "RefreshToken"
WHERE "revokedAt" IS NOT NULL;

-- Tokens activos de un usuario
SELECT * FROM "RefreshToken"
WHERE "userId" = 'USER_ID' 
  AND "expiresAt" > NOW()
  AND "revokedAt" IS NULL;
```

### Usuarios con Soft Delete
```sql
-- Usuarios activos
SELECT * FROM "User"
WHERE "deletedAt" IS NULL;

-- Usuarios eliminados (soft delete)
SELECT * FROM "User"
WHERE "deletedAt" IS NOT NULL;

-- Últimos logins
SELECT "id", "email", "lastLoginAt"
FROM "User"
ORDER BY "lastLoginAt" DESC
LIMIT 10;
```

---

## 🔧 Maintenance Tasks

### 1. Cleanup de Expired Tokens
```bash
# Script a ejecutar diariamente (scheduled task)
curl -X POST http://localhost:3000/api/maintenance/cleanup-tokens \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### 2. Backup de Auditoría
```bash
# Exportar últimos 30 días de logs
curl -X GET "http://localhost:3000/api/audit-logs/stats?days=30" \
  -H "Authorization: Bearer TOKEN" \
  > audit_backup_$(date +%Y%m%d).json

# Ver tamaño de tabla AuditLog
SELECT COUNT(*) FROM "AuditLog";
```

### 3. Limpieza de Logs
```bash
# Ver tamaño de log file
ls -lh logs/app.log

# Rotar logs (automático via Winston)
# Configurado en: src/shared/utils/logger.ts

# Ver espaciodisco usado
du -sh logs/
```

---

## 🐛 Debugging

### 1. Ver Logs en Tiempo Real
```bash
# Todo
tail -f logs/app.log

# Solo errores
tail -f logs/app.log | grep ERROR

# Solo advertencias
tail -f logs/app.log | grep WARN

# Con timestamp
tail -f logs/app.log | grep "2026-01-27"
```

### 2. Verificar Conexión a BD
```bash
# Desde terminal
psql -U postgres -h localhost -d crm_db

# Dentro de psql
\dt                        -- Ver tablas
\d "AuditLog"             -- Ver estructura
SELECT COUNT(*) FROM "AuditLog";  -- Contar filas
\q                        -- Salir
```

### 3. Verificar Performance
```bash
# Ver último resultado de PerformanceMonitor
# En console.log del servidor

# O crear endpoint para exportar stats
curl -X GET "http://localhost:3000/api/performance/stats" \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## 🚀 Deployment

### 1. Producción - Backend
```bash
# En servidor de producción
cd apps/backend

# Cargar variables de entorno
export NODE_ENV=production
export DATABASE_URL="postgresql://..."
export JWT_SECRET="..."

# Instalar dependencias
npm ci  # ci = clean install (mejor para producción)

# Generar tipos Prisma
npx prisma generate

# Aplicar migraciones
npx prisma migrate deploy

# Iniciar con PM2
pm2 start src/main.ts --name crm-backend

# Ver logs
pm2 logs crm-backend

# Restart
pm2 restart crm-backend

# Stop
pm2 stop crm-backend
```

### 2. Producción - Frontend
```bash
# Build
npm run build

# Output en dist/

# Serve con servidor estático
npm install -g serve
serve dist

# O con nginx
# Copiar dist/* a /var/www/crm-frontend/
# Configurar nginx para reescribir rutas a index.html
```

### 3. Database Backup
```bash
# Backup completo
pg_dump -U postgres -h localhost crm_db > backup_$(date +%Y%m%d_%H%M%S).sql

# Restore
psql -U postgres -h localhost crm_db < backup_2026-01-27.sql

# Backup solo estructura (sin datos)
pg_dump -U postgres -h localhost --schema-only crm_db > schema.sql
```

---

## 📋 Checklists

### Pre-Deploy Checklist
```bash
# Database
[ ] npx prisma migrate deploy
[ ] Backup creado
[ ] Migration test pass

# Backend
[ ] npm run build (si aplica)
[ ] npm run test (si existe)
[ ] node src/main.ts (test manual)
[ ] Logs clean
[ ] Performance acceptable

# Frontend  
[ ] npm run build
[ ] npm run test
[ ] Build size reasonable
[ ] No console errors

# Deployment
[ ] .env correctamente configurado
[ ] Secrets en place
[ ] CDN/cache limpiado
[ ] Monitoring alerts configured
[ ] Rollback plan ready
```

### Post-Deploy Checklist
```bash
# Verification
[ ] Health check: GET /health
[ ] API endpoints responding
[ ] Database connected
[ ] Logs flowing

# Monitoring
[ ] Alert system active
[ ] Dashboard accessible
[ ] Error rate normal
[ ] Performance metrics normal

# Communication
[ ] Team notified
[ ] Stakeholders informed
[ ] Documentation updated
[ ] Incident response ready
```

---

## 🆘 Emergency Commands

### Si el servidor cae
```bash
# Verificar proceso
ps aux | grep node

# Kill proceso si needed
kill -9 PID

# Restart backend
cd apps/backend
npm run dev

# O con PM2
pm2 restart crm-backend
```

### Si hay error en migraciones
```bash
# Ver estado actual
npx prisma migrate status

# Si migration falla, rollback
npx prisma migrate resolve --rolled-back "name-of-migration"

# Luego reintenta
npx prisma migrate deploy
```

### Si BD está corrupta
```bash
# Restaurar del backup
psql -U postgres -h localhost crm_db < backup_clean.sql

# O si hay constraints violados
psql -U postgres -h localhost crm_db
> ALTER TABLE "AuditLog" DISABLE TRIGGER ALL;
> TRUNCATE TABLE "AuditLog";
> ALTER TABLE "AuditLog" ENABLE TRIGGER ALL;
```

---

## 📞 Troubleshooting

### Error: "Cannot find module"
```bash
# Solución
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Error: "EADDRINUSE: address already in use :::3000"
```bash
# Encontrar proceso en puerto
lsof -i :3000

# Kill
kill -9 PID

# O cambiar puerto
PORT=3001 npm run dev
```

### Error: "Database connection refused"
```bash
# Verificar BD running
systemctl status postgresql

# Verificar credentials en .env
cat .env | grep DATABASE_URL

# Test connection
psql -U postgres -h localhost -d postgres
```

### Error: "CORS error in browser"
```bash
# Verificar CORS_ORIGINS en .env
cat .env | grep CORS_ORIGINS

# Debe incluir http://localhost:3000 para desarrollo

# Si está mal, reiniciar backend
npm run dev
```

---

## 📚 Documentación Rápida

| Documento | Contenido |
|-----------|----------|
| FASE_2_OBSERVABILIDAD_COMPLETA.md | Arquitectura y componentes |
| AUDIT_OBSERVABILITY_QUICK_GUIDE.md | Cómo usar auditoría |
| PROXIMO_FASE_3_INSTRUCCIONES.md | Próximos pasos |
| Este archivo | Comandos útiles |

---

## 🔗 Links Útiles

- **Backend Local:** http://localhost:3000
- **Frontend Local:** http://localhost:5173
- **Prisma Studio:** http://localhost:5555
- **API Docs:** [Swagger si está configurado]

---

**Última Actualización:** 27 de Enero 2026
**Version:** 1.0
**Estado:** ✅ LISTA PARA USAR
