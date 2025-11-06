# 🎬 VideoFy - Платформа для видеохостинга

> Полнофункциональная видео-платформа на Next.js и NestJS с PostgreSQL

## 📋 Описание

VideoFy - это современная веб-платформа для хостинга и просмотра видеоконтента, разработанная с использованием последних технологий.

### ✨ Основные возможности

- 🎥 **Загрузка и хостинг видео** с автоматической обработкой в разных качествах
- 👤 **Система аутентификации** с JWT и refresh токенами
- 📧 **Email подтверждение** через Gmail SMTP
- 🔍 **Поиск по видео** с фильтрами и тегами
- 💬 **Комментарии** под видео
- ⭐ **Лайки и дизлайки**
- 🔔 **Система подписок** на каналы
- 📊 **История просмотров**
- 🎨 **Темная и светлая темы**
- 📱 **Адаптивный дизайн**
- 🔐 **Роли пользователей** (User, Moderator, Admin)
- 📈 **Админ панель** для управления контентом
- 🛡️ **Google reCAPTCHA v2** защита

---

## 🛠️ Технологический стек

### Frontend
- **Next.js 15** - React фреймворк
- **TypeScript** - типизация
- **Tailwind CSS** - стилизация
- **React Query** - управление состоянием сервера
- **Redux Toolkit** - глобальное состояние
- **Framer Motion** - анимации
- **React Hook Form** - формы

### Backend
- **NestJS** - Node.js фреймворк
- **Prisma ORM** - работа с БД
- **PostgreSQL** - база данных
- **JWT** - аутентификация
- **FFmpeg** - обработка видео
- **Nodemailer** - отправка email
- **Swagger** - API документация

### Инфраструктура
- **Nginx** - веб-сервер и reverse proxy
- **PM2** - process manager
- **Let's Encrypt** - SSL сертификаты

---

## 📁 Структура проекта

```
2diplom/
├── 2dip-back/           # Backend (NestJS)
│   ├── src/
│   │   ├── auth/        # Аутентификация
│   │   ├── user/        # Пользователи
│   │   ├── video/       # Видео
│   │   ├── channel/     # Каналы
│   │   ├── media/       # Загрузка файлов
│   │   └── ...
│   ├── prisma/          # Схема БД и миграции
│   ├── uploads/         # Загруженные файлы
│   └── package.json
│
├── 2dip-front/          # Frontend (Next.js)
│   ├── src/
│   │   ├── app/         # App Router
│   │   ├── components/  # Компоненты
│   │   ├── services/    # API клиенты
│   │   ├── types/       # TypeScript типы
│   │   └── ...
│   └── package.json
│
├── deploy/              # Скрипты и конфиги для деплоя
│   ├── install.sh       # Автоустановка зависимостей
│   ├── update.sh        # Обновление проекта
│   ├── backup.sh        # Резервное копирование
│   ├── ecosystem.config.js  # PM2 конфигурация
│   ├── nginx-*.conf     # Nginx конфигурации
│   └── *.md             # Документация
│
├── DEPLOYMENT_GUIDE.md  # Полный гайд по деплою
└── README.md            # Этот файл
```

---

## 🚀 Быстрый старт (разработка)

### Требования
- Node.js 20+
- PostgreSQL 14+
- FFmpeg

### Backend

```bash
cd 2dip-back

# Установка зависимостей
npm install

# Создайте .env файл (см. .env.example)
cp .env.example .env
nano .env

# Настройте Prisma
npx prisma generate
npx prisma migrate dev

# (Опционально) Заполните БД тестовыми данными
npm run seed:run

# Запуск в dev режиме
npm run start:dev
```

Backend будет доступен на http://localhost:4200

### Frontend

```bash
cd 2dip-front

# Установка зависимостей
npm install

# Создайте .env.local файл (см. .env.example)
cp .env.example .env.local
nano .env.local

# Запуск в dev режиме
npm run dev
```

Frontend будет доступен на http://localhost:3000

---

## 📦 Деплой на продакшен

### 🎯 Три способа развертывания

#### 1️⃣ Автоматический (рекомендуется)
```bash
sudo bash deploy/install.sh
# Следуйте инструкциям скрипта
```

#### 2️⃣ С чек-листом
Откройте [deploy/CHECKLIST.md](deploy/CHECKLIST.md) и следуйте пошагово.

