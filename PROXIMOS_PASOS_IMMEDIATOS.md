# 🚀 PRÓXIMOS PASOS - DESPUÉS DE LAS CORRECCIONES

## ⚡ Acciones Inmediatas (En Orden)

### Paso 1: Detener los Contenedores Actuales
```powershell
cd d:\Github\CRM\infra\docker
docker-compose -f docker-compose.dev.yml down
```

**Esperado:**
```
crm-frontend exited with code 0
crm-backend exited with code 0
crm-postgres exited with code 0
crm-redis exited with code 0
Removing crm-frontend
Removing crm-backend
Removing crm-postgres
Removing crm-redis
Removing network crm-network
```

---

### Paso 2: Reconstruir Contenedores (Importante!)
```powershell
docker-compose -f docker-compose.dev.yml up --build -d
```

**Esperar hasta ver:**
```
✓ Container crm-postgres  Started
✓ Container crm-redis     Started
✓ Container crm-backend   Started
✓ Container crm-frontend  Started
```

O para ver logs en vivo:
```powershell
docker-compose -f docker-compose.dev.yml up --build
```

---

### Paso 3: Verificar que está Funcionando
```powershell
# En una nueva terminal
docker ps
```

**Esperado - Todos los contenedores corriendo:**
```
STATUS: Up 2 minutes
```

---

### Paso 4: Ver Logs del Backend
```powershell
docker logs crm-backend -f
```

**Buscar estos mensajes:**
```
✅ Modules active: Auth, POS, Inventory, Accounting, Cash Register, CRM, Leads
🔐 CORS enabled for: http://localhost:5173,http://frontend:5173
🚀 Server running on http://localhost:3000
```

---

### Paso 5: Abrir en Navegador
```
http://localhost:5173
```

**Si todo está bien, verás:**
- ✅ Página de login cargando correctamente
- ✅ Sin errores en la consola
- ✅ Sin errores 404 en Network tab

---

## 🔍 Verificación en DevTools (F12)

### Paso 6: Abrir Console
**Esperar:**
- ❌ NO debe haber errores en rojo
- ❌ NO debe haber "CORS" errors
- ❌ NO debe haber "404" errors

### Paso 7: Abrir Network Tab
**Buscar:**
- ✅ Peticiones a `/api/...` (no `/api/api/...`)
- ✅ Todas con status 200, 201, 400, 401, etc. (VÁLIDOS)
- ❌ NO debe haber 404 en `/api/api/...`

### Paso 8: Hacer Login
Usar credenciales de `.env`:
```
Email: admin@miempresa.com
Password: Admin123!
```

**Si todo funciona:**
- ✅ Debe redireccionar a Dashboard
- ✅ Dashboard carga con datos
- ✅ LocalStorage tiene "token" y "user"

---

## 📋 Pruebas de Funcionalidad

### Test 1: Dashboard
```
Navegar a: http://localhost:5173/dashboard
```
- ✅ Carga gráficos
- ✅ Muestra métricas
- ✅ Sin errores API

### Test 2: Leads
```
Navegar a: http://localhost:5173/leads
Network tab: Espera GET /api/leads
```
- ✅ Carga lista de leads
- ✅ Request es a `/api/leads` (no `/api/api/leads`)
- ✅ Response status 200

### Test 3: Inventory
```
Navegar a: http://localhost:5173/inventory
Network tab: Espera GET /api/inventory/products
```
- ✅ Carga lista de productos
- ✅ Request correcto
- ✅ Response status 200

### Test 4: Accounting
```
Navegar a: http://localhost:5173/accounting
Network tab: Espera GET /api/accounting/accounts
```
- ✅ Carga cuentas contables
- ✅ Request correcto
- ✅ Response status 200

---

## ⚠️ Si Algo No Funciona

### Error: "Connection refused" o "Cannot reach backend"
```powershell
# Ver logs del backend
docker logs crm-backend

# Ver logs del frontend
docker logs crm-frontend

# Ver si los puertos están abiertos
netstat -ano | findstr :3000
netstat -ano | findstr :5173
```

