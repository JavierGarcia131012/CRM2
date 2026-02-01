# 🚀 CRM Backend - Setup y Ejecución

## 📦 Instalación

```bash
cd D:\Github\CRM\apps\backend
npm install
```

## 🗄️ Base de Datos

### Crear archivo .env
```bash
cp .env.example .env
```

### Iniciar PostgreSQL con Docker
```bash
docker run --name crm-postgres -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=crm_db -p 5432:5432 -d postgres:16
```

### Ejecutar migraciones
```bash
npm run prisma:migrate
npm run prisma:seed
```

## 🚀 Ejecutar

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 📝 Credenciales por defecto
- Email: kjgarcia_ad@hotmail.com
- Password: Admin123!

## 🔧 Scripts disponibles
- `npm run dev` - Modo desarrollo
- `npm run build` - Compilar TypeScript
- `npm run prisma:migrate` - Crear migraciones
- `npm run prisma:seed` - Poblar BD
- `npm run prisma:studio` - Ver BD
