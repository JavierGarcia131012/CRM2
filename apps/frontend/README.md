# 🎨 CRM Enterprise - Frontend

Frontend moderno y elegante construido con React + Vite + TypeScript + Tailwind CSS.

## ✨ Características

### Diseño Moderno
- 🎨 **Interfaz elegante** con gradientes y animaciones suaves
- 🌈 **Paleta de colores** moderna (Primary: Azul, Accent: Púrpura, Success: Verde)
- 📱 **Responsive** - Se adapta a cualquier dispositivo
- 🎭 **Animaciones** fluidas con CSS transitions
- 💫 **Efectos visuales** como sombras, blur y degradados

### Tecnologías
- ⚡ **Vite** - Build tool ultra rápido
- ⚛️ **React 18** - UI Library
- 📘 **TypeScript** - Type safety
- 🎨 **Tailwind CSS** - Utility-first CSS
- 🗂️ **Zustand** - State management
- 🔄 **React Query** - Data fetching
- 📊 **Recharts** - Gráficas modernas
- 🍞 **React Hot Toast** - Notificaciones elegantes

## 🚀 Instalación

### Opción 1: Con Docker (Recomendado)

```bash
# Desde la raíz del proyecto
cd D:\Github\CRM\infra\docker
docker-compose -f docker-compose.dev.yml up -d frontend
```

### Opción 2: Local

```bash
# Ir al directorio del frontend
cd D:\Github\CRM\apps\frontend

# Instalar dependencias
npm install

# Copiar variables de entorno
copy .env.example .env

# Iniciar en desarrollo
npm run dev
```

El frontend estará disponible en: http://localhost:5173

## 📁 Estructura de Carpetas

```
apps/frontend/
├── src/
│   ├── modules/           # Módulos de la aplicación
│   │   ├── auth/          # Autenticación
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── pos/           # Punto de Venta (próximo)
│   │   ├── inventory/     # Inventario (próximo)
│   │   └── customers/     # CRM (próximo)
│   │
│   ├── shared/            # Código compartido
│   │   ├── components/    # Componentes reutilizables
│   │   │   └── Layout.tsx # Layout principal con sidebar
│   │   ├── stores/        # Zustand stores
│   │   │   └── authStore.ts
│   │   └── api/           # Configuración de API
│   │       └── axios.ts
│   │
│   ├── App.tsx            # Componente principal
│   ├── main.tsx           # Entry point
│   └── index.css          # Estilos globales
│
├── public/                # Assets estáticos
├── index.html             # HTML template
├── vite.config.ts         # Configuración de Vite
├── tailwind.config.js     # Configuración de Tailwind
└── tsconfig.json          # Configuración de TypeScript
```

## 🎨 Sistema de Diseño

### Colores Principales

```css
Primary (Azul):
  - 500: #0ea5e9
  - 600: #0284c7
  - Uso: Botones primarios, enlaces, highlights

Success (Verde):
  - 500: #22c55e
  - 600: #16a34a
  - Uso: Confirmaciones, estados positivos

Warning (Amarillo):
  - 500: #f59e0b
  - 600: #d97706
  - Uso: Advertencias, pending states

Danger (Rojo):
  - 500: #ef4444
  - 600: #dc2626
  - Uso: Errores, eliminaciones

Accent (Púrpura):
  - 500: #d946ef
  - 600: #c026d3
  - Uso: Acentos especiales, CTAs secundarios
```

### Componentes Reutilizables

#### Botones
```tsx
<button className="btn btn-primary">Primario</button>
<button className="btn btn-secondary">Secundario</button>
<button className="btn btn-success">Éxito</button>
<button className="btn btn-danger">Peligro</button>
```

#### Cards
```tsx
<div className="card">
  <div className="card-header">
    <h3>Título</h3>
  </div>
  <div className="card-body">
    Contenido
  </div>
</div>
```

#### Badges
```tsx
<span className="badge badge-primary">Nuevo</span>
<span className="badge badge-success">Activo</span>
<span className="badge badge-warning">Pendiente</span>
```

## 🔐 Autenticación

El sistema usa JWT tokens almacenados en localStorage:

```typescript
// Login
const { login } = useAuthStore();
await login('admin@demo-empresa.com', 'Admin123!');

// Logout
const { logout } = useAuthStore();
logout();

// Usuario actual
const { user } = useAuthStore();
console.log(user);
```

## 📊 Pantallas Implementadas

### 1. Login ✅
- Diseño moderno con gradientes
- Cuentas demo prellenadas
- Validación de formularios
- Animaciones suaves

### 2. Dashboard ✅
- Tarjetas de estadísticas con gradientes
- Gráficas de ventas (área y barras)
- Top productos más vendidos
- Actividad reciente
- Responsive completo

### 3. Layout ✅
- Sidebar con iconos
- Navegación intuitiva
- Header con búsqueda
- Avatar de usuario
- Notificaciones

## 🚧 Próximas Pantallas

- [ ] Punto de Venta (POS)
- [ ] Inventario
- [ ] Clientes
- [ ] Leads
- [ ] Caja Registradora
- [ ] Contabilidad
- [ ] Reportes
- [ ] Configuración

## 🎯 Usuarios Demo

```
Admin:
  Email: admin@demo-empresa.com
  Password: Admin123!

Cajero:
  Email: cajero@demo-empresa.com
  Password: Admin123!
```

## 📝 Scripts Disponibles

```bash
npm run dev      # Iniciar en desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # Linter
```

## 🌐 Variables de Entorno

```env
VITE_API_URL=http://localhost:3000/api
```

## 🎨 Personalización

### Cambiar Colores
Edita `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { ... },
      accent: { ... },
    }
  }
}
```

### Agregar Fuentes
Edita `index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=TuFuente');
```

## 🐛 Solución de Problemas

### Error: Cannot connect to backend
- Verifica que el backend esté corriendo en http://localhost:3000
- Revisa la variable `VITE_API_URL` en `.env`

### Error: Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Hot reload no funciona
- Asegúrate de que Vite esté usando `--host 0.0.0.0` en Docker
- Revisa los volumes en docker-compose.yml

## 📞 Soporte

¿Problemas con el frontend?
1. Revisa la consola del navegador (F12)
2. Verifica que el backend esté corriendo
3. Asegúrate de tener Node.js 20+

---

**¡El frontend está listo y es hermoso!** 🎨✨
