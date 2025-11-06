# 🚀 Полный гайд по деплою VideoFy на Linux сервер с Nginx

## 📋 Содержание
1. [Требования](#требования)
2. [Подготовка сервера](#подготовка-сервера)
3. [Установка зависимостей](#установка-зависимостей)
4. [Настройка бэкенда](#настройка-бэкенда)
5. [Настройка фронтенда](#настройка-фронтенда)
6. [Настройка Nginx](#настройка-nginx)
7. [Настройка PM2 для автозапуска](#настройка-pm2)
8. [SSL сертификаты (Let's Encrypt)](#ssl-сертификаты)
9. [Обновление проекта](#обновление-проекта)
10. [Troubleshooting](#troubleshooting)

---

## 🎯 Требования

### На сервере должно быть:
- **ОС:** Ubuntu 20.04+ / Debian 11+ / любой Linux
- **RAM:** минимум 2GB (рекомендуется 4GB+)
- **Disk:** минимум 20GB свободного места
- **Доступ:** SSH доступ с root или sudo правами
- **Порты:** 80 (HTTP) и 443 (HTTPS) открыты

### Доменные имена (опционально, но рекомендуется):
- `api.yourdomain.com` → бэкенд
- `yourdomain.com` → фронтенд

---

## 🔧 Подготовка сервера

### 1. Подключитесь к серверу по SSH
```bash
ssh user@your-server-ip
```

### 2. Обновите систему
```bash
sudo apt update && sudo apt upgrade -y
```

### 3. Создайте пользователя для приложения (опционально)
```bash
sudo adduser videofy
sudo usermod -aG sudo videofy
su - videofy
```

---

## 📦 Установка зависимостей

### 1. Установите Node.js (v20.x)
```bash
# Установка Node.js 20.x через NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Проверка установки
node --version  # должно быть v20.x.x
npm --version
```

### 2. Установите PM2 (менеджер процессов)
```bash
sudo npm install -g pm2
```

### 3. Установите Nginx
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 4. Установите FFmpeg (для обработки видео)
```bash
sudo apt install ffmpeg -y
ffmpeg -version
```

### 5. Установите Git
```bash
sudo apt install git -y
```

---

## 🔴 Настройка бэкенда

### 1. Клонируйте репозиторий
```bash
cd /var/www
sudo mkdir -p videofy
sudo chown -R $USER:$USER videofy
cd videofy

# Клонируйте ваш репозиторий
git clone <ваш-репозиторий-git> .

# Или загрузите файлы через SCP/SFTP
```

### 2. Перейдите в папку бэкенда
```bash
cd /var/www/videofy/2dip-back
```

### 3. Установите зависимости
```bash
npm install --production
```

### 4. Создайте файл `.env`
```bash
nano .env
```

Вставьте следующее содержимое (замените значения на свои):
```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_REFRESH_SECRET="your-super-secret-refresh-jwt-key-change-this"

# Server
PORT=4200
NODE_ENV=production

# Frontend URL (ваш домен фронтенда)
CLIENT_URL=https://yourdomain.com

# Email (Gmail SMTP)
GMAIL_EMAIL=your-email@gmail.com
GMAIL_PASSWORD=your-app-password

# Google reCAPTCHA (если используете)
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key
```

**Сохраните:** `Ctrl+O`, `Enter`, `Ctrl+X`

### 5. Настройте Prisma
```bash
# Генерация Prisma клиента
npx prisma generate

# Примените миграции к базе данных
npx prisma migrate deploy

# (Опционально) Заполните БД тестовыми данными
npm run seed:run
```

### 6. Соберите проект
```bash
npm run build
```

### 7. Создайте папку для загрузок
```bash
mkdir -p uploads/{videos,thumbnails,avatars,banners,default}
chmod -R 755 uploads
```

### 8. Запустите бэкенд через PM2
```bash
pm2 start dist/src/main.js --name videofy-backend --time
pm2 save
```

### 9. Проверьте статус
```bash
pm2 status
pm2 logs videofy-backend --lines 50
```

Бэкенд должен работать на `http://localhost:4200`

---

## 🔵 Настройка фронтенда

### 1. Перейдите в папку фронтенда
```bash
cd /var/www/videofy/2dip-front
```

### 2. Создайте файл `.env.local`
```bash
nano .env.local
```

Вставьте:
```env
# Public variables
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_STATIC_URL=https://api.yourdomain.com

# Server-side variables
SERVER_URL=https://api.yourdomain.com

# Google reCAPTCHA (если используете)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
```

**Сохраните:** `Ctrl+O`, `Enter`, `Ctrl+X`

### 3. Обновите константы (важно!)
```bash
nano src/constants/constants.ts
```

Измените на:
```typescript
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || ''
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.yourdomain.com/api'
export const STATIC_URL = process.env.NEXT_PUBLIC_STATIC_URL || 'https://api.yourdomain.com'
export const IS_CLIENT = typeof window !== 'undefined'
export const SITE_NAME = 'VideoFy'
```

### 4. Обновите `next.config.ts`
```bash
nano next.config.ts
```

Измените на:
```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'api.yourdomain.com', // ваш домен бэкенда
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
				pathname: '/**',
			}
		],
		unoptimized: false,
	},
	async rewrites() {
		return [
			{
				source: '/uploads/:path*',
				destination: `${process.env.SERVER_URL || 'https://api.yourdomain.com'}/uploads/:path*`
			}
		]
	}
}

export default nextConfig
```

### 5. Установите зависимости
```bash
npm install --production=false
```

### 6. Соберите фронтенд
```bash
npm run build
```

### 7. Запустите через PM2
```bash
pm2 start npm --name videofy-frontend -- start
pm2 save
```

### 8. Проверьте статус
```bash
pm2 status
pm2 logs videofy-frontend --lines 50
```

Фронтенд должен работать на `http://localhost:3000`

---

## ⚙️ Настройка Nginx

### 1. Создайте конфиг для бэкенда
```bash
sudo nano /etc/nginx/sites-available/videofy-backend
```

Вставьте:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    client_max_body_size 3G;
    client_body_timeout 600s;
    proxy_connect_timeout 600s;
    proxy_send_timeout 600s;
    proxy_read_timeout 600s;

    location / {
        proxy_pass http://localhost:4200;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Для больших файлов
        proxy_request_buffering off;
    }

    location /uploads {
        alias /var/www/videofy/2dip-back/uploads;
        expires 30d;
        add_header Cache-Control "public, immutable";
        add_header Access-Control-Allow-Origin *;
    }
}
```

### 2. Создайте конфиг для фронтенда
```bash
sudo nano /etc/nginx/sites-available/videofy-frontend
```

Вставьте:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /_next/static {
        proxy_pass http://localhost:3000;
        expires 365d;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3. Активируйте конфигурации
```bash
sudo ln -s /etc/nginx/sites-available/videofy-backend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/videofy-frontend /etc/nginx/sites-enabled/
```

### 4. Проверьте конфигурацию и перезапустите Nginx
```bash
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔐 SSL сертификаты (Let's Encrypt)

### 1. Установите Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 2. Получите SSL сертификаты
```bash
# Для бэкенда
sudo certbot --nginx -d api.yourdomain.com

# Для фронтенда
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Следуйте инструкциям, выберите опцию перенаправления HTTP → HTTPS.

### 3. Автообновление сертификатов
```bash
sudo systemctl status certbot.timer
```

Certbot автоматически обновляет сертификаты.

---

## 🔄 Настройка PM2 для автозапуска

### 1. Настройте PM2 на автозапуск при перезагрузке
```bash
pm2 startup
# Скопируйте и выполните команду, которую выведет PM2

pm2 save
```

### 2. Проверьте статус
```bash
pm2 list
```

---

## 🔄 Обновление проекта

### Скрипт для автоматического обновления

Создайте файл `update.sh`:
```bash
nano /var/www/videofy/update.sh
```

Вставьте:
```bash
#!/bin/bash

echo "🔄 Начинаем обновление VideoFy..."

# Переходим в корневую папку проекта
cd /var/www/videofy

# Получаем последние изменения
echo "📥 Получаем изменения из Git..."
git pull origin main

# Обновляем бэкенд
echo "🔴 Обновляем бэкенд..."
cd 2dip-back
npm install --production
npx prisma generate
npx prisma migrate deploy
npm run build
pm2 restart videofy-backend

# Обновляем фронтенд
echo "🔵 Обновляем фронтенд..."
cd ../2dip-front
npm install --production=false
npm run build
pm2 restart videofy-frontend

echo "✅ Обновление завершено!"
pm2 status
```

Сделайте файл исполняемым:
```bash
chmod +x /var/www/videofy/update.sh
```

Используйте:
```bash
/var/www/videofy/update.sh
```

---

## 🐛 Troubleshooting

### Проверка логов
```bash
# Логи PM2
pm2 logs videofy-backend --lines 100
pm2 logs videofy-frontend --lines 100

# Логи Nginx
sudo tail -f /var/log/nginx/error.log
sudo tail -f /var/log/nginx/access.log

# Системные логи
journalctl -u nginx -f
```

### Перезапуск сервисов
```bash
# Перезапуск приложений
pm2 restart all

# Перезапуск Nginx
sudo systemctl restart nginx

# Перезапуск сервера
sudo reboot
```

### Проверка портов
```bash
sudo netstat -tulpn | grep :4200  # Бэкенд
sudo netstat -tulpn | grep :3000  # Фронтенд
sudo netstat -tulpn | grep :80    # Nginx HTTP
sudo netstat -tulpn | grep :443   # Nginx HTTPS
```

### Проблемы с загрузкой файлов
```bash
# Проверьте права доступа
ls -la /var/www/videofy/2dip-back/uploads

# Исправьте права
sudo chown -R $USER:$USER /var/www/videofy/2dip-back/uploads
chmod -R 755 /var/www/videofy/2dip-back/uploads
```

### База данных недоступна
```bash
# Проверьте подключение к PostgreSQL
psql $DATABASE_URL

# Проверьте .env файл
cat /var/www/videofy/2dip-back/.env
```

---

## 🎉 Готово!

Ваш проект VideoFy теперь развернут на продакшене!

### Полезные команды:
```bash
# Мониторинг
pm2 monit

# Информация о приложениях
pm2 info videofy-backend
pm2 info videofy-frontend

# Остановка
pm2 stop all

# Удаление из PM2
pm2 delete videofy-backend
pm2 delete videofy-frontend
```

### Доступ к приложению:
- **Фронтенд:** https://yourdomain.com
- **Бэкенд API:** https://api.yourdomain.com/api
- **Swagger документация:** https://api.yourdomain.com/api/docs (только в dev режиме)

---

## 📚 Дополнительные настройки

### Мониторинг с PM2 Plus (опционально)
```bash
pm2 link <secret> <public>
```

### Настройка firewall
```bash
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
sudo ufw enable
sudo ufw status
```

### Резервное копирование
Создайте cron задачу для бэкапа:
```bash
crontab -e
```

Добавьте:
```
0 2 * * * /usr/bin/rsync -avz /var/www/videofy/2dip-back/uploads /backup/videofy-uploads-$(date +\%Y\%m\%d)
```

---

Удачи с деплоем! 🚀


