# 🔧 GUÍA DE SOLUCIÓN DE PROBLEMAS - FRONTEND

## ✅ PASOS PARA LEVANTAR EL FRONTEND

### Opción 1: Script Automático (Windows)
```bash
# Desde la carpeta frontend
cd D:\Github\CRM\apps\frontend
start.bat
```

### Opción 2: Manual
```bash
# 1. Ir a la carpeta del frontend
cd D:\Github\CRM\apps\frontend

# 2. Instalar dependencias (solo primera vez)
npm install

# 3. Iniciar servidor
npm run dev
```

El frontend estará disponible en: **http://localhost:5173**

---

## 🐛 PROBLEMAS COMUNES Y SOLUCIONES

### Error: "Cannot find module '@/..."
**Causa:** Alias de TypeScript no configurado correctamente

**Solución:**
```bash
# Verificar que exista tsconfig.json con:
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}

# Reiniciar el servidor
npm run dev
```

### Error: "Failed to resolve import"
**Causa:** Módulos no instalados

**Solución:**
```bash
# Limpiar e instalar de nuevo
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 5173 already in use"
**Causa:** El puerto está ocupado

**Solución:**
```bash
# Windows - Matar proceso
netstat -ano | findstr :5173
taskkill /PID <numero_PID> /F

# O cambiar puerto en vite.config.ts:
server: {
  port: 5174,  // Cambiar a otro puerto
}
```

### Error: "ENOENT: no such file or directory"
**Causa:** Falta algún archivo

**Solución:**
```bash
# Verificar estructura de carpetas
# Debe tener:
src/
  modules/
    auth/
    dashboard/
    pos/
    inventory/
    customers/
    leads/
    cash-register/
    accounting/
  shared/
    api/
    components/
    stores/
```

### Error: "Cannot read properties of undefined"
**Causa:** Backend no está corriendo

**Solución:**
```bash
# Verificar que el backend esté en http://localhost:3000
curl http://localhost:3000/health

# Si no responde, iniciar el backend primero
cd D:\Github\CRM\apps\backend
npm run dev
```

### Error de compilación de Tailwind
**Causa:** Configuración de Tailwind incorrecta

**Solución:**
```bash
# Verificar que existan:
- tailwind.config.js
- postcss.config.cjs
- src/index.css con @tailwind directives

# Limpiar caché y reiniciar
rm -rf node_modules/.vite
npm run dev
```

### Página en blanco / "Cannot GET /"
**Causa:** Routing o App.tsx mal configurado

**Solución:**
```bash
# Verificar que App.tsx tenga BrowserRouter
# Verificar que main.tsx renderice <App />
# Abrir consola del navegador (F12) para ver errores
```

### Error: "Module not found: lucide-react"
**Causa:** Dependencias faltantes

**Solución:**
```bash
npm install lucide-react react-router-dom zustand axios react-hot-toast recharts date-fns
```

---

## 📋 CHECKLIST DE VERIFICACIÓN

Antes de reportar un error, verifica:

- [ ] Node.js instalado (versión 18 o superior)
- [ ] `npm install` ejecutado correctamente
- [ ] Archivo `.env` existe y tiene `VITE_API_URL`
- [ ] Backend corriendo en http://localhost:3000
- [ ] Puerto 5173 disponible
- [ ] No hay errores en la consola del navegador (F12)
- [ ] Navegador actualizado (Chrome, Firefox, Edge)

---

## 🔍 LOGS ÚTILES

### Ver errores en tiempo real
```bash
# Terminal donde corre npm run dev
# Mostrará errores de compilación

# Navegador
# F12 → Console
# Mostrará errores de runtime
```

### Verificar conexión con backend
```bash
# En el navegador, F12 → Network
# Ver si las peticiones a /api/ fallan
```

---

## 🆘 SI NADA FUNCIONA

### Reset completo:
```bash
# 1. Detener servidor (Ctrl+C)

# 2. Limpiar todo
rm -rf node_modules
rm -rf .vite
rm package-lock.json

# 3. Reinstalar
npm install

# 4. Reiniciar
npm run dev
```

### Verificar versiones:
```bash
node --version  # Debe ser v18 o superior
npm --version   # Debe ser v9 o superior
```

---

## ✅ TODO FUNCIONA CUANDO VES:

```
  VITE v5.2.0  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

Y al abrir http://localhost:5173 ves la pantalla de login hermosa con:
- Fondo con gradiente azul a morado
- Logo CRM Enterprise con icono
- Formulario de login blanco
- Botones de demo (Admin y Cajero)

---

## 🎨 SI LA INTERFAZ NO SE VE BIEN

### Tailwind no aplica estilos
**Solución:**
```bash
# 1. Verificar que index.css tenga:
@tailwind base;
@tailwind components;
@tailwind utilities;

# 2. Verificar que main.tsx importe:
import './index.css'

# 3. Limpiar caché
rm -rf node_modules/.vite
npm run dev
```

### Fuentes no cargan
**Solución:**
- Verificar conexión a internet
- Google Fonts debe estar accesible
- Revisar en index.css la línea: @import url('https://fonts.googleapis.com/...')

---

## 📞 CONTACTO DE SOPORTE

Si después de estos pasos sigue sin funcionar:

1. Revisa la consola del navegador (F12 → Console)
2. Copia el error exacto
3. Verifica que el backend esté corriendo
4. Comparte el mensaje de error

---

## 🎉 RESULTADO ESPERADO

Una vez funcionando, deberías ver:

✅ Pantalla de login hermosa  
✅ Animaciones suaves  
✅ Gradientes de colores  
✅ Botones interactivos  
✅ Login funcional con admin@demo-empresa.com  
✅ Dashboard con gráficas  
✅ Todos los módulos navegables  

**¡El frontend está diseñado para ser visualmente impresionante!** 🚀
