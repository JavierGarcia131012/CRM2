# 🚀 CRM Enterprise - Sistema Completo

Sistema CRM profesional con:
- ✅ **POS** - Punto de venta completo
- ✅ **Inventario** - Gestión de productos y stock
- ✅ **Contabilidad** - Asientos contables automáticos
- ✅ **Caja Registradora** - Control de efectivo
- ✅ **CRM** - Gestión de clientes y leads

---

## 📋 Requisitos

- Node.js 20+
- Docker Desktop
- Git

---

## 🚀 Instalación Rápida

### 1. Clonar repositorio
```bash
git clone https://github.com/tu-usuario/CRM.git
cd CRM
```

### 2. Iniciar servicios Docker
```bash
cd infra/docker
docker-compose -f docker-compose.dev.yml up -d
```

### 3. Backend
```bash
cd ../../apps/backend
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

### 4. Frontend (próximamente)
```bash
cd ../frontend
npm install
npm run dev
```

---

## 📝 Credenciales por defecto

**Email:** admin@demo.com  
**Password:** Admin123!

---

## 🗄️ Base de Datos

### PostgreSQL
- Host: localhost
- Port: 5432
- Database: crm_db
- User: postgres
- Password: postgres123

### Redis
- Host: localhost
- Port: 6379
- Password: redis123

---

## 📚 API Endpoints

### Auth
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

---

## 🛠️ Scripts Útiles

```bash
# Ver logs de Docker
docker-compose -f infra/docker/docker-compose.dev.yml logs -f

# Parar servicios
docker-compose -f infra/docker/docker-compose.dev.yml down

# Reiniciar BD
docker-compose -f infra/docker/docker-compose.dev.yml down -v
docker-compose -f infra/docker/docker-compose.dev.yml up -d
cd apps/backend && npm run prisma:migrate && npm run prisma:seed
```

---

## 📁 Estructura

```
CRM/
├── apps/
│   ├── backend/          # API Node.js + Express + Prisma
│   └── frontend/         # React + Vite (próximamente)
├── infra/
│   └── docker/           # Docker Compose
└── packages/             # Tipos compartidos
```

---

## 🎯 Próximos Pasos

1. ✅ Backend funcionando
2. ⏳ Frontend React
3. ⏳ Módulos POS e Inventario completos
4. ⏳ Dockerización completa
5. ⏳ Deploy a producción

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

MIT License - ver archivo LICENSE
