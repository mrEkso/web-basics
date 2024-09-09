# Вказуємо базовий образ Node.js
FROM node:16

# Встановлюємо робочу директорію в контейнері
WORKDIR /app

# Копіюємо package.json і package-lock.json
COPY package*.json ./

# Встановлюємо залежності
RUN npm install

# Копіюємо решту коду додатку в контейнер
COPY . .

# Запускаємо додаток
CMD ["npm", "start"]
