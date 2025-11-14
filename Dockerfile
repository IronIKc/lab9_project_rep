# Stage 1: Build stage
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем ВСЕ зависимости (и devDependencies)
RUN npm install

# Копируем исходный код
COPY . .

# Собираем приложение
RUN npm run build

# Stage 2: Production stage
FROM node:20-alpine

WORKDIR /usr/src/app

# Копируем только необходимые файлы из stage 1
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/dist ./dist

# Указываем порт
EXPOSE 3000

# Запускаем приложение
CMD ["node", "dist/main.js"]