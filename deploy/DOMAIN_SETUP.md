# 🌐 Гайд по настройке доменных имён для VideoFy

## 🎯 Что нужно настроить

Для полноценной работы VideoFy нужно настроить **два поддомена**:

1. **`videofy.mmm.ru`** → фронтенд (Next.js)
2. **`videofy.api.mmm.ru`** → бэкенд (NestJS API)

> **Примечание:** Если у вас уже есть домен (например, `mmm.ru`), вы создаёте **поддомены** к нему.



## 📋 Шаг 1: Настройка DNS записей для поддоменов

### Где настраивать:

DNS записи для поддоменов настраиваются **там же, где настроен основной домен `mmm.ru`**:
- У регистратора домена (reg.ru, nic.ru и т.д.)
- Или на сервере, если DNS зона там

### Как настроить:

#### Вариант A: Через панель управления регистратора

1. **Войдите в панель управления** регистратора домена `mmm.ru`
2. **Найдите раздел "DNS"** или "Управление DNS" для домена `mmm.ru`
3. **Добавьте A записи для поддоменов:**

```
Тип: A
Имя: videofy
Значение: IP-адрес-вашего-сервера
TTL: 3600 (или авто)

Тип: A
Имя: videofy.api
Значение: IP-адрес-вашего-сервера
TTL: 3600 (или авто)
```

**Важно:** 
- Имя записи должно быть **`videofy`** (без `.mmm.ru`)
- Имя записи должно быть **`videofy.api`** (без `.mmm.ru`)
- Это создаст поддомены `videofy.mmm.ru` и `videofy.api.mmm.ru`

**Пример для reg.ru:**
```
Имя записи: videofy
Тип: A
Значение: 192.168.1.100
TTL: 3600

Имя записи: videofy.api
Тип: A
Значение: 192.168.1.100
TTL: 3600
```

**Пример для nic.ru:**
```
Поддомен: videofy
Тип: A
IP-адрес: 192.168.1.100
TTL: 3600

Поддомен: videofy.api
Тип: A
IP-адрес: 192.168.1.100
TTL: 3600
```

#### Вариант B: Через CNAME (если есть основной домен)

Если у вас уже есть основной домен, можно использовать CNAME:

```
Тип: CNAME
Имя: videofy
Значение: server.domen.ru
TTL: 3600

Тип: CNAME
Имя: videofy.api
Значение: server.domen.ru
TTL: 3600
```

### ⏱️ Время распространения DNS

После добавления записей нужно подождать:
- **Обычно:** 5-30 минут
- **Максимум:** до 24 часов

**Проверка распространения:**
```powershell
# В PowerShell на Windows
nslookup videofy.mmm.ru
nslookup videofy.api.mmm.ru

# Или через онлайн сервисы:
# https://dnschecker.org/
# https://www.whatsmydns.net/
```

---

## ⚙️ Шаг 2: Настройка Nginx на сервере

### 1. Отредактируйте конфигурацию бэкенда

```bash
# На сервере
sudo nano /etc/nginx/sites-available/videofy-backend
```

**Замените на ваш поддомен:**

```nginx
server {
    listen 80;
    server_name videofy.api.mmm.ru;  # ← ВАШ ПОДДОМЕН БЭКЕНДА

    client_max_body_size 3G;
    # ... остальной конфиг
}
```

### 2. Отредактируйте конфигурацию фронтенда

```bash
sudo nano /etc/nginx/sites-available/videofy-frontend
```

**Замените на ваш поддомен:**

```nginx
server {
    listen 80;
    server_name videofy.mmm.ru www.videofy.mmm.ru;  # ← ВАШ ПОДДОМЕН ФРОНТЕНДА

    # ... остальной конфиг
}
```

### 3. Проверьте и перезагрузите Nginx

```bash
# Проверка конфигурации
sudo nginx -t

# Если всё ОК, перезагрузите
sudo systemctl reload nginx
```

---

## 🔧 Шаг 3: Настройка .env файлов

### Backend (.env)

```bash
# На сервере
cd /var/www/videofy/2dip-back
nano .env
```

