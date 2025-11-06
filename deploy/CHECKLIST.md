# ✅ Чек-лист деплоя VideoFy

## Перед деплоем

### 1. Подготовка сервера
- [ ] Ubuntu/Debian Linux установлен
- [ ] SSH доступ настроен
- [ ] Минимум 2GB RAM (лучше 4GB+)
- [ ] 20GB+ свободного места на диске
- [ ] Порты 80 и 443 открыты

### 2. DNS настройки
- [ ] Домен для фронтенда указывает на IP сервера (A record)
- [ ] Домен для бэкенда указывает на IP сервера (A record)
- [ ] DNS записи распространились (проверка: `nslookup yourdomain.com`)

### 3. База данных
- [ ] PostgreSQL база данных создана
- [ ] Есть `DATABASE_URL` connection string
- [ ] Подключение к БД работает (проверка: `psql $DATABASE_URL`)

### 4. Email настройки
- [ ] Gmail аккаунт готов
- [ ] App Password создан ([создать](https://myaccount.google.com/apppasswords))
- [ ] SMTP настройки записаны

### 5. reCAPTCHA (опционально)
- [ ] Site Key получен
- [ ] Secret Key получен
- [ ] Домены добавлены в reCAPTCHA консоли

---

## Установка на сервере

### 1. Базовая установка
```bash
# Подключение к серверу
ssh user@your-server-ip

# Запуск автоматической установки
cd /var/www/videofy
sudo bash deploy/install.sh
```
 
**Проверка:**
- [ ] Node.js v20+ установлен (`node --version`)
- [ ] PM2 установлен (`pm2 --version`)
- [ ] Nginx установлен (`nginx -v`)
- [ ] FFmpeg установлен (`ffmpeg -version`)
- [ ] Git установлен (`git --version`)

### 2. Загрузка проекта
```bash
cd /var/www/videofy
git clone <your-repo-url> .
```

**Проверка:**
- [ ] Файлы проекта в `/var/www/videofy`
- [ ] Папки `2dip-back` и `2dip-front` существуют

### 3. Настройка бэкенда

#### 3.1 Создание .env файла
```bash
cd /var/www/videofy/2dip-back
cp .env.example .env
nano .env
```

**Заполните:**
- [ ] `DATABASE_URL` - строка подключения к PostgreSQL
- [ ] `JWT_SECRET` - случайная строка (32+ символа)
- [ ] `JWT_REFRESH_SECRET` - другая случайная строка
- [ ] `PORT=4200`
- [ ] `NODE_ENV=production`
- [ ] `CLIENT_URL` - URL вашего фронтенда (https://yourdomain.com)
- [ ] `GMAIL_EMAIL` - ваш Gmail
- [ ] `GMAIL_PASSWORD` - App Password от Gmail
- [ ] `RECAPTCHA_SECRET_KEY` - (если используете)

#### 3.2 Установка и сборка
```bash
npm install --production
npx prisma generate      # Генерирует Prisma Client (TypeScript типы для работы с БД)
#npx prisma migrate deploy # Применяет миграции к БД (синхронизирует структуру БД со схемой)
npm run build
```

**Важно:** Даже если БД уже создана, эти команды обязательны:
- **`prisma generate`** - создаёт Prisma Client на основе вашей схемы (`prisma/schema/`). Без этого приложение не сможет работать с БД, так как не будет TypeScript типов и методов для запросов.
- **`prisma migrate deploy`** - применяет все миграции из `prisma/migrations/` к вашей БД. Это гарантирует, что структура таблиц, индексы и связи соответствуют вашей схеме Prisma. Если миграции уже применены, команда просто проверит это и ничего не изменит.

**Проверка:**
- [ ] Зависимости установлены (`node_modules/` существует)
- [ ] Prisma клиент сгенерирован
- [ ] Миграции применены
- [ ] Проект собран (`dist/` существует)

#### 3.3 Создание папок для загрузок
```bash
mkdir -p uploads/{videos,thumbnails,avatars,banners,default}
chmod -R 755 uploads
```

**Проверка:**
- [ ] Папка `uploads/` существует с подпапками

### 4. Настройка фронтенда

#### 4.1 Создание .env.local
```bash
cd /var/www/videofy/2dip-front
cp .env.example .env.local
nano .env.local
```

**Заполните:**
- [ ] `NEXT_PUBLIC_SITE_URL` - https://yourdomain.com
- [ ] `NEXT_PUBLIC_API_URL` - https://api.yourdomain.com/api
- [ ] `NEXT_PUBLIC_STATIC_URL` - https://api.yourdomain.com
- [ ] `SERVER_URL` - https://api.yourdomain.com
- [ ] `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` - (если используете)

#### 4.2 Обновление next.config.ts
```bash
nano next.config.ts
```

**Замените в remotePatterns:**
```typescript
{
    protocol: 'https',
    hostname: 'api.yourdomain.com', // ВАШ ДОМЕН
    pathname: '/**',
}
```

**Проверка:**
- [ ] Домен бэкенда указан правильно

#### 4.3 Установка и сборка
```bash
npm install --production=false
npm run build
```

**Проверка:**
- [ ] Зависимости установлены
- [ ] Проект собран (`.next/` существует)

### 5. Настройка PM2

#### 5.1 Запуск приложений
```bash
cd /var/www/videofy
pm2 start deploy/ecosystem.config.js
pm2 save
pm2 startup
# Выполните команду, которую выведет PM2
```

**Проверка:**
- [ ] `pm2 status` показывает оба приложения как `online`
- [ ] Бэкенд доступен: `curl http://localhost:4200/api`
- [ ] Фронтенд доступен: `curl http://localhost:3000`
- [ ] Логи без критических ошибок: `pm2 logs`

### 6. Настройка Nginx

#### 6.1 Копирование конфигураций
```bash
sudo cp deploy/nginx-backend.conf /etc/nginx/sites-available/videofy-backend
sudo cp deploy/nginx-frontend.conf /etc/nginx/sites-available/videofy-frontend
```

#### 6.2 Редактирование конфигов
```bash
# Замените 'yourdomain.com' на ваш реальный домен
sudo nano /etc/nginx/sites-available/videofy-backend
sudo nano /etc/nginx/sites-available/videofy-frontend
```

**Замените:**
- [ ] `api.yourdomain.com` → ваш домен бэкенда
- [ ] `yourdomain.com` → ваш домен фронтенда
- [ ] `/var/www/videofy` → путь к проекту (если изменили)

#### 6.3 Активация конфигураций
```bash
sudo ln -s /etc/nginx/sites-available/videofy-backend /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/videofy-frontend /etc/nginx/sites-enabled/

# Удаление дефолтного конфига (опционально)
sudo rm /etc/nginx/sites-enabled/default

sudo nginx -t
sudo systemctl reload nginx
```

**Проверка:**
- [ ] `sudo nginx -t` - успешно
- [ ] Nginx перезапущен без ошибок
- [ ] Сайт доступен по HTTP (http://yourdomain.com)

### 7. SSL сертификаты (Let's Encrypt)

#### 7.1 Установка Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

#### 7.2 Получение сертификатов
```bash
# Для бэкенда
sudo certbot --nginx -d api.yourdomain.com

# Для фронтенда
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

**Следуйте инструкциям:**
- [ ] Email адрес указан
- [ ] Согласие с ToS
- [ ] Выбрана опция "Redirect HTTP to HTTPS"

**Проверка:**
- [ ] Сертификаты установлены
- [ ] Сайты доступны по HTTPS
- [ ] HTTP редиректит на HTTPS
- [ ] Автообновление настроено: `sudo systemctl status certbot.timer`

---

## Финальная проверка

### 1. Доступность
- [ ] Фронтенд открывается: https://yourdomain.com
- [ ] API работает: https://api.yourdomain.com/api/docs (если включен Swagger)
- [ ] Статика загружается (изображения, видео)

### 2. Функциональность
- [ ] Регистрация работает
- [ ] Вход работает
- [ ] Email подтверждения приходят
- [ ] Загрузка видео работает
- [ ] Видео воспроизводятся
- [ ] Поиск работает
- [ ] Комментарии работают
- [ ] Подписки работают

### 3. Производительность
- [ ] Страницы загружаются быстро
- [ ] Видео начинает играть без задержек
- [ ] Нет ошибок в консоли браузера

### 4. Безопасность
- [ ] HTTPS работает на обоих доменах
- [ ] SSL сертификаты валидны
- [ ] CORS настроен правильно
- [ ] .env файлы не доступны публично

### 5. Мониторинг
- [ ] PM2 настроен на автозапуск: `pm2 startup`
- [ ] Логи доступны: `pm2 logs`
- [ ] Мониторинг работает: `pm2 monit`

---

## Пост-деплой

### 1. Резервное копирование
```bash
# Настройка автоматического бэкапа
crontab -e
# Добавьте:
0 2 * * * /var/www/videofy/deploy/backup.sh
```

**Проверка:**
- [ ] Cron задача создана
- [ ] Ручной бэкап работает: `./deploy/backup.sh`

### 2. Мониторинг логов
```bash
# Создайте алиасы для удобства
echo "alias logs-backend='pm2 logs videofy-backend'" >> ~/.bashrc
echo "alias logs-frontend='pm2 logs videofy-frontend'" >> ~/.bashrc
source ~/.bashrc
```

### 3. Документация
- [ ] Сохранены все пароли в безопасном месте
- [ ] Записаны команды для обновления
- [ ] Команда знает, как обновлять проект: `./deploy/update.sh`

---

## Troubleshooting

Если что-то не работает:

1. **Проверьте логи:**
   ```bash
   pm2 logs
   sudo tail -f /var/log/nginx/error.log
   ```

2. **Проверьте статус сервисов:**
   ```bash
   pm2 status
   sudo systemctl status nginx
   ```

3. **Проверьте порты:**
   ```bash
   sudo netstat -tulpn | grep :4200
   sudo netstat -tulpn | grep :3000
   ```

4. **Перезапустите сервисы:**
   ```bash
   pm2 restart all
   sudo systemctl restart nginx
   ```

5. **Смотрите полную документацию:**
   - [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)
   - [deploy/README.md](./README.md)

---

## 🎉 Поздравляем!

Если все пункты отмечены ✅, ваш VideoFy проект успешно развернут!

**Полезные команды:**
```bash
# Обновление проекта
cd /var/www/videofy && ./deploy/update.sh

# Бэкап
cd /var/www/videofy && ./deploy/backup.sh

# Мониторинг
pm2 monit

# Логи
pm2 logs
```

