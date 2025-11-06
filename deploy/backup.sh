#!/bin/bash

# 💾 Скрипт резервного копирования VideoFy
# Использование: ./backup.sh

set -e

# Переменные
BACKUP_DIR="/backup/videofy"
PROJECT_DIR="/var/www/videofy"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="videofy_backup_$DATE"

# Цвета
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}💾 Начинаем резервное копирование...${NC}\n"

# Создание директории для бэкапов
mkdir -p "$BACKUP_DIR"

# Бэкап загруженных файлов
echo "📁 Копирование uploads..."
rsync -avz "$PROJECT_DIR/2dip-back/uploads" "$BACKUP_DIR/$BACKUP_NAME/" --exclude='*.tmp'

# Бэкап .env файлов (осторожно, содержат секреты!)
echo "🔐 Копирование конфигурационных файлов..."
cp "$PROJECT_DIR/2dip-back/.env" "$BACKUP_DIR/$BACKUP_NAME/backend.env" 2>/dev/null || true
cp "$PROJECT_DIR/2dip-front/.env.local" "$BACKUP_DIR/$BACKUP_NAME/frontend.env" 2>/dev/null || true

# Архивация
echo "📦 Создание архива..."
cd "$BACKUP_DIR"
tar -czf "$BACKUP_NAME.tar.gz" "$BACKUP_NAME"
rm -rf "$BACKUP_NAME"

# Удаление старых бэкапов (старше 30 дней)
echo "🗑️  Удаление старых бэкапов..."
find "$BACKUP_DIR" -name "videofy_backup_*.tar.gz" -mtime +30 -delete

echo -e "\n${GREEN}✅ Бэкап завершен!${NC}"
echo -e "Файл: ${YELLOW}$BACKUP_DIR/$BACKUP_NAME.tar.gz${NC}"
ls -lh "$BACKUP_DIR/$BACKUP_NAME.tar.gz"


