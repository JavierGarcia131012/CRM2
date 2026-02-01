# Diagnóstico y Resolución de Errores de Navegación - 27 de Enero 2026

## Problemas Identificados y Resueltos

### 1. **Rutas API Duplicadas con `/api`** ✅
**Archivos afectados:**
- `apps/frontend/src/modules/leads/leads.api.ts`
- `apps/frontend/src/modules/accounting/accounting.api.ts`

**Problema:**
El axios en `shared/api/axios.ts` ya tiene configurado `baseURL: /api`, pero los archivos API estaban usando rutas como `/api/leads`, `/api/accounting`, etc., lo que resultaba en URLs duplicadas como `/api/api/leads`.

**Solución:**
- Removidas todas las instancias de `/api/` en las rutas de los archivos API
- Ejemplo: `/api/leads` → `/leads`, `/api/accounting/accounts` → `/accounting/accounts`

### 2. **Configuración Incorrecta de VITE_API_URL en Docker** ✅
**Archivos afectados:**
- `infra/docker/docker-compose.dev.yml`
- `infra/docker/.env`
- `apps/frontend/.env`

**Problema:**
En el environment de Docker, `VITE_API_URL` estaba configurado como `http://localhost:3000/api`, pero desde dentro del contenedor frontend, `localhost` no apunta al backend. Además, cuando se usa `/api`, el proxy de Vite se encarga de redirigir.

**Solución:**
- Cambiado `VITE_API_URL` de `http://localhost:3000/api` a `/api` (ruta relativa)
- El proxy de Vite en desarrollo maneja la redirección según el entorno (Docker o local)
- En Docker: `/api` → `http://backend:3000/api`
- En local: `/api` → `http://localhost:3000/api`

### 3. **Configuración del Proxy en Vite** ✅
**Archivo afectado:**
- `apps/frontend/vite.config.ts`

**Problema:**
La configuración del proxy no detectaba correctamente si estaba en Docker.

**Solución:**
Actualizada la lógica para usar `process.env.DOCKER_ENV === 'true'` en lugar de `process.env.NODE_ENV === 'development' && process.env.DOCKER_ENV`

### 4. **Falta de nginx.conf para Producción** ✅
**Archivo creado:**
- `apps/frontend/nginx.conf`

**Problema:**
El Dockerfile del frontend indicaba usar una imagen de nginx en producción, pero no había archivo de configuración para nginx.

**Solución:**
Creado archivo `nginx.conf` con:
- Configuración correcta para servir archivos estáticos
- Proxy reverso para `/api/` hacia el backend
- Headers de seguridad
- Configuración de caché para archivos estáticos
- Manejo de rutas SPA con `try_files`

## Cambios Realizados

### Archivos Modificados:

1. **`apps/frontend/src/modules/leads/leads.api.ts`**
   - Removido prefijo `/api/` de todas las rutas
   - Líneas afectadas: ~50 líneas

2. **`apps/frontend/src/modules/accounting/accounting.api.ts`**
   - Removido prefijo `/api/` de todas las rutas
   - Líneas afectadas: ~40 líneas

3. **`apps/frontend/vite.config.ts`**
   - Actualizada lógica de proxy para detectar Docker correctamente
   - Añadido `rewrite` para claridad

4. **`infra/docker/docker-compose.dev.yml`**
   - Cambiado `VITE_API_URL: http://localhost:3000/api` a `VITE_API_URL: /api`
   - Asegurado que frontend depende de backend

5. **`infra/docker/.env`**
   - Cambiado `VITE_API_URL=http://localhost:3000/api` a `VITE_API_URL=/api`

6. **`apps/frontend/.env`**
   - Cambiado `VITE_API_URL=http://localhost:3000/api` a `VITE_API_URL=/api`

### Archivos Creados:

1. **`apps/frontend/nginx.conf`**
   - Configuración de nginx para producción
   - Proxy reverso, gzip, cache control, headers de seguridad

## Cómo Funcionan Ahora las Rutas

### En Desarrollo Local:
```
Frontend (http://localhost:5173)
  ↓
Vite Proxy (/api → http://localhost:3000)
  ↓
Backend API (http://localhost:3000/api/...)
```

### En Docker:
```
Frontend Container (http://frontend:5173)
  ↓
Vite Proxy (/api → http://backend:3000)
  ↓
Backend Container (http://backend:3000/api/...)
```

### En Producción (Build Estático):
```
Frontend HTML/JS (nginx container)
  ↓
nginx proxy (/api/ → http://backend:3000/api/)
  ↓
Backend API (http://backend:3000/api/...)
```

## Verificación

Para verificar que los cambios funcionan correctamente:

1. **Backend debe estar accesible en:**
   - `http://localhost:3000/health` (ambiente local)
   - `http://backend:3000/health` (Docker)

2. **Pruebas de navegación:**
   - Verificar que se carga el login sin errores
   - Verificar que se pueden navegar entre módulos
   - Verificar que las peticiones API se hacen correctamente

3. **Búsqueda en el navegador (DevTools):**
   - Network: Las peticiones deben ir a `/api/...`
   - Console: No debe haber errores de CORS o rutas no encontradas

## Archivos Relacionados (Sin Cambios Necesarios)

Los siguientes archivos fueron revisados y están correctamente configurados:
- `apps/backend/src/main.ts` - Rutas de API bien configuradas
- `apps/backend/src/shared/config/env.ts` - Variables de entorno correctas
- `apps/frontend/src/shared/api/axios.ts` - baseURL correctamente configurado
- `apps/frontend/src/App.tsx` - Rutas de navegación correctas
- `infra/docker/docker-compose.dev.yml` - Servicios y dependencias correctas

## Próximos Pasos

1. Reiniciar los contenedores Docker con: `docker-compose -f infra/docker/docker-compose.dev.yml up --build`
2. Probar navegación en `http://localhost:5173`
3. Verificar que todos los módulos cargan correctamente
4. Monitorear la consola de navegador para errores