**Измените:**
```env
# Было:
CLIENT_URL=https://yourdomain.com

# Должно быть:
CLIENT_URL=https://videofy.mmm.ru
```

### Frontend (.env.local)

```bash
cd /var/www/videofy/2dip-front
nano .env.local
```

**Измените:**
```env
# Было:
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_STATIC_URL=https://api.yourdomain.com
SERVER_URL=https://api.yourdomain.com

# Должно быть:
NEXT_PUBLIC_SITE_URL=https://videofy.mmm.ru
NEXT_PUBLIC_API_URL=https://videofy.api.mmm.ru/api
NEXT_PUBLIC_STATIC_URL=https://videofy.api.mmm.ru
SERVER_URL=https://videofy.api.mmm.ru
```

### Пересоберите фронтенд

```bash
cd /var/www/videofy/2dip-front
npm run build
pm2 restart videofy-frontend
```

---

## 🔐 Шаг 4: Получение SSL сертификатов

После настройки DNS и Nginx, получите SSL сертификаты:

```bash
# Для бэкенда
sudo certbot --nginx -d videofy.api.mmm.ru

# Для фронтенда
sudo certbot --nginx -d videofy.mmm.ru -d www.videofy.mmm.ru
```

Certbot автоматически:
- ✅ Получит SSL сертификат от Let's Encrypt
- ✅ Настроит Nginx для HTTPS
- ✅ Настроит редирект HTTP → HTTPS

---

## 📝 Полная последовательность действий

### 1. У регистратора домена (reg.ru, nic.ru и т.д.)

```
Добавить DNS записи для поддоменов:
- videofy.mmm.ru → IP сервера (A запись, имя: videofy)
- videofy.api.mmm.ru → IP сервера (A запись, имя: videofy.api)
```

### 2. На сервере (через SSH)

```bash
# Подключитесь
ssh username@server-ip

# Отредактируйте Nginx конфиги
sudo nano /etc/nginx/sites-available/videofy-backend
# Замените: server_name videofy.api.mmm.ru;

sudo nano /etc/nginx/sites-available/videofy-frontend
# Замените: server_name videofy.mmm.ru www.videofy.mmm.ru;

# Проверьте и перезагрузите
sudo nginx -t
sudo systemctl reload nginx

# Обновите .env файлы
cd /var/www/videofy/2dip-back
nano .env
# CLIENT_URL=https://videofy.mmm.ru

cd /var/www/videofy/2dip-front
nano .env.local
# NEXT_PUBLIC_SITE_URL=https://videofy.mmm.ru
# NEXT_PUBLIC_API_URL=https://videofy.api.mmm.ru/api
# и т.д.

# Пересоберите фронтенд
cd /var/www/videofy/2dip-front
npm run build
pm2 restart videofy-frontend

# Получите SSL сертификаты
sudo certbot --nginx -d videofy.api.mmm.ru
sudo certbot --nginx -d videofy.mmm.ru -d www.videofy.mmm.ru
```

---

## 🔍 Проверка настройки

### 1. Проверка DNS

```powershell
# В PowerShell на Windows
nslookup videofy.mmm.ru
nslookup videofy.api.mmm.ru

# Должны вернуть IP адрес вашего сервера
```

### 2. Проверка HTTP (до SSL)

```bash
# На сервере
curl http://videofy.mmm.ru
curl http://videofy.api.mmm.ru/api

# Должны вернуть ответ от сервера
```

### 3. Проверка HTTPS (после SSL)

Откройте в браузере:
- https://videofy.mmm.ru - должен открыться фронтенд
- https://videofy.api.mmm.ru/api - должен вернуть JSON или Swagger

---

## 📋 Примеры конфигураций

### Nginx для бэкенда (videofy.api.mmm.ru)

