# Checklist de Verificación - Errores de Navegación Resueltos

## ✅ Cambios Realizados (Completados)

### Correcciones en Frontend APIs
- [x] **leads.api.ts** - Removidas rutas duplicadas con `/api`
  - `/api/leads` → `/leads`
  - `/api/leads/${id}` → `/leads/${id}`
  - `/api/leads/pipeline/view` → `/leads/pipeline/view`
  - Todas las sub-rutas corregidas (~50 endpoints)

- [x] **accounting.api.ts** - Removidas rutas duplicadas con `/api`
  - `/api/accounting/accounts` → `/accounting/accounts`
  - `/api/accounting/income-statement` → `/accounting/income-statement`
  - Todas las sub-rutas corregidas (~40 endpoints)

### Correcciones de Configuración
- [x] **vite.config.ts** - Proxy configurado correctamente para Docker
  - Detecta `DOCKER_ENV === 'true'` correctamente
  - Redirecciona `/api` a `http://backend:3000` en Docker
  - Redirecciona `/api` a `http://localhost:3000` en local

- [x] **docker-compose.dev.yml** - Variables de entorno corregidas
  - `VITE_API_URL` de `http://localhost:3000/api` → `/api`
  - Frontend depende correctamente de backend

- [x] **.env (Docker)** - Variables de entorno corregidas
  - `VITE_API_URL` de `http://localhost:3000/api` → `/api`

- [x] **frontend/.env** - Variables de entorno local corregidas
  - `VITE_API_URL` de `http://localhost:3000/api` → `/api`

### Nuevos Archivos Creados
- [x] **frontend/nginx.conf** - Configuración nginx para producción
  - Proxy reverso para `/api/`
  - Headers de seguridad
  - Cache control
  - SPA routing con try_files

## 🔍 Verificación Manual

### Paso 1: Limpiar y Reconstruir
```bash
# En Windows PowerShell desde d:\Github\CRM\infra\docker
docker-compose -f docker-compose.dev.yml down
docker system prune -f
docker-compose -f docker-compose.dev.yml up --build
```

### Paso 2: Esperar a que los servicios estén listos
Cuando veas:
```
crm-backend      | 🚀 Servidor corriendo en http://localhost:3000
crm-frontend     | VITE v5.x.x ready in xxx ms ➜ local: http://localhost:5173
```

### Paso 3: Abrir el navegador
- URL: `http://localhost:5173`
- Verifica que cargue sin errores

### Paso 4: Verificar en DevTools
Abre Developer Tools (F12):

1. **Pestaña Console:**
   - No debe haber errores en rojo
   - No debe haber errores de CORS

2. **Pestaña Network:**
   - Las peticiones deben ser a `/api/...`
   - Ejemplo: `GET /api/auth/me` (debería ser 200 o 401)
   - No debe haber `/api/api/...`

3. **Pestaña Application:**
   - LocalStorage debe tener "token" después de login

### Paso 5: Probar Navegación
Usa credenciales de .env:
- Email: `admin@miempresa.com`
- Password: `Admin123!`

Navega por:
- [ ] Dashboard - Debe cargar gráficos y métricas
- [ ] Leads - Debe listar leads
- [ ] Inventory - Debe listar productos
- [ ] Accounting - Debe mostrar cuentas
- [ ] POS - Debe funcionar ventas
- [ ] Cash Register - Debe funcionar
- [ ] Customers - Debe listar clientes

### Paso 6: Pruebas de API
En la consola de DevTools, prueba:

```javascript
// Verificar que axios está usando las rutas correctas
fetch('/api/health').then(r => r.json()).then(console.log)
// Output esperado: { status: "ok", version: "2.0.0", modules: [...] }

// Verificar leads
fetch('/api/leads', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
}).then(r => r.json()).then(console.log)
// Output esperado: { data: [...], pagination: {...} }
```

## 📋 Resumen de Archivos Modificados

| Archivo | Cambio | Estado |
|---------|--------|--------|
| leads.api.ts | Removió `/api/` de todas las rutas | ✅ |
| accounting.api.ts | Removió `/api/` de todas las rutas | ✅ |
| vite.config.ts | Mejoró detección de Docker en proxy | ✅ |
| docker-compose.dev.yml | Cambió VITE_API_URL a `/api` | ✅ |
| .env (Docker) | Cambió VITE_API_URL a `/api` | ✅ |
| .env (Frontend) | Cambió VITE_API_URL a `/api` | ✅ |
| nginx.conf | Creado nuevo para producción | ✅ |
| DIAGNOSTICO_ERRORES_NAVEGACION_RESUELTO.md | Documentación detallada | ✅ |

## ⚠️ Puntos Críticos a Verificar

1. **Logs del Backend:**
   - Debe mostrar: `✅ Módulos activos: Auth, POS, Inventory, Accounting, Cash Register, CRM, Leads`
   - Debe mostrar: `🔐 CORS habilitado para: http://localhost:5173,http://frontend:5173`

2. **Logs del Frontend:**
   - Vite debe estar listo sin errores
   - No debe haber advertencias de módulos faltantes

3. **Conectividad Docker:**
   - Backend debe responder en `http://backend:3000/health` desde frontend
   - Frontend debe accesible en `http://localhost:5173`

4. **Variables de Entorno:**
   - Verificar que `DOCKER_ENV=true` en el frontend
   - Verificar que `NODE_ENV=development` en ambos

## 🎯 Si Persisten Errores

### Error: `/api/api/...` en Network
- Significa que aún hay rutas con `/api/` en los archivos API
- Busca en los archivos `*.api.ts` por: `\`/api/`

### Error: CORS
- Verificar `CORS_ORIGINS` en .env
- Debe incluir: `http://localhost:5173,http://frontend:5173`

### Error: 404 en API
- Verificar que el backend está corriendo
- Verificar ruta en el archivo API vs la ruta en el controlador
- Backend usa `/api/...` en main.ts
- Frontend debe usar `/...` en los archivos API

### Error: Timeout o conexión rechazada
- Verificar que los contenedores estén corriendo: `docker ps`
- Verificar logs: `docker logs crm-backend` y `docker logs crm-frontend`
- Verificar que puerto 3000 y 5173 no estén en uso

## 📞 Comandos Útiles

```bash
# Ver logs en tiempo real
docker logs -f crm-backend
docker logs -f crm-frontend

# Entrar a contenedor
docker exec -it crm-backend sh
docker exec -it crm-frontend sh

# Ver estado de servicios
docker-compose -f infra/docker/docker-compose.dev.yml ps

# Reiniciar un servicio
docker-compose -f infra/docker/docker-compose.dev.yml restart crm-frontend

# Limpiar todo
docker-compose -f infra/docker/docker-compose.dev.yml down -v
```

