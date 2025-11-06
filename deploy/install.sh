#!/bin/bash

# 🚀 Скрипт установки VideoFy на новом сервере
# Использование: sudo bash install.sh

set -e  # Остановка при ошибке

# Цвета
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}"
cat << "EOF"
╦  ╦╦╔╦╗╔═╗╔═╗╔═╗╦ ╦
╚╗╔╝║ ║║║╣ ║ ║╠╣ ╚╦╝
 ╚╝ ╩═╩╝╚═╝╚═╝╚   ╩ 
Installation Script
EOF
echo -e "${NC}\n"

# Проверка прав sudo
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}❌ Запустите скрипт с sudo${NC}"
    exit 1
fi

echo -e "${YELLOW}📋 Обновление системы...${NC}"
apt update && apt upgrade -y

echo -e "\n${YELLOW}📦 Установка зависимостей...${NC}"

# Node.js 20.x
if ! command -v node &> /dev/null; then
    echo "  ➜ Установка Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
    apt-get install -y nodejs
else
    echo "  ✓ Node.js уже установлен ($(node --version))"
fi

# PM2
if ! command -v pm2 &> /dev/null; then
    echo "  ➜ Установка PM2..."
    npm install -g pm2
else
    echo "  ✓ PM2 уже установлен"
fi

# Nginx
if ! command -v nginx &> /dev/null; then
    echo "  ➜ Установка Nginx..."
    apt install nginx -y
    systemctl enable nginx
    systemctl start nginx
else
    echo "  ✓ Nginx уже установлен"
fi

# FFmpeg
if ! command -v ffmpeg &> /dev/null; then
    echo "  ➜ Установка FFmpeg..."
    apt install ffmpeg -y
else
    echo "  ✓ FFmpeg уже установлен"
fi

# Git
if ! command -v git &> /dev/null; then
    echo "  ➜ Установка Git..."
    apt install git -y
else
    echo "  ✓ Git уже установлен"
fi

# Создание структуры папок
echo -e "\n${YELLOW}📁 Создание структуры папок...${NC}"
mkdir -p /var/www/videofy
mkdir -p /var/log/pm2
mkdir -p /backup/videofy

echo -e "\n${YELLOW}🔐 Настройка Firewall...${NC}"
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

echo -e "\n${GREEN}✅ Установка завершена!${NC}\n"
echo -e "${BLUE}Следующие шаги:${NC}"
echo -e "1. Загрузите проект в /var/www/videofy"
echo -e "2. Настройте .env файлы"
echo -e "3. Следуйте инструкциям в DEPLOYMENT_GUIDE.md"
echo -e "\n${YELLOW}Версии установленных компонентов:${NC}"
echo -e "Node.js: $(node --version)"
echo -e "NPM: $(npm --version)"
echo -e "PM2: $(pm2 --version)"
echo -e "Nginx: $(nginx -v 2>&1 | cut -d'/' -f2)"
echo -e "FFmpeg: $(ffmpeg -version | head -n1 | cut -d' ' -f3)"


