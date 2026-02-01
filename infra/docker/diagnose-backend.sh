#!/bin/bash

echo "🔍 DIAGNÓSTICO DEL BACKEND - CRM ENTERPRISE"
echo "=========================================="
echo ""

# 1. Verificar si el contenedor está corriendo
echo "1. Estado de contenedores Docker:"
docker-compose -f docker-compose.dev.yml ps

echo ""
echo "2. Últimos logs del backend (últimas 30 líneas):"
docker-compose -f docker-compose.dev.yml logs --tail=30 backend

echo ""
echo "3. Verificar si el puerto 3000 está escuchando:"
curl -s http://localhost:3000/health || echo "❌ Backend NO responde"

echo ""
echo "4. Logs en tiempo real (presiona Ctrl+C para salir):"
docker-compose -f docker-compose.dev.yml logs -f backend
