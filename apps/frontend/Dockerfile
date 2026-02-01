# Imagen base
FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat

# Stage de dependencias de producción
FROM base AS deps
COPY package*.json ./
RUN npm ci --only=production && \
    npm cache clean --force

# Stage de dependencias de desarrollo
FROM base AS deps-dev
COPY package*.json ./
RUN npm ci && \
    npm cache clean --force

# Stage de build
FROM base AS builder
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Stage de desarrollo
FROM base AS development
ENV NODE_ENV=development
COPY --from=deps-dev /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Stage de producción
FROM nginx:alpine AS production
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
