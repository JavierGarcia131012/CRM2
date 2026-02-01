#!/bin/bash
# Script para levantar el CRM localmente sin Docker

set -e

echo "🚀 Iniciando CRM Enterprise..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para mostrar errores
error() {
    echo -e "${RED}❌ Error: $1${NC}"
    exit 1
}

success() {
    echo -e "${GREEN}✅ $1${NC}"
}

info() {
    echo -e "${YELLOW}ℹ️  $1${NC}"
}

# 1. Verificar requisitos
info "Verificando requisitos..."

if ! command -v node &> /dev/null; then
    error "Node.js no está instalado"
fi

if ! command -v npm &> /dev/null; then
    error "npm no está instalado"
fi

# 2. Instalar dependencias del backend
info "Instalando dependencias del backend..."
cd apps/backend
npm install || error "Error instalando backend"
success "Backend dependencias instaladas"

# 3. Generar cliente Prisma
info "Generando cliente Prisma..."
npx prisma generate || error "Error generando Prisma"
success "Cliente Prisma generado"

# 4. Ejecutar migraciones
info "Ejecutando migraciones..."
npx prisma migrate dev --name init || error "Error ejecutando migraciones"
success "Migraciones completadas"

# 5. Instalar dependencias del frontend
cd ../../apps/frontend
info "Instalando dependencias del frontend..."
npm install || error "Error instalando frontend"
success "Frontend dependencias instaladas"

# 6. Mensaje final
echo ""
echo "=================================================="
echo -e "${GREEN}✅ Setup completado exitosamente!${NC}"
echo "=================================================="
echo ""
echo "Para iniciar los servicios, en dos terminales diferentes ejecuta:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd apps/backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd apps/frontend"
echo "  npm run dev"
echo ""
echo "URLs:"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3000"
echo "  API:      http://localhost:3000/api"
echo ""
echo "Credenciales de ejemplo:"
echo "  Email: admin@demo-empresa.com"
echo "  Password: Admin123!"
echo ""
