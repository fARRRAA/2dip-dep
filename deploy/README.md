# 📦 Deploy Scripts для VideoFy

Эта папка содержит все необходимые скрипты и конфигурации для деплоя проекта.

## 📋 Содержимое

### 🔧 Скрипты

1. **install.sh** - Автоматическая установка всех зависимостей на новом сервере
   ```bash
   sudo bash install.sh
   ```

2. **update.sh** - Обновление проекта (git pull + rebuild)
   ```bash
   ./update.sh
   ```

3. **backup.sh** - Создание резервной копии uploads и .env файлов
   ```bash
   ./backup.sh
   ```

### ⚙️ Конфигурации

1. **ecosystem.config.js** - PM2 конфигурация для обоих приложений
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   ```

2. **nginx-backend.conf** - Nginx конфигурация для бэкенда
   ```bash
   sudo cp nginx-backend.conf /etc/nginx/sites-available/videofy-backend
   sudo ln -s /etc/nginx/sites-available/videofy-backend /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

3. **nginx-frontend.conf** - Nginx конфигурация для фронтенда
   ```bash
   sudo cp nginx-frontend.conf /etc/nginx/sites-available/videofy-frontend
   sudo ln -s /etc/nginx/sites-available/videofy-frontend /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## 🚀 Быстрый старт

### На новом сервере:

```bash
# 1. Установите зависимости
sudo bash deploy/install.sh

# 2. Склонируйте проект
cd /var/www/videofy
git clone <your-repo> .

# 3. Настройте .env файлы
cp 2dip-back/.env.example 2dip-back/.env
cp 2dip-front/.env.example 2dip-front/.env.local
nano 2dip-back/.env
nano 2dip-front/.env.local

# 4. Установите зависимости проектов
cd 2dip-back && npm install --production
npx prisma generate
npx prisma migrate deploy
npm run build

cd ../2dip-front
npm install --production=false
npm run build

# 5. Настройте Nginx
sudo cp deploy/nginx-backend.conf /etc/nginx/sites-available/videofy-backend
sudo cp deploy/nginx-frontend.conf /etc/nginx/sites-available/videofy-frontend
sudo ln -s /etc/nginx/sites-available/videofy-backend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/videofy-frontend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# 6. Запустите приложения
cd /var/www/videofy
pm2 start deploy/ecosystem.config.js
pm2 save
pm2 startup

# 7. Получите SSL сертификаты
sudo certbot --nginx -d api.yourdomain.com
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Для обновления проекта:

```bash
cd /var/www/videofy
./deploy/update.sh
```

### Для создания бэкапа:

```bash
cd /var/www/videofy
./deploy/backup.sh
```

## 🔍 Проверка статуса

```bash
# PM2
pm2 status
pm2 logs
pm2 monit

# Nginx
sudo systemctl status nginx
sudo nginx -t

# Порты
sudo netstat -tulpn | grep :4200  # Backend
sudo netstat -tulpn | grep :3000  # Frontend
sudo netstat -tulpn | grep :80    # HTTP
sudo netstat -tulpn | grep :443   # HTTPS
```

## 📚 Дополнительно

Полная документация: [../DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)


