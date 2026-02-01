# 🚀 GUÍA DE INICIO RÁPIDO - CRM

## Fecha: 27 de Enero 2026

---

## 📋 INICIO RÁPIDO EN 3 PASOS

### Opción 1: Usando el Script de Inicio Automático (RECOMENDADO)

**Windows (PowerShell):**
```powershell
# Haz doble clic en:
INICIO_RAPIDO.ps1

# O ejecuta desde PowerShell:
.\INICIO_RAPIDO.ps1
```

**Windows (CMD):**
```cmd
# Haz doble clic en:
INICIO_RAPIDO.bat

# O ejecuta desde CMD:
INICIO_RAPIDO.bat
```

**¡Eso es todo!** El script automáticamente:
- ✅ Verifica los directorios
- ✅ Instala dependencias si es necesario
- ✅ Inicia el backend (puerto 3000)
- ✅ Inicia el frontend (puerto 5173)
- ✅ Abre el navegador automáticamente

---

### Opción 2: Inicio Manual (2 Terminales)

Si prefieres tener más control, abre 2 terminales:

**Terminal 1 - Backend:**
```powershell
cd D:\Github\CRM\apps\backend
npx tsx watch src/main.ts
```

**Terminal 2 - Frontend:**
```powershell
cd D:\Github\CRM\apps\frontend
npm run dev
```

---

## 🌐 ACCESO AL SISTEMA

Una vez iniciado, accede a:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **API Docs**: http://localhost:3000/api

---

## 🔐 CREDENCIALES DE PRUEBA

```
Usuario: admin@crm.com
Contraseña: admin123

Usuario: user@crm.com
Contraseña: user123
```

---

## 📱 MÓDULOS DISPONIBLES

Una vez que inicies sesión, verás:

1. **📊 Dashboard** - Vista general del sistema
2. **🛒 POS** - Punto de venta
3. **📦 Inventario** - Gestión de productos
4. **👥 Clientes** - Gestión de clientes
5. **🎯 Leads** - Pipeline de ventas (Kanban)
6. **💰 Caja** - Movimientos de caja
7. **📈 Contabilidad** - Estados financieros

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### Problema: "tsx no se reconoce como comando"
**Solución:**
```powershell
cd apps\backend
npm install --save-dev tsx
npx tsx watch src/main.ts
```

### Problema: "Cannot find package @node-rs/bcrypt"
**Solución:**
```powershell
cd apps\backend
npm install
```

### Problema: "Puerto 3000 ya en uso"
**Solución:**
```powershell
# Encuentra el proceso usando el puerto
netstat -ano | findstr :3000

# Mata el proceso (reemplaza PID con el número que encontraste)
taskkill /PID [PID] /F
```

### Problema: "Puerto 5173 ya en uso"
**Solución:**
```powershell
# Encuentra el proceso
netstat -ano | findstr :5173

# Mata el proceso
taskkill /PID [PID] /F
```

### Problema: Página en blanco en el navegador
**Solución:**
1. Verifica que el backend esté corriendo (http://localhost:3000)
2. Verifica que el frontend esté corriendo (http://localhost:5173)
3. Abre la consola del navegador (F12) y revisa errores
4. Limpia caché y recarga (Ctrl + Shift + R)

---

## 🔄 REINICIAR EL SISTEMA

Si necesitas reiniciar:

1. **Detén los procesos:**
   - Cierra las ventanas de PowerShell/CMD del backend y frontend
   - O presiona `Ctrl + C` en cada terminal

2. **Vuelve a iniciar:**
   - Ejecuta nuevamente `INICIO_RAPIDO.ps1` o `INICIO_RAPIDO.bat`

---

## 📝 COMANDOS ÚTILES

### Ver logs del backend
```powershell
cd apps\backend
# Los logs aparecen automáticamente en la terminal
```

### Ver logs del frontend
```powershell
cd apps\frontend
# Los logs de Vite aparecen en la terminal
```

### Instalar nueva dependencia en el frontend
```powershell
cd apps\frontend
npm install [nombre-paquete]
```

### Instalar nueva dependencia en el backend
```powershell
cd apps\backend
npm install [nombre-paquete]
```

### Ejecutar migraciones de base de datos
```powershell
cd apps\backend
npm run prisma:migrate
```

### Abrir Prisma Studio (GUI de base de datos)
```powershell
cd apps\backend
npm run prisma:studio
```

---

## 🎯 DESARROLLO

### Estructura del Frontend
```
apps/frontend/src/
├── modules/          # Módulos del sistema
│   ├── auth/        # Autenticación
│   ├── dashboard/   # Dashboard
│   ├── pos/         # Punto de venta
│   ├── inventory/   # Inventario
│   ├── customers/   # Clientes
│   ├── leads/       # Leads
│   ├── cash-register/ # Caja
│   └── accounting/  # Contabilidad
├── shared/          # Componentes compartidos
│   ├── components/  # UI components
│   ├── hooks/       # Custom hooks
│   ├── stores/      # Zustand stores
│   ├── types/       # TypeScript types
│   └── api/         # API client
└── App.tsx          # Componente raíz
```

### Estructura del Backend
```
apps/backend/src/
├── modules/         # Módulos del sistema
│   ├── auth/       # Autenticación
│   ├── pos/        # Punto de venta
│   ├── inventory/  # Inventario
│   ├── customers/  # Clientes
│   ├── leads/      # Leads
│   ├── cash-register/ # Caja
│   └── accounting/ # Contabilidad
├── shared/         # Código compartido
│   ├── middleware/ # Express middleware
│   ├── utils/      # Utilidades
│   └── config/     # Configuración
└── main.ts         # Punto de entrada
```

---

## 📚 RECURSOS ADICIONALES

- **Documentación completa**: Ver archivos `.md` en la raíz del proyecto
- **Reporte de errores**: `RESOLUCION_ERRORES_27_ENERO_2026.md`
- **Guía de desarrollo**: `DEVELOPER_GUIDE.md`
- **Guía de implementación**: `IMPLEMENTATION_GUIDE.md`

---

## 💡 CONSEJOS

1. **Usa 2 monitores**: Uno para el código, otro para el navegador
2. **Mantén las DevTools abiertas**: Presiona F12 en el navegador
3. **Revisa los logs**: Siempre verifica las terminales del backend/frontend
4. **Hot Reload**: Los cambios en el código se reflejan automáticamente
5. **No cierres las terminales**: Mantén las ventanas del backend/frontend abiertas

---

## 🎉 ¡LISTO PARA DESARROLLAR!

Tu sistema CRM está completamente funcional y listo para usar.

**Próximos pasos:**
1. Inicia el sistema con `INICIO_RAPIDO.ps1`
2. Abre http://localhost:5173 en tu navegador
3. Inicia sesión con las credenciales de prueba
4. ¡Comienza a desarrollar!

---

**¿Necesitas ayuda?**
- Revisa `RESOLUCION_ERRORES_27_ENERO_2026.md`
- Consulta `TROUBLESHOOTING.md`
- Abre las DevTools (F12) para ver errores

---

**Creado por**: Claude AI Assistant  
**Última actualización**: 27 de Enero 2026
