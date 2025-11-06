#!/bin/bash

# 🔄 Скрипт автоматического обновления VideoFy проекта
# Использование: ./update.sh

set -e  # Остановка при ошибке

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🔄 Начинаем обновление VideoFy...${NC}\n"

# Проверка прав доступа
if [ ! -w "." ]; then
    echo -e "${RED}❌ Ошибка: Недостаточно прав доступа${NC}"
    exit 1
fi

# Переходим в корневую папку проекта
PROJECT_DIR="/var/www/videofy"
cd "$PROJECT_DIR" || exit 1

# Получаем последние изменения
echo -e "${YELLOW}📥 Получаем изменения из Git...${NC}"
git fetch origin
git pull origin main

# Обновляем бэкенд
echo -e "\n${BLUE}🔴 Обновляем бэкенд...${NC}"
cd "$PROJECT_DIR/2dip-back"

echo "  📦 Установка зависимостей..."
npm install --production

echo "  🗄️  Обновление Prisma..."
npx prisma generate
npx prisma migrate deploy

echo "  🔨 Сборка проекта..."
npm run build

echo "  🔄 Перезапуск сервиса..."
pm2 restart videofy-backend

# Обновляем фронтенд
echo -e "\n${BLUE}🔵 Обновляем фронтенд...${NC}"
cd "$PROJECT_DIR/2dip-front"

echo "  📦 Установка зависимостей..."
npm install --production=false

echo "  🔨 Сборка проекта..."
npm run build

echo "  🔄 Перезапуск сервиса..."
pm2 restart videofy-frontend

# Очистка кэша Nginx (опционально)
echo -e "\n${YELLOW}🗑️  Очистка кэша Nginx...${NC}"
sudo systemctl reload nginx

# Проверка статуса
echo -e "\n${GREEN}✅ Обновление завершено!${NC}\n"
echo -e "${BLUE}📊 Статус приложений:${NC}"
pm2 status

echo -e "\n${GREEN}🎉 Все готово!${NC}"
echo -e "Логи: ${YELLOW}pm2 logs${NC}"
echo -e "Мониторинг: ${YELLOW}pm2 monit${NC}"


