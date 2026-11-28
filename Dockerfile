# ===== Стадия сборки =====
FROM node:22-alpine AS build

WORKDIR /app

# Зависимости ставим отдельным слоем — кеш не сбрасывается при правках кода
COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ===== Стадия запуска =====
FROM node:22-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/dist ./dist
COPY data ./data

# Контент визитки читается из /app/data/content.json
EXPOSE 3002

CMD ["node", "dist/server.js"]