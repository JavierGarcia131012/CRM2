# Imagen base
FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache openssl libc6-compat curl python3 make g++ cairo-dev jpeg-dev pango-dev giflib-dev

# Stage de dependencias de producción
FROM base AS deps
COPY package*.json ./
RUN npm install --build-from-source && \
    npm cache clean --force

# Stage de dependencias de desarrollo
FROM base AS deps-dev
COPY package*.json ./
RUN npm install --build-from-source && \
    npm cache clean --force

# Stage de build
FROM base AS builder
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate && \
    npm run build

# Stage de desarrollo
FROM base AS development
ENV NODE_ENV=development
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
# Prisma se regenera en cada inicio via docker-compose CMD
# para detectar cambios en schema.prisma

# Stage de producción
FROM base AS production
ENV NODE_ENV=production
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./
RUN npx prisma generate

# Verificar que el archivo principal existe
RUN test -f dist/main.js || (echo "ERROR: dist/main.js no encontrado" && exit 1)

EXPOSE 3000
USER node
CMD ["node", "dist/main.js"]
