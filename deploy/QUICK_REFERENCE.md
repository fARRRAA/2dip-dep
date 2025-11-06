# ⚡ Быстрая справка по VideoFy

## 🚀 Быстрый деплой (на новом сервере)

```bash
# 1. Подключитесь к серверу
ssh user@your-server-ip

# 2. Установите зависимости
cd /tmp
git clone <your-repo> videofy
cd videofy
sudo bash deploy/install.sh

# 3. Переместите проект
sudo mv /tmp/videofy /var/www/
sudo chown -R $USER:$USER /var/www/videofy
cd /var/www/videofy

# 4. Настройте .env файлы
nano 2dip-back/.env
nano 2dip-front/.env.local

# 5. Установите зависимости и соберите
cd 2dip-back
npm install --production
npx prisma generate && npx prisma migrate deploy
npm run build

cd ../2dip-front
npm install --production=false
npm run build

# 6. Настройте Nginx
cd /var/www/videofy
sudo cp deploy/nginx-backend.conf /etc/nginx/sites-available/videofy-backend
sudo cp deploy/nginx-frontend.conf /etc/nginx/sites-available/videofy-frontend
sudo nano /etc/nginx/sites-available/videofy-backend   # замените домен
sudo nano /etc/nginx/sites-available/videofy-frontend  # замените домен
sudo ln -s /etc/nginx/sites-available/videofy-backend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/videofy-frontend /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 7. Запустите приложения
pm2 start deploy/ecosystem.config.js
pm2 save && pm2 startup

# 8. Получите SSL
sudo certbot --nginx -d api.yourdomain.com
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## 📝 .env файлы

### Backend (.env)
```env
DATABASE_URL="postgresql://user:pass@host:5432/db?schema=public"
JWT_SECRET="длинная-случайная-строка-32-символа"
JWT_REFRESH_SECRET="другая-длинная-случайная-строка"
PORT=4200
NODE_ENV=production
CLIENT_URL=https://yourdomain.com
GMAIL_EMAIL=your@gmail.com
GMAIL_PASSWORD=app-password-from-gmail
RECAPTCHA_SECRET_KEY=your-secret-key
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_STATIC_URL=https://api.yourdomain.com
SERVER_URL=https://api.yourdomain.com
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-site-key
```

---

## 🔄 Частые команды

### PM2
```bash
pm2 status                    # Статус приложений
pm2 logs                      # Все логи
pm2 logs videofy-backend      # Логи бэкенда
pm2 logs videofy-frontend     # Логи фронтенда
pm2 monit                     # Мониторинг в реальном времени
pm2 restart all               # Перезапуск всех
pm2 restart videofy-backend   # Перезапуск бэкенда
pm2 restart videofy-frontend  # Перезапуск фронтенда
pm2 stop all                  # Остановка всех
pm2 delete all                # Удаление всех
```

### Nginx
```bash
sudo nginx -t                         # Проверка конфигурации
sudo systemctl status nginx           # Статус
sudo systemctl restart nginx          # Перезапуск
sudo systemctl reload nginx           # Перезагрузка конфига
sudo tail -f /var/log/nginx/error.log # Логи ошибок
```

### Проверка портов
```bash
sudo netstat -tulpn | grep :4200  # Бэкенд
sudo netstat -tulpn | grep :3000  # Фронтенд
sudo netstat -tulpn | grep :80    # HTTP
sudo netstat -tulpn | grep :443   # HTTPS
```

### База данных (Prisma)
```bash
cd /var/www/videofy/2dip-back
npx prisma generate           # Генерация клиента
npx prisma migrate deploy     # Применение миграций
npx prisma migrate dev        # Новая миграция (dev)
npx prisma studio             # GUI для БД
npm run seed:run              # Заполнение данными
```

---

## 🔄 Обновление проекта

### Автоматическое (рекомендуется)
```bash
cd /var/www/videofy
./deploy/update.sh
```

### Ручное
```bash
cd /var/www/videofy
git pull origin main

# Бэкенд
cd 2dip-back
npm install --production
npx prisma generate
npx prisma migrate deploy
npm run build
pm2 restart videofy-backend

# Фронтенд
cd ../2dip-front
npm install --production=false
npm run build
pm2 restart videofy-frontend
```

---

## 💾 Резервное копирование

```bash
cd /var/www/videofy
./deploy/backup.sh

