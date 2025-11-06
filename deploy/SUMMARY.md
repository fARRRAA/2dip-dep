# 📦 Сводка по деплою VideoFy

## 🎯 Что было создано

### 📚 Документация
1. **[DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md)** (главная) - Полное пошаговое руководство по деплою (10+ разделов)
2. **[CHECKLIST.md](./CHECKLIST.md)** - Детальный чек-лист с отметками ✅ 
3. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Быстрая справка с командами
4. **[RASPBERRY_PI_SETUP.md](./RASPBERRY_PI_SETUP.md)** - Специальный гайд для Raspberry Pi
5. **[README.md](./README.md)** - Описание скриптов и конфигов

### 🔧 Скрипты автоматизации
1. **install.sh** - Автоматическая установка всех зависимостей на новом сервере
2. **update.sh** - Обновление проекта одной командой (git pull + rebuild)
3. **backup.sh** - Создание резервных копий uploads и .env файлов

### ⚙️ Конфигурационные файлы
1. **ecosystem.config.js** - PM2 конфигурация для обоих приложений
2. **nginx-backend.conf** - Nginx конфигурация для API сервера
3. **nginx-frontend.conf** - Nginx конфигурация для веб-приложения

### 📝 Примеры .env файлов
1. **2dip-back/.env.example** - Шаблон для бэкенда
2. **2dip-front/.env.example** - Шаблон для фронтенда

---

## 🚀 Три способа деплоя

### 1️⃣ Полностью автоматический (рекомендуется)
```bash
# На сервере
sudo bash deploy/install.sh
# Затем следуйте инструкциям скрипта
```

### 2️⃣ С использованием чек-листа
Откройте [CHECKLIST.md](./CHECKLIST.md) и следуйте пунктам по порядку, отмечая выполненные.

### 3️⃣ Полное ручное управление
Следуйте [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md) шаг за шагом.

---

## 📋 Быстрый старт (5 минут для опытных)

```bash
# 1. На сервере - установка зависимостей
sudo bash deploy/install.sh

# 2. Настройка .env
cp 2dip-back/.env.example 2dip-back/.env
cp 2dip-front/.env.example 2dip-front/.env.local
nano 2dip-back/.env      # Заполните данные
nano 2dip-front/.env.local

# 3. Сборка проектов
cd 2dip-back && npm install --production && npx prisma generate && npx prisma migrate deploy && npm run build
cd ../2dip-front && npm install && npm run build

# 4. Nginx конфигурация
sudo cp deploy/nginx-*.conf /etc/nginx/sites-available/
# Отредактируйте домены в конфигах
sudo ln -s /etc/nginx/sites-available/videofy-* /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 5. Запуск
pm2 start deploy/ecosystem.config.js && pm2 save && pm2 startup

# 6. SSL
sudo certbot --nginx -d api.yourdomain.com -d yourdomain.com
```

---

## 🎓 Для начинающих

### Шаг 1: Подготовка
1. Арендуйте VPS сервер (или используйте свой)
2. Зарегистрируйте доменное имя
3. Настройте DNS записи (A records)
4. Подготовьте PostgreSQL базу данных
5. Настройте Gmail App Password

### Шаг 2: Установка
Следуйте [CHECKLIST.md](./CHECKLIST.md) - там все по шагам с галочками.

### Шаг 3: Проверка
Откройте ваш сайт в браузере и проверьте все функции.

---

## 🥧 Для Raspberry Pi

Специальный гайд: [RASPBERRY_PI_SETUP.md](./RASPBERRY_PI_SETUP.md)

**Основные отличия:**
- Увеличение SWAP памяти
- Оптимизация конфигурации PM2
- Ограничение обработки видео
- Мониторинг температуры

---

## 📁 Структура файлов после деплоя

```
/var/www/videofy/
├── 2dip-back/
│   ├── dist/                 # Скомпилированный бэкенд
│   ├── uploads/              # Загруженные файлы (видео, изображения)
│   │   ├── videos/
│   │   ├── thumbnails/
│   │   ├── avatars/
│   │   └── banners/
│   ├── .env                  # Конфигурация бэкенда
│   └── ...
├── 2dip-front/
│   ├── .next/                # Скомпилированный фронтенд
│   ├── .env.local            # Конфигурация фронтенда
│   └── ...
├── deploy/                   # Скрипты и конфиги
│   ├── install.sh            # ✅ Исполняемый
│   ├── update.sh             # ✅ Исполняемый
│   ├── backup.sh             # ✅ Исполняемый
│   ├── ecosystem.config.js
│   ├── nginx-backend.conf
│   ├── nginx-frontend.conf
│   └── *.md                  # Документация
├── DEPLOYMENT_GUIDE.md       # Главная документация
└── README.md

/etc/nginx/sites-available/
├── videofy-backend
└── videofy-frontend

/etc/nginx/sites-enabled/
├── videofy-backend -> ../sites-available/videofy-backend
└── videofy-frontend -> ../sites-available/videofy-frontend

/backup/videofy/
└── videofy_backup_YYYYMMDD_HHMMSS.tar.gz
```

