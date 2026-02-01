#!/bin/bash

# ============================================
# SCRIPT DE VERIFICACIÓN DEL SISTEMA CRM
# ============================================

echo "╔════════════════════════════════════════════════╗"
echo "║  VERIFICACIÓN DEL SISTEMA CRM - 27 ENE 2026   ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Contadores
CHECKS=0
PASSED=0
FAILED=0

# Función para checks
check() {
    local name=$1
    local command=$2
    
    CHECKS=$((CHECKS + 1))
    
    if eval "$command" > /dev/null 2>&1; then
        echo -e "${GREEN}✓${NC} ${name}"
        PASSED=$((PASSED + 1))
    else
        echo -e "${RED}✗${NC} ${name}"
        FAILED=$((FAILED + 1))
    fi
}

echo "📋 VERIFICACIONES PREVIAS"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check "Node.js instalado" "node --version"
check "npm instalado" "npm --version"
check "Docker instalado" "docker --version"
check "Docker Compose instalado" "docker-compose --version"

echo ""
echo "📁 ESTRUCTURA DEL PROYECTO"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check "Carpeta apps/backend existe" "test -d apps/backend"
check "Carpeta apps/frontend existe" "test -d apps/frontend"
check "Carpeta infra/docker existe" "test -d infra/docker"
check "Backend package.json existe" "test -f apps/backend/package.json"
check "Frontend package.json existe" "test -f apps/frontend/package.json"
check "Docker Compose existe" "test -f infra/docker/docker-compose.dev.yml"
check "Prisma schema existe" "test -f apps/backend/prisma/schema.prisma"

echo ""
echo "🔐 VARIABLES DE ENTORNO"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check "Backend .env existe" "test -f apps/backend/.env"
check "Frontend .env existe" "test -f apps/frontend/.env"
check "Docker .env existe" "test -f infra/docker/.env"

echo ""
echo "📦 DEPENDENCIAS"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check "Backend node_modules existe" "test -d apps/backend/node_modules"
check "Frontend node_modules existe" "test -d apps/frontend/node_modules"

echo ""
echo "🐳 DOCKER"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

check "Contenedor PostgreSQL existe" "docker ps -a | grep crm-postgres"
check "Contenedor Redis existe" "docker ps -a | grep crm-redis"
check "Contenedor Backend existe" "docker ps -a | grep crm-backend"
check "Contenedor Frontend existe" "docker ps -a | grep crm-frontend"

echo ""
echo "🌐 CONECTIVIDAD"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Solo si Docker está corriendo
if command -v docker &> /dev/null; then
    check "Backend responde" "curl -s http://localhost:3000/health | grep -q ok"
    check "Frontend responde" "curl -s http://localhost:5173 | grep -q html"
    check "PostgreSQL responde" "nc -z localhost 5432"
    check "Redis responde" "nc -z localhost 6379"
else
    echo -e "${YELLOW}⚠${NC} Docker no está corriendo, saltando verificaciones de conectividad"
fi

echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║  RESUMEN                                       ║"
echo "╚════════════════════════════════════════════════╝"

echo -e "Total verificaciones: ${BLUE}${CHECKS}${NC}"
echo -e "Pasadas: ${GREEN}${PASSED}${NC}"
echo -e "Fallidas: ${RED}${FAILED}${NC}"

echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ SISTEMA LISTO PARA LEVANTARSE${NC}"
    echo ""
    echo "Próximos pasos:"
    echo "1. cd infra/docker"
    echo "2. docker-compose -f docker-compose.dev.yml up -d"
    echo "3. Acceder a http://localhost:5173"
else
    echo -e "${RED}✗ REVISAR ERRORES ANTES DE LEVANTAR${NC}"
    echo ""
    echo "Resolución:"
    echo "1. Instala dependencias faltantes"
    echo "2. Crea archivos .env requeridos"
    echo "3. Ejecuta: npm install (en backend y frontend)"
fi

echo ""
