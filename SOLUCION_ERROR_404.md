# 🚨 SOLUCIÓN AL ERROR 404 EN CONTABILIDAD

## El Problema

Cuando entras a `http://localhost:5173/accounting` aparece:
```
Error al cargar datos contables
Request failed with status code 404
```

Esto significa que el **backend NO está respondiendo** o **no está corriendo**.

---

## ✅ SOLUCIÓN RÁPIDA (2 minutos)

### Opción 1: Script Automático

1. Abre el explorador de archivos
2. Ve a: `D:\Github\CRM\infra\docker`
3. Haz doble clic en: **`fix-backend.bat`**
4. Espera a que termine (2-3 minutos)
5. Cuando veas `"status": "ok"`, todo está funcionando ✅

### Opción 2: Manual

Abre PowerShell o CMD en `D:\Github\CRM\infra\docker` y ejecuta:

```bash
# 1. Detener todo
docker-compose -f docker-compose.dev.yml down

# 2. Reconstruir backend sin caché
docker-compose -f docker-compose.dev.yml build --no-cache backend

# 3. Iniciar servicios
docker-compose -f docker-compose.dev.yml up -d

# 4. Esperar 10 segundos
timeout /t 10

# 5. Verificar que funciona
curl http://localhost:3000/health
```

Si ves este mensaje, **¡funciona!**:
```json
{
  "status": "ok",
  "timestamp": "...",
  "version": "2.0.0"
}
```

---

## 🔍 DIAGNÓSTICO

Si aún tienes problemas, ejecuta el diagnóstico:

1. Ve a: `D:\Github\CRM\infra\docker`
2. Haz doble clic en: **`diagnose-backend.bat`**
3. Copia TODOS los logs que aparecen
4. Envíamelos para ayudarte

O manualmente:

```bash
cd D:\Github\CRM\infra\docker

# Ver logs del backend
docker-compose -f docker-compose.dev.yml logs backend

# Ver si los contenedores están corriendo
docker-compose -f docker-compose.dev.yml ps
```

---

## 🐛 ERRORES COMUNES

### Error: "Cannot find module"

**Solución:**
```bash
# Reconstruir sin caché
docker-compose -f docker-compose.dev.yml build --no-cache backend
docker-compose -f docker-compose.dev.yml up -d
```

### Error: "Port 3000 is already in use"

**Solución:**
```bash
# Detener todo primero
docker-compose -f docker-compose.dev.yml down

# Luego iniciar de nuevo
docker-compose -f docker-compose.dev.yml up -d
```

### Error: "Database connection failed"

**Solución:**
```bash
# Verificar que PostgreSQL está corriendo
docker-compose -f docker-compose.dev.yml ps

# Si postgres está "Exit" o "Restarting":
docker-compose -f docker-compose.dev.yml restart postgres

# Esperar 5 segundos y reiniciar backend
timeout /t 5
docker-compose -f docker-compose.dev.yml restart backend
```

---

## 📋 CHECKLIST DE VERIFICACIÓN

Después de aplicar la solución, verifica:

- [ ] Backend responde en: http://localhost:3000/health
- [ ] Frontend carga en: http://localhost:5173
- [ ] Puedes hacer login
- [ ] Dashboard muestra datos
- [ ] Contabilidad NO muestra error 404
- [ ] Se ven el Balance General y Estado de Resultados

---

## 🔧 COMANDOS ÚTILES

```bash
# Ver TODOS los logs
docker-compose -f docker-compose.dev.yml logs

# Ver solo logs del backend en tiempo real
docker-compose -f docker-compose.dev.yml logs -f backend

# Reiniciar solo el backend
docker-compose -f docker-compose.dev.yml restart backend

# Ver estado de servicios
docker-compose -f docker-compose.dev.yml ps

# Detener todo
docker-compose -f docker-compose.dev.yml down

# Iniciar todo
docker-compose -f docker-compose.dev.yml up -d
```

---

## 🎯 PRÓXIMOS PASOS

Una vez que funcione:

1. ✅ Abre http://localhost:5173
2. ✅ Login con: `admin@demo-empresa.com` / `Admin123!`
3. ✅ Ve a "Contabilidad" en el menú
4. ✅ Deberías ver el Balance General y Estado de Resultados

---

## 💡 EXPLICACIÓN TÉCNICA

### ¿Por qué el error 404?

El error 404 significa "Not Found" (No encontrado). Esto ocurre cuando:

1. **El backend no está corriendo** → Las rutas no existen
2. **El backend tuvo un error al iniciar** → No registró las rutas
3. **Hay un error en el código** → El servidor crasheó

### ¿Qué hace el script de corrección?

1. **Detiene** todos los contenedores
2. **Reconstruye** el backend sin usar caché (fuerza recompilación)
3. **Inicia** todos los servicios de nuevo
4. **Espera** a que arranquen
5. **Verifica** que el backend responda

### ¿Por qué reconstruir sin caché?

Docker guarda capas de la imagen para ser más rápido. Pero a veces:
- No detecta cambios en archivos
- Usa versiones antiguas del código
- Tiene dependencias obsoletas

`--no-cache` fuerza a reconstruir TODO desde cero.

---

## 📞 SI NADA FUNCIONA

Si después de TODO esto aún tienes problemas:

1. Ejecuta el diagnóstico: `diagnose-backend.bat`
2. Copia TODOS los logs
3. Toma screenshot del error
4. Envíame todo para revisar

También puedes intentar:

```bash
# Borrar TODO y empezar desde cero (CUIDADO: borra la BD)
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml up -d --build

# Esperar 30 segundos
timeout /t 30

# Ejecutar migraciones
docker-compose -f docker-compose.dev.yml exec backend npx prisma migrate dev

# Cargar datos de ejemplo
docker-compose -f docker-compose.dev.yml exec backend npm run prisma:seed
```

---

*Archivo creado: Enero 27, 2025*  
*Versión: 3.0.2*  
*Scripts incluidos: fix-backend.bat, diagnose-backend.bat*