#### 3️⃣ Полное руководство
Смотрите [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - подробное руководство на 500+ строк.

### 🥧 Для Raspberry Pi
Специальный гайд: [deploy/RASPBERRY_PI_SETUP.md](deploy/RASPBERRY_PI_SETUP.md)

### 📚 Дополнительная документация
- [deploy/SUMMARY.md](deploy/SUMMARY.md) - сводка по деплою
- [deploy/QUICK_REFERENCE.md](deploy/QUICK_REFERENCE.md) - быстрая справка
- [deploy/README.md](deploy/README.md) - описание скриптов

---

## 🔧 Конфигурация

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@host:5432/database"
JWT_SECRET="your-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret-key"
PORT=4200
NODE_ENV=development
CLIENT_URL=http://localhost:3000
GMAIL_EMAIL=your@gmail.com
GMAIL_PASSWORD=app-password
RECAPTCHA_SECRET_KEY=your-secret
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:4200/api
NEXT_PUBLIC_STATIC_URL=http://localhost:4200
SERVER_URL=http://localhost:4200
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-site-key
```

---

## 📖 API Документация

После запуска backend в dev режиме, Swagger документация доступна по адресу:
```
http://localhost:4200/api/docs
```

---

## 🛠️ Полезные команды

### Backend
```bash
# Разработка
npm run start:dev         # Запуск с hot-reload
npm run build             # Сборка для продакшена
npm run start:prod        # Запуск продакшен версии

# База данных
npx prisma generate       # Генерация Prisma клиента
npx prisma migrate dev    # Создание миграции
npx prisma migrate deploy # Применение миграций
npx prisma studio         # GUI для БД
npm run seed:run          # Заполнение тестовыми данными

# Тесты
npm run test              # Юнит тесты
npm run test:e2e          # E2E тесты
```

### Frontend
```bash
# Разработка
npm run dev               # Запуск dev сервера
npm run build             # Сборка для продакшена
npm run start             # Запуск продакшен версии

# Линтинг
npm run lint              # ESLint проверка
```

---

## 🔄 Обновление проекта

На продакшене:
```bash
cd /var/www/videofy
./deploy/update.sh
```

Скрипт автоматически:
1. Получит изменения из Git
2. Установит зависимости
3. Применит миграции БД
4. Соберет проекты
5. Перезапустит сервисы

---

## 💾 Резервное копирование

```bash
cd /var/www/videofy
./deploy/backup.sh
```

Бэкапы сохраняются в `/backup/videofy/`

Автоматическое резервное копирование (каждую ночь в 2:00):
```bash
crontab -e
# Добавьте:
0 2 * * * /var/www/videofy/deploy/backup.sh
```

---

## 🐛 Troubleshooting

### Backend не запускается
```bash
# Проверьте логи
pm2 logs videofy-backend

# Проверьте .env файл
cat 2dip-back/.env

# Проверьте подключение к БД
psql $DATABASE_URL
```

### Frontend ошибки с изображениями
```bash
# Проверьте next.config.ts
# Убедитесь, что remotePatterns настроены правильно

# Проверьте, что backend раздает статику
curl http://localhost:4200/uploads/avatars/test.jpg
```

### Проблемы с загрузкой видео
```bash
# Проверьте права доступа
ls -la 2dip-back/uploads

# Исправьте права
chmod -R 755 2dip-back/uploads

# Проверьте, что FFmpeg установлен
ffmpeg -version
```

Полный список решений: [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md#troubleshooting)

---

## 📊 Мониторинг

### PM2 (продакшен)
```bash
pm2 status               # Статус процессов
pm2 logs                 # Логи всех процессов
pm2 monit                # Мониторинг в реальном времени
pm2 restart all          # Перезапуск всех процессов
```

### Системные ресурсы
```bash
htop                     # CPU и память
df -h                    # Использование диска
free -h                  # RAM и SWAP
```

---

## 🔐 Безопасность

- ✅ JWT аутентификация с refresh токенами
- ✅ Argon2 хеширование паролей
- ✅ HTTPS через Let's Encrypt
- ✅ CORS настроен
- ✅ Helmet.js для безопасности заголовков
- ✅ Rate limiting
- ✅ Google reCAPTCHA v2
- ✅ Валидация всех входных данных
- ✅ SQL injection защита через Prisma ORM

---

## 📝 Лицензия

Этот проект является дипломной работой.

---

## 👥 Автор

**Дипломный проект VideoFy**

---

## 🙏 Благодарности

- Next.js и NestJS команды
- Vercel за отличную документацию
- Prisma за удобную ORM
- Сообщество open-source разработчиков

---

## 📞 Поддержка

Если у вас возникли вопросы по деплою:
1. Смотрите [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)
2. Проверьте [deploy/CHECKLIST.md](deploy/CHECKLIST.md)
3. Используйте [deploy/QUICK_REFERENCE.md](deploy/QUICK_REFERENCE.md)

---

**Статус проекта:** ✅ Готов к деплою
**Последнее обновление:** $(date)



