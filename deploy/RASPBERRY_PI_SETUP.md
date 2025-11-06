# 🥧 Деплой VideoFy на Raspberry Pi

> **Внимание:** Raspberry Pi имеет ограниченные ресурсы. Для полноценной работы с видео рекомендуется минимум Raspberry Pi 4 с 4GB RAM.

## 📋 Системные требования

### Минимальные
- **Модель:** Raspberry Pi 4 Model B (4GB RAM)
- **SD карта:** 64GB+ (Class 10 или выше)
- **ОС:** Raspberry Pi OS (64-bit) или Ubuntu Server 22.04

### Рекомендуемые
- **Модель:** Raspberry Pi 4/5 Model B (8GB RAM)
- **Хранилище:** 128GB+ SD карта или внешний SSD через USB 3.0
- **ОС:** Ubuntu Server 22.04 (64-bit)
- **Охлаждение:** Активное охлаждение (кулер) для стабильной работы

---

## 🚀 Установка ОС

### Вариант 1: Raspberry Pi OS (рекомендуется для новичков)

1. Скачайте [Raspberry Pi Imager](https://www.raspberrypi.com/software/)
2. Выберите **Raspberry Pi OS (64-bit)**
3. Настройте SSH, WiFi, имя пользователя
4. Запишите на SD карту

### Вариант 2: Ubuntu Server (рекомендуется для опытных)

1. Скачайте [Ubuntu Server 22.04 LTS (64-bit)](https://ubuntu.com/download/raspberry-pi)
2. Запишите на SD карту через Raspberry Pi Imager
3. Настройте через `cloud-init` или после первого запуска

---

## ⚙️ Начальная настройка

### 1. Подключитесь по SSH
```bash
ssh pi@raspberry-pi.local
# или
ssh pi@<IP-адрес-Pi>
```

### 2. Обновите систему
```bash
sudo apt update && sudo apt upgrade -y
sudo reboot
```

### 3. Увеличьте SWAP (важно!)
```bash
# Проверьте текущий SWAP
free -h

# Увеличьте до 2GB
sudo dphys-swapfile swapoff
sudo nano /etc/dphys-swapfile
# Измените CONF_SWAPSIZE=100 на CONF_SWAPSIZE=2048

sudo dphys-swapfile setup
sudo dphys-swapfile swapon
free -h
```

### 4. Настройте внешний диск (опционально, но рекомендуется)
```bash
# Подключите внешний SSD/HDD через USB

# Найдите диск
lsblk

# Отформатируйте (ОСТОРОЖНО! Удалит все данные)
sudo mkfs.ext4 /dev/sda1

# Создайте точку монтирования
sudo mkdir -p /mnt/storage

# Смонтируйте
sudo mount /dev/sda1 /mnt/storage

# Добавьте в fstab для автомонтирования
echo '/dev/sda1 /mnt/storage ext4 defaults 0 2' | sudo tee -a /etc/fstab

# Создайте папку для uploads
sudo mkdir -p /mnt/storage/videofy-uploads
sudo chown -R $USER:$USER /mnt/storage/videofy-uploads
```

---

## 📦 Установка зависимостей

### 1. Node.js (v20.x)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version  # должно быть v20.x
```

### 2. PM2
```bash
sudo npm install -g pm2
```

### 3. Nginx
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
```

### 4. FFmpeg (с аппаратным ускорением для Pi)
```bash
sudo apt install ffmpeg -y

# Для Raspberry Pi 4/5 с V4L2 поддержкой
sudo apt install v4l-utils -y
```

### 5. Git
```bash
sudo apt install git -y
```

---

## 🔧 Оптимизация для Raspberry Pi

### 1. Создайте оптимизированный ecosystem.config.js
```bash
nano /var/www/videofy/deploy/ecosystem-rpi.config.js
```

```javascript
module.exports = {
  apps: [
    {
      name: 'videofy-backend',
      cwd: '/var/www/videofy/2dip-back',
      script: 'dist/src/main.js',
      instances: 1,  // НЕ используйте cluster mode на Pi
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',  // Меньше памяти
      node_args: '--max-old-space-size=1024',  // Ограничение памяти Node.js
      env: {
        NODE_ENV: 'production',
        PORT: 4200
      },
      error_file: '/var/log/pm2/videofy-backend-error.log',
      out_file: '/var/log/pm2/videofy-backend-out.log',
      time: true
    },
    {
      name: 'videofy-frontend',
      cwd: '/var/www/videofy/2dip-front',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '800M',
      node_args: '--max-old-space-size=800',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      error_file: '/var/log/pm2/videofy-frontend-error.log',
      out_file: '/var/log/pm2/videofy-frontend-out.log',
      time: true
    }
  ]
}
```

### 2. Оптимизация FFmpeg для Pi
Отредактируйте `2dip-back/src/media/media.service.ts`:

```typescript
// Используйте меньше качественных версий видео для экономии ресурсов
private async processVideo(inputPath: string, fileName: string, folder: string): Promise<void> {
    // Генерируйте только 720p и 480p вместо всех разрешений
    const resolutions = [
        { width: 1280, height: 720, quality: '720p' },
        { width: 854, height: 480, quality: '480p' }
    ]
    // ...
}
```

### 3. Настройка Nginx для Pi
```bash
sudo nano /etc/nginx/nginx.conf
```

Измените:
```nginx
worker_processes 2;  # Уменьшите количество воркеров
worker_connections 512;  # Уменьшите количество соединений

# Добавьте в http блок:
http {
    # ...
    client_body_buffer_size 128k;
    client_max_body_size 3G;
    client_body_temp_path /mnt/storage/nginx_temp;  # Если используете внешний диск
    
    # Кэширование
    proxy_cache_path /mnt/storage/nginx_cache levels=1:2 keys_zone=my_cache:10m max_size=1g inactive=60m use_temp_path=off;
}
```

---

## 📁 Структура файлов с внешним диском

Если используете внешний диск, создайте симлинки:

```bash
# Переместите uploads на внешний диск
cd /var/www/videofy/2dip-back
mv uploads /mnt/storage/videofy-uploads
ln -s /mnt/storage/videofy-uploads uploads

# Проверьте
ls -la uploads
```

---

## 🚀 Деплой на Raspberry Pi

Следуйте основному гайду в [DEPLOYMENT_GUIDE.md](../DEPLOYMENT_GUIDE.md), но с изменениями:

### 1. Сборка фронтенда
```bash
cd /var/www/videofy/2dip-front

# Сборка может занять 10-15 минут на Pi
npm run build

# Если не хватает памяти:
NODE_OPTIONS="--max-old-space-size=1024" npm run build
```

### 2. Сборка бэкенда
```bash
cd /var/www/videofy/2dip-back
npm run build
```

### 3. Запуск с оптимизированным конфигом
```bash
pm2 start /var/www/videofy/deploy/ecosystem-rpi.config.js
pm2 save
pm2 startup
```

---

## 🔥 Мониторинг температуры

Raspberry Pi может перегреваться при обработке видео:

### 1. Проверка температуры
```bash
# Установите утилиту
sudo apt install lm-sensors -y

# Проверьте температуру
vcgencmd measure_temp

# Мониторинг в реальном времени
watch -n 1 vcgencmd measure_temp
```

### 2. Автоматическое троттлинг при перегреве
```bash
# Создайте скрипт мониторинга
sudo nano /usr/local/bin/monitor-temp.sh
```

```bash
#!/bin/bash
TEMP=$(vcgencmd measure_temp | grep -o '[0-9]*\.[0-9]*')
TEMP_INT=${TEMP%.*}

if [ $TEMP_INT -gt 75 ]; then
    echo "$(date): Temperature high: ${TEMP}°C - Restarting services"
    pm2 restart all
fi
```

```bash
sudo chmod +x /usr/local/bin/monitor-temp.sh

# Добавьте в cron (каждые 5 минут)
crontab -e
# Добавьте:
*/5 * * * * /usr/local/bin/monitor-temp.sh >> /var/log/temp-monitor.log 2>&1
```

---

## ⚡ Оптимизация производительности

### 1. Ограничьте параллельную обработку видео
В `2dip-back/src/media/media.service.ts`:

```typescript
// Обрабатывайте видео по одному, а не параллельно
private processingQueue = []
private isProcessing = false

async processVideo(...) {
    if (this.isProcessing) {
        this.processingQueue.push({ inputPath, fileName, folder })
        return
    }
    this.isProcessing = true
    // ... обработка
    this.isProcessing = false
    
    // Обработайте следующее из очереди
    if (this.processingQueue.length > 0) {
        const next = this.processingQueue.shift()
        this.processVideo(next.inputPath, next.fileName, next.folder)
    }
}
```

### 2. Используйте низкий приоритет для FFmpeg
```typescript
// В processVideo добавьте nice приоритет
ffmpeg(inputPath)
    .nice(10)  // Низкий приоритет CPU
    // ...
```

### 3. Отключите автоматическую генерацию нескольких качеств (опционально)
```typescript
// Генерируйте только оригинальное качество
// Отключите обработку в разных разрешениях
```

---

## 🐛 Troubleshooting для Raspberry Pi

### Недостаточно памяти при сборке
```bash
# Увеличьте SWAP временно
sudo dphys-swapfile swapoff
sudo nano /etc/dphys-swapfile
# CONF_SWAPSIZE=4096
sudo dphys-swapfile setup
sudo dphys-swapfile swapon

# После сборки можно уменьшить обратно
```

### FFmpeg падает при обработке видео
```bash
# Уменьшите количество одновременно обрабатываемых видео
# Используйте более низкое качество кодирования
# Проверьте температуру: vcgencmd measure_temp
```

### Система зависает
```bash
# Добавьте watchdog
sudo apt install watchdog -y
sudo systemctl enable watchdog
sudo systemctl start watchdog
```

### SD карта заполнена
```bash
# Проверьте использование
df -h

# Очистите логи
sudo journalctl --vacuum-time=7d
pm2 flush

# Переместите uploads на внешний диск (см. выше)
```

---

## 📊 Ожидаемая производительность

### Raspberry Pi 4 (4GB)
- **Загрузка страниц:** 1-2 секунды
- **Обработка 1080p видео 10 минут:** 15-30 минут
- **Одновременных пользователей:** 5-10
- **Стриминг видео:** 2-3 потока одновременно

### Raspberry Pi 4/5 (8GB)
- **Загрузка страниц:** <1 секунды
- **Обработка 1080p видео 10 минут:** 10-20 минут
- **Одновременных пользователей:** 10-20
- **Стриминг видео:** 5-7 потоков одновременно

---

## 💡 Рекомендации

1. **Используйте внешний SSD вместо SD карты** для uploads
2. **Активное охлаждение обязательно** при обработке видео
3. **Ограничьте размер загружаемых видео** (например, до 500MB)
4. **Используйте CDN** (например, Cloudflare) для статики
5. **Регулярно мониторьте температуру** и нагрузку
6. **Делайте бэкапы на другой сервер** (не на саму Pi)

---

## 🔗 Дополнительные ресурсы

- [Официальная документация Raspberry Pi](https://www.raspberrypi.com/documentation/)
- [FFmpeg оптимизация для ARM](https://trac.ffmpeg.org/wiki/HWAccelIntro)
- [Основной гайд по деплою](../DEPLOYMENT_GUIDE.md)

---

**Важно:** Raspberry Pi - отличный вариант для тестирования и небольших проектов, но для продакшена с высокой нагрузкой рекомендуется использовать полноценный сервер или VPS.