# Просмотр бэкапов
ls -lh /backup/videofy/

# Восстановление из бэкапа
cd /backup/videofy
tar -xzf videofy_backup_YYYYMMDD_HHMMSS.tar.gz
rsync -avz videofy_backup_YYYYMMDD_HHMMSS/uploads/ /var/www/videofy/2dip-back/uploads/
```

---

## 🔐 SSL сертификаты

### Получение
```bash
sudo certbot --nginx -d api.yourdomain.com
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

### Продление (автоматическое)
```bash
sudo systemctl status certbot.timer  # Проверка статуса
sudo certbot renew --dry-run         # Тестовое продление
```

### Ручное продление
```bash
sudo certbot renew
sudo systemctl reload nginx
```

---

## 🐛 Решение проблем

### Приложение не запускается
```bash
# Проверьте логи
pm2 logs videofy-backend --lines 100
pm2 logs videofy-frontend --lines 100

# Проверьте .env файлы
cat /var/www/videofy/2dip-back/.env
cat /var/www/videofy/2dip-front/.env.local

# Проверьте сборку
cd /var/www/videofy/2dip-back && ls -la dist/
cd /var/www/videofy/2dip-front && ls -la .next/
```

### 502 Bad Gateway
```bash
# Проверьте, что приложения запущены
pm2 status

# Проверьте порты
sudo netstat -tulpn | grep :4200
sudo netstat -tulpn | grep :3000

# Перезапустите
pm2 restart all
sudo systemctl restart nginx
```

### База данных недоступна
```bash
# Проверьте подключение
psql $DATABASE_URL

# Проверьте миграции
cd /var/www/videofy/2dip-back
npx prisma migrate status
```

### Загрузка файлов не работает
```bash
# Проверьте права
ls -la /var/www/videofy/2dip-back/uploads

# Исправьте права
sudo chown -R $USER:$USER /var/www/videofy/2dip-back/uploads
chmod -R 755 /var/www/videofy/2dip-back/uploads

# Проверьте место на диске
df -h
```

### Изображения не загружаются
```bash
# Проверьте Nginx конфиг для статики
sudo nano /etc/nginx/sites-available/videofy-backend
# Убедитесь, что location /uploads настроен правильно

# Проверьте CORS
curl -I https://api.yourdomain.com/uploads/avatars/test.jpg
```

---

## 📊 Мониторинг

### Использование ресурсов
```bash
# CPU и память
htop

# Место на диске
df -h

# PM2 мониторинг
pm2 monit

# Размер папки uploads
du -sh /var/www/videofy/2dip-back/uploads
```

### Логи
```bash
# PM2 логи
pm2 logs --lines 100

# Nginx логи
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Системные логи
journalctl -u nginx -f
dmesg | tail
```

---

## 🔧 Полезные алиасы

Добавьте в `~/.bashrc`:
```bash
# VideoFy алиасы
alias vf='cd /var/www/videofy'
alias vf-logs='pm2 logs'
alias vf-status='pm2 status'
alias vf-restart='pm2 restart all'
alias vf-update='cd /var/www/videofy && ./deploy/update.sh'
alias vf-backup='cd /var/www/videofy && ./deploy/backup.sh'
alias vf-nginx='sudo systemctl status nginx'
alias vf-nginx-reload='sudo nginx -t && sudo systemctl reload nginx'
```

Применить:
```bash
source ~/.bashrc
```

---

## 📚 Дополнительная документация

- **Полный гайд:** [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)
- **Чек-лист:** [CHECKLIST.md](./CHECKLIST.md)
- **Скрипты:** [README.md](./README.md)

---

## 🆘 Контакты и помощь

При возникновении проблем:
1. Проверьте логи: `pm2 logs`
2. Проверьте статус: `pm2 status`
3. Смотрите troubleshooting в [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)
4. Откройте issue в репозитории

**Важные файлы:**
- `/var/www/videofy/2dip-back/.env` - конфиг бэкенда
- `/var/www/videofy/2dip-front/.env.local` - конфиг фронтенда
- `/etc/nginx/sites-available/videofy-*` - конфиги Nginx
- `/var/www/videofy/2dip-back/uploads/` - загруженные файлы

**Бэкапы хранятся в:** `/backup/videofy/`