```nginx
server {
    listen 80;
    server_name videofy.api.mmm.ru;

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

### Nginx для фронтенда (videofy.mmm.ru)

```nginx
server {
    listen 80;
    server_name videofy.mmm.ru www.videofy.mmm.ru;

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

---

## 🎯 Альтернативные варианты доменов

### Вариант 1: Поддомены (рекомендуется) ✅ ВАШ СЛУЧАЙ
```
videofy.mmm.ru            → фронтенд
videofy.api.mmm.ru        → бэкенд
```

**DNS записи:**
```
videofy → IP (A запись)        # создаёт videofy.mmm.ru
videofy.api → IP (A запись)    # создаёт videofy.api.mmm.ru
```

**Или альтернативный вариант:**
```
videofy.mmm.ru            → фронтенд
api.videofy.mmm.ru        → бэкенд
```

**DNS записи:**
```
videofy → IP (A запись)        # создаёт videofy.mmm.ru
api.videofy → IP (A запись)    # создаёт api.videofy.mmm.ru
```

### Вариант 2: Отдельные домены
```
videofy.com               → фронтенд
api.videofy.com           → бэкенд
```

### Вариант 3: Пути (не рекомендуется для API)
```
videofy.domen.ru          → фронтенд
videofy.domen.ru/api      → бэкенд (через rewrites в Nginx)
```

---

## 🐛 Troubleshooting

### Домен не открывается

**Проверка 1: DNS записи**
```powershell
nslookup videofy.mmm.ru
nslookup videofy.api.mmm.ru
# Должны вернуть IP вашего сервера
```

**Проверка 2: Nginx конфигурация**
```bash
sudo nginx -t
sudo systemctl status nginx
```

**Проверка 3: Firewall**
```bash
# Проверьте, что порты открыты
sudo ufw status
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

### SSL сертификат не получается

**Ошибка:** "Failed to verify domain ownership"

**Решение:**
1. Убедитесь, что DNS записи распространились (проверьте через nslookup)
2. Убедитесь, что домен указывает на IP сервера
3. Убедитесь, что порт 80 открыт (нужен для проверки Let's Encrypt)

```bash
# Проверьте доступность поддомена
curl -I http://videofy.mmm.ru

# Если не работает, проверьте DNS
nslookup videofy.mmm.ru
```

### CORS ошибки

**Проблема:** Браузер блокирует запросы из-за CORS

**Решение:** Проверьте `CLIENT_URL` в `.env` бэкенда:

```bash
cd /var/www/videofy/2dip-back
cat .env | grep CLIENT_URL
# Должно быть: CLIENT_URL=https://videofy.mmm.ru
```

---

## 📚 Полезные команды

### Проверка DNS
```powershell
# Windows PowerShell
nslookup videofy.mmm.ru
nslookup videofy.api.mmm.ru

# Linux/Mac
dig videofy.mmm.ru
host videofy.mmm.ru
```

### Проверка Nginx
```bash
# Проверка конфигурации
sudo nginx -t

# Перезагрузка
sudo systemctl reload nginx

# Статус
sudo systemctl status nginx

# Логи
sudo tail -f /var/log/nginx/error.log
```

### Проверка SSL
```bash
# Проверка сертификата
openssl s_client -connect videofy.mmm.ru:443 -servername videofy.mmm.ru

# Проверка через curl
curl -I https://videofy.mmm.ru
```

---

## ✅ Чек-лист настройки доменов

- [ ] DNS записи добавлены у регистратора
- [ ] DNS записи распространились (проверено через nslookup)
- [ ] Nginx конфигурации обновлены с правильными доменами
- [ ] Nginx перезагружен без ошибок
- [ ] .env файлы обновлены с правильными URL
- [ ] Фронтенд пересобран после изменения .env
- [ ] SSL сертификаты получены через certbot
- [ ] Домены открываются в браузере по HTTPS
- [ ] API доступен по https://videofy.api.mmm.ru/api
- [ ] Фронтенд доступен по https://videofy.mmm.ru

---

## 🎉 Готово!

После выполнения всех шагов:
- ✅ **Фронтенд:** https://videofy.mmm.ru
- ✅ **API:** https://videofy.api.mmm.ru/api
- ✅ **Swagger:** https://videofy.api.mmm.ru/api/docs (если включен)

---

**Важно:** После изменения доменов обязательно:
1. Обновите `.env` файлы
2. Пересоберите фронтенд (`npm run build`)
3. Перезапустите приложения (`pm2 restart all`)