---

## 🔑 Важные переменные окружения

### Backend (.env)
- `DATABASE_URL` - строка подключения к PostgreSQL
- `JWT_SECRET` - секретный ключ для JWT токенов
- `CLIENT_URL` - URL вашего фронтенда
- `GMAIL_EMAIL` + `GMAIL_PASSWORD` - для отправки email

### Frontend (.env.local)
- `NEXT_PUBLIC_API_URL` - URL вашего бэкенд API
- `NEXT_PUBLIC_STATIC_URL` - URL для статических файлов
- `SERVER_URL` - то же, что NEXT_PUBLIC_STATIC_URL

---

## 🛠️ Частые команды

```bash
# Обновление проекта
./deploy/update.sh

# Резервное копирование
./deploy/backup.sh

# Логи
pm2 logs

# Статус
pm2 status

# Перезапуск
pm2 restart all

# Nginx
sudo nginx -t
sudo systemctl reload nginx
```

---

## 🔍 Что проверить после деплоя

### Функциональность
- [ ] Регистрация работает
- [ ] Email подтверждения приходят
- [ ] Вход/выход работает
- [ ] Загрузка видео работает
- [ ] Видео воспроизводятся
- [ ] Изображения загружаются
- [ ] Поиск работает
- [ ] Комментарии работают
- [ ] Подписки работают

### Безопасность
- [ ] HTTPS работает
- [ ] HTTP редиректит на HTTPS
- [ ] SSL сертификаты валидны
- [ ] .env файлы не доступны публично

### Производительность
- [ ] Страницы загружаются быстро (<2 сек)
- [ ] Видео начинает играть быстро
- [ ] Нет ошибок в консоли браузера
- [ ] PM2 показывает стабильное использование памяти

---

## 📊 Мониторинг

### В реальном времени
```bash
pm2 monit
```

### Логи
```bash
pm2 logs
pm2 logs videofy-backend --lines 100
pm2 logs videofy-frontend --lines 100
```

### Системные ресурсы
```bash
htop              # CPU и память
df -h             # Диск
free -h           # RAM и SWAP
```

---

## 🆘 Помощь

### Если что-то не работает:

1. **Проверьте логи:**
   ```bash
   pm2 logs
   sudo tail -f /var/log/nginx/error.log
   ```

2. **Проверьте статус:**
   ```bash
   pm2 status
   sudo systemctl status nginx
   ```

3. **Проверьте .env файлы:**
   ```bash
   cat 2dip-back/.env
   cat 2dip-front/.env.local
   ```

4. **Смотрите документацию:**
   - [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md) - полный гайд
   - [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) - команды
   - [CHECKLIST.md](./CHECKLIST.md) - чек-лист

5. **Troubleshooting раздел** в главном гайде

---

## 📈 Следующие шаги после деплоя

### 1. Настройте автоматические бэкапы
```bash
crontab -e
# Добавьте:
0 2 * * * /var/www/videofy/deploy/backup.sh
```

### 2. Настройте мониторинг
- PM2 Plus (опционально)
- UptimeRobot для проверки доступности
- Cloudflare Analytics

### 3. Оптимизация
- Настройте CDN (Cloudflare)
- Включите кэширование в Nginx
- Оптимизируйте изображения

### 4. Безопасность
- Регулярно обновляйте пакеты
- Настройте fail2ban
- Включите автоматические обновления безопасности

---

## 🎉 Поздравляем!

Ваш VideoFy проект готов к работе!

**Полезные ссылки:**
- Фронтенд: https://yourdomain.com
- API: https://api.yourdomain.com/api
- Swagger документация: https://api.yourdomain.com/api/docs (dev)

**Команда быстрого доступа:**
```bash
alias vf='cd /var/www/videofy'
alias vf-logs='pm2 logs'
alias vf-status='pm2 status'
alias vf-update='./deploy/update.sh'
```

Добавьте в `~/.bashrc` и выполните `source ~/.bashrc`.

---

**Создано:** $(date)
**Версия:** 1.0
**Документация:** Полная
**Скрипты:** Готовы к использованию
**Статус:** ✅ Готово к деплою