**Soluciones:**
1. Asegurar que los puertos 3000 y 5173 estén libres
2. Hacer `docker-compose down` y `up --build` nuevamente
3. Si persiste, limpiar todo: `docker system prune -f`

---

### Error: "401 Unauthorized" o "CORS error"
```powershell
# Verificar CORS_ORIGINS en .env
cat infra/docker/.env | findstr CORS_ORIGINS

# Debe mostrar:
# CORS_ORIGINS=http://localhost:5173,http://frontend:5173
```

---

### Error: "404 /api/api/leads" o rutas duplicadas
Este error significa que las correcciones no fueron aplicadas correctamente.

**Verificar:**
```powershell
# En apps/frontend/src/modules/leads/leads.api.ts
# Buscar por:
- /api/leads  (❌ MALO - debe estar removido)
+ /leads      (✅ BIEN - así debe estar)

# En apps/frontend/src/modules/accounting/accounting.api.ts
# Buscar por:
- /api/accounting (❌ MALO - debe estar removido)
+ /accounting    (✅ BIEN - así debe estar)
```

Si encuentras `/api/api/`, repite las correcciones manualmente.

---

### Error: "VITE_API_URL not defined"
```powershell
# Verificar que .env tiene la variable
cat apps/frontend/.env | findstr VITE_API_URL

# Debe mostrar:
# VITE_API_URL=/api
```

---

## 📊 Comandos Útiles para Debug

### Ver todos los logs
```powershell
docker-compose -f infra/docker/docker-compose.dev.yml logs -f
```

### Ver logs de un servicio específico
```powershell
docker logs crm-backend -f
docker logs crm-frontend -f
docker logs crm-postgres -f
docker logs crm-redis -f
```

### Entrar a un contenedor
```powershell
docker exec -it crm-backend sh
docker exec -it crm-frontend sh
```

### Ver estado de servicios
```powershell
docker-compose -f infra/docker/docker-compose.dev.yml ps
```

### Reiniciar un servicio
```powershell
docker-compose -f infra/docker/docker-compose.dev.yml restart crm-frontend
```

### Limpiar todo (⚠️ destructivo)
```powershell
docker-compose -f infra/docker/docker-compose.dev.yml down -v
docker system prune -f
docker volume prune -f
```

---

## ✅ Checklist Final

Antes de dar por terminado:

- [ ] Contenedores corriendo: `docker ps`
- [ ] Backend logs muestran módulos activos
- [ ] Frontend carga en `http://localhost:5173`
- [ ] Console sin errores (F12 → Console)
- [ ] Network tab muestra `/api/...` (no `/api/api/...`)
- [ ] Login funciona: admin@miempresa.com / Admin123!
- [ ] Dashboard carga correctamente
- [ ] Leads cargan (GET /api/leads)
- [ ] Inventory cargan (GET /api/inventory/products)
- [ ] Accounting cargan (GET /api/accounting/accounts)
- [ ] Navegación entre módulos funciona

---

## 📞 Si Necesitas Ayuda

### Documentos de Referencia
1. **DIAGNOSTICO_ERRORES_NAVEGACION_RESUELTO.md**
   - Análisis detallado de cada problema

2. **VERIFICACION_ERRORES_NAVEGACION.md**
   - Tests paso a paso

3. **AUDITORIA_FINAL_SISTEMA.md**
   - Resumen técnico completo

### Comandos para Revisar Logs
```bash
# Backend logs últimas 100 líneas
docker logs --tail 100 crm-backend

# Frontend logs con timestamps
docker logs -t crm-frontend

# Follow logs en tiempo real
docker logs -f crm-backend
```

---

**¡Estás listo para continuar!** 🚀

El sistema debería estar funcionando correctamente ahora.  
Si encuentras algún problema, revisa los documentos de diagnóstico.

