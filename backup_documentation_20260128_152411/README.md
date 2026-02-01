# 🚀 CRM Enterprise - Sistema Completo de Gestión Empresarial

[![Version](https://img.shields.io/badge/version-3.0.0-blue.svg)](https://github.com)
[![Status](https://img.shields.io/badge/status-active-success.svg)](https://github.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Sistema empresarial completo con **Punto de Venta**, **Inventario**, **CRM**, **Caja Registradora** y **Contabilidad**.

---

## ✨ Características Principales

### 💼 Gestión Completa
- ✅ **Punto de Venta (POS)** - Ventas rápidas con múltiples métodos de pago
- ✅ **Inventario** - Control total de productos y stock
- ✅ **CRM** - Gestión de clientes y pipeline de ventas
- ✅ **Caja Registradora** - Apertura, cierre y arqueo automático
- ✅ **Contabilidad** - Partida doble con reportes financieros

### 🎨 Diseño Moderno
- 🎭 Interfaz elegante con gradientes y animaciones
- 📱 100% Responsive (móvil, tablet, desktop)
- 🌈 Paleta de colores profesional
- ⚡ Rendimiento optimizado

### 🔒 Seguridad
- 🔐 Autenticación JWT
- 👥 Sistema de roles y permisos
- 🏢 Multi-tenancy (múltiples organizaciones)
- 🛡️ Validación de datos con Zod

---

## 🚀 Inicio Rápido (5 minutos)

### Requisitos Previos
- Docker Desktop instalado
- Git

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/crm-enterprise.git
cd crm-enterprise

# 2. Ir a la carpeta de Docker
cd infra/docker

# 3. Copiar variables de entorno
copy .env.example .env

# 4. Levantar servicios
docker-compose -f docker-compose.dev.yml up -d

# 5. Esperar 30 segundos y ejecutar migraciones
docker-compose -f docker-compose.dev.yml exec backend npx prisma migrate dev

# 6. Cargar datos de ejemplo
docker-compose -f docker-compose.dev.yml exec backend npm run prisma:seed

# 7. ¡Listo! Abrir en el navegador
```

**URL:** http://localhost:5173

**Credenciales:**
- Email: `admin@demo-empresa.com`
- Password: `Admin123!`

---

## 📦 Módulos del Sistema

### 1. Dashboard
Panel principal con estadísticas, gráficas y actividad reciente.

### 2. Punto de Venta (POS)
- Búsqueda instantánea de productos
- Carrito interactivo
- Métodos: Efectivo, Tarjeta, Transferencia
- Cálculo automático de cambio
- Actualización de inventario en tiempo real

### 3. Inventario
- CRUD completo de productos
- Control de stock (mín/máx)
- Alertas de stock bajo
- Valoración del inventario
- Categorías y marcas

### 4. Clientes
- Gestión de clientes individuales y empresas
- Límite de crédito
- Historial de compras
- Búsqueda avanzada

### 5. Leads (Pipeline de Ventas)
- Tablero Kanban visual
- 6 etapas: Nuevo → Ganado
- Prioridades y valores estimados
- Conversión automática a cliente

### 6. Caja Registradora
- Apertura/cierre con arqueo
- Movimientos (ingresos/gastos)
- Cálculo de diferencias
- Resumen por método de pago

### 7. Contabilidad
- Partida doble automática
- Balance General
- Estado de Resultados
- Catálogo de cuentas
- Márgenes y ratios

---

## 🛠️ Stack Tecnológico

### Backend
- **Runtime:** Node.js 20
- **Framework:** Express + TypeScript
- **ORM:** Prisma
- **Base de Datos:** PostgreSQL 16
- **Caché:** Redis 7
- **Auth:** JWT + Bcrypt
- **Validación:** Zod

### Frontend
- **Framework:** React 18 + Vite 5
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Estado:** Zustand
- **Routing:** React Router v6
- **Gráficas:** Recharts
- **Iconos:** Lucide React
- **HTTP:** Axios

### DevOps
- **Contenedores:** Docker + Docker Compose
- **CI/CD:** (Próximamente)

---

## 📁 Estructura del Proyecto

```
CRM/
├── apps/
│   ├── backend/           # API REST
│   │   ├── src/
│   │   │   ├── modules/   # Lógica de negocio
│   │   │   └── shared/    # Utilidades
│   │   └── prisma/        # Esquema BD
│   │
│   └── frontend/          # SPA React
│       ├── src/
│       │   ├── modules/   # Páginas
│       │   └── shared/    # Componentes
│       └── public/
│
├── infra/
│   └── docker/            # Configuración Docker
│
└── docs/                  # Documentación
```

---

## 🔄 Workflow Típico

```mermaid
graph LR
    A[Login] --> B[Abrir Caja]
    B --> C[Vender Productos]
    C --> D[Gestionar Leads]
    D --> E[Revisar Reportes]
    E --> F[Cerrar Caja]
```

1. **Iniciar sesión** con tus credenciales
2. **Abrir caja** con saldo inicial
3. **Vender productos** desde el POS
4. **Gestionar leads** en el pipeline
5. **Revisar reportes** en Contabilidad
6. **Cerrar caja** con arqueo

---

## 📊 Datos de Ejemplo

El sistema viene precargado con:
- 2 usuarios (Admin y Cajero)
- 5 productos en inventario
- 2 clientes registrados
- 3 leads en el pipeline
- 1 caja registradora activa
- Catálogo contable completo

---

## 🧪 Testing

```bash
# Backend tests
cd apps/backend
npm test

# Frontend tests
cd apps/frontend
npm test
```

---

## 📖 Documentación Completa

- [📘 Instalación Detallada](./QUICK_START.md)
- [🎨 Guía del Frontend](./apps/frontend/README.md)
- [⚙️ Configuración del Backend](./apps/backend/README.md)
- [✅ Sistema Completo](./SISTEMA_COMPLETO.md)
- [🔧 API Documentation](./docs/API.md)

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Roadmap

### v3.1 (Q1 2025)
- [ ] Facturación electrónica (CFDI)
- [ ] Exportar reportes PDF/Excel
- [ ] Multi-sucursal

### v3.2 (Q2 2025)
- [ ] App móvil (React Native)
- [ ] Compras a proveedores
- [ ] Cotizaciones

### v4.0 (Q3 2025)
- [ ] Nómina
- [ ] Integración bancaria
- [ ] API pública
- [ ] Webhooks

---

## 🐛 Reportar Problemas

¿Encontraste un bug? [Abre un issue](https://github.com/tu-usuario/crm-enterprise/issues)

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 👥 Autores

- **Tu Nombre** - *Desarrollo inicial* - [GitHub](https://github.com/tu-usuario)

---

## 🙏 Agradecimientos

- Anthropic por Claude
- Comunidad de React
- Equipo de Prisma
- Tailwind CSS

---

## 📞 Soporte

- 📧 Email: soporte@crm-enterprise.com
- 💬 Discord: [Únete a la comunidad](https://discord.gg/crm)
- 📚 Docs: [Documentación](https://docs.crm-enterprise.com)

---

<div align="center">

**¡Dale una ⭐ si este proyecto te ayudó!**

Made with ❤️ by [Tu Nombre](https://github.com/tu-usuario)

</div>
