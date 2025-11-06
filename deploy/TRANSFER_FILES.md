# 📦 Гайд по переносу файлов uploads на сервер

## 🎯 Проблема

Папка `2dip-back/uploads/` содержит загруженные пользователями файлы (видео, изображения) и **НЕ хранится в Git** (правильно, иначе репозиторий будет огромным).

После деплоя нужно **вручную перенести** эти файлы на сервер.

---

## ✅ Способ 1: SCP (через командную строку) - Рекомендуется

### С Windows (PowerShell или CMD):

```powershell
# Перейти в папку с проектом
cd C:\Users\Ильдар\Desktop\2diplom\2dip-back

# Создать архив (опционально, но быстрее)
tar -czf uploads.tar.gz uploads/

# Загрузить на сервер
scp -r uploads/ user@your-server-ip:/var/www/videofy/2dip-back/

# ИЛИ если создали архив:
scp uploads.tar.gz user@your-server-ip:/tmp/
```

### На сервере (если загрузили архив):

```bash
# Подключиться к серверу
ssh user@your-server-ip

# Перейти в папку проекта
cd /var/www/videofy/2dip-back

# Распаковать архив
tar -xzf /tmp/uploads.tar.gz

# Проверить права доступа
chmod -R 755 uploads/
chown -R $USER:$USER uploads/
```

### Если файлов много (с прогрессом):

```powershell
# Использовать rsync (если установлен) - показывает прогресс
rsync -avz --progress uploads/ user@your-server-ip:/var/www/videofy/2dip-back/uploads/
```

---

## ✅ Способ 2: SFTP (через графический клиент)

### Вариант A: WinSCP (Windows)

1. **Скачайте WinSCP:** https://winscp.net/
2. **Подключитесь к серверу:**
   - Host: `your-server-ip`
   - Username: `user`
   - Password: ваш пароль
   - Protocol: SFTP

3. **Перейдите в папку:**
   - Локально: `C:\Users\Ильдар\Desktop\2diplom\2dip-back\uploads`
   - На сервере: `/var/www/videofy/2dip-back/uploads`

4. **Скопируйте файлы:**
   - Выделите все файлы в папке `uploads`
   - Перетащите на сервер или нажмите F5

### Вариант B: FileZilla (Windows/Mac/Linux)

1. **Скачайте FileZilla:** https://filezilla-project.org/
2. **Подключитесь:**
   - Host: `sftp://your-server-ip`
   - Username: `user`
   - Password: ваш пароль
   - Port: `22`

3. **Скопируйте файлы:**
   - Локально: `C:\Users\Ильдар\Desktop\2diplom\2dip-back\uploads`
   - На сервере: `/var/www/videofy/2dip-back/uploads`

---

## ✅ Способ 3: Через архив и веб-интерфейс

### Шаг 1: Создать архив локально

```powershell
# В PowerShell
cd C:\Users\Ильдар\Desktop\2diplom\2dip-back

# Использовать 7-Zip или WinRAR для создания архива
# Или через tar (если установлен Git Bash):
tar -czf uploads.tar.gz uploads/
```

### Шаг 2: Загрузить через веб-интерфейс

Если у вас есть веб-интерфейс для управления сервером (например, cPanel, Plesk), загрузите архив через него.

### Шаг 3: Распаковать на сервере

```bash
ssh user@your-server-ip
cd /var/www/videofy/2dip-back
tar -xzf /path/to/uploads.tar.gz
chmod -R 755 uploads/
```

---

## ✅ Способ 4: rsync (лучший для больших файлов)

### Установка rsync на Windows:

1. **Через WSL (Windows Subsystem for Linux):**
   ```bash
   wsl
   rsync -avz --progress uploads/ user@your-server-ip:/var/www/videofy/2dip-back/uploads/
   ```

2. **Или через Git Bash:**
   ```bash
   # В Git Bash
   rsync -avz --progress uploads/ user@your-server-ip:/var/www/videofy/2dip-back/uploads/
   ```

### Преимущества rsync:
- ✅ Показывает прогресс
- ✅ Можно возобновить прерванную передачу
- ✅ Синхронизирует только изменённые файлы
- ✅ Эффективно для больших файлов

---

## ✅ Способ 5: Прямое копирование с внешнего диска (для Raspberry Pi)

Если файлы на внешнем диске:

```bash
# На сервере
# Подключите внешний диск
lsblk  # найти диск

# Смонтируйте диск
sudo mount /dev/sda1 /mnt/external

# Скопируйте файлы
cp -r /mnt/external/videofy-uploads/* /var/www/videofy/2dip-back/uploads/

# Установите права
chmod -R 755 /var/www/videofy/2dip-back/uploads/
chown -R $USER:$USER /var/www/videofy/2dip-back/uploads/
```

---

## 📋 Полная инструкция (рекомендуемый способ)

### На вашем компьютере (Windows):

```powershell
# 1. Откройте PowerShell или Git Bash
cd C:\Users\Ильдар\Desktop\2diplom\2dip-back

# 2. Проверьте размер папки uploads
Get-ChildItem -Recurse uploads | Measure-Object -Property Length -Sum

# 3. Создайте архив (если файлов много)
# Через 7-Zip: правый клик → 7-Zip → Add to archive
# Или через tar (если установлен):
tar -czf uploads.tar.gz uploads/

# 4. Загрузите на сервер через SCP
scp uploads.tar.gz user@your-server-ip:/tmp/
```

### На сервере:

```bash
# 1. Подключитесь
ssh user@your-server-ip

# 2. Перейдите в папку проекта
cd /var/www/videofy/2dip-back

# 3. Создайте папку uploads если её нет
mkdir -p uploads/{videos,thumbnails,avatars,banners,default}

# 4. Распакуйте архив
tar -xzf /tmp/uploads.tar.gz

# ИЛИ если загружали без архива:
# scp -r uploads/ user@server:/var/www/videofy/2dip-back/

# 5. Установите правильные права
chmod -R 755 uploads/
chown -R $USER:$USER uploads/

# 6. Проверьте структуру
ls -la uploads/
tree uploads/  # если установлен tree

# 7. Проверьте размер
du -sh uploads/
```

---

## 🔍 Проверка после переноса

```bash
# На сервере
cd /var/www/videofy/2dip-back

# Проверьте структуру
ls -la uploads/
ls -la uploads/videos/ | head -10
ls -la uploads/thumbnails/ | head -10
ls -la uploads/avatars/ | head -10

# Проверьте размер
du -sh uploads/
du -sh uploads/videos/
du -sh uploads/thumbnails/

# Проверьте права
find uploads/ -type f -exec ls -l {} \; | head -5
```

---

## 🚨 Важные моменты

### 1. Права доступа
```bash
# После переноса обязательно установите права:
chmod -R 755 uploads/
chown -R $USER:$USER uploads/
```

### 2. Размер файлов
Если файлов очень много (десятки GB), используйте:
- **rsync** - для инкрементальной синхронизации
- **Архив** - для сжатия и ускорения передачи

### 3. Время передачи
- **Локальная сеть:** ~100-1000 Мбит/с
- **Интернет:** зависит от скорости загрузки
- **Большие файлы:** могут занять часы

### 4. Проверка Nginx конфигурации
Убедитесь, что Nginx правильно настроен для раздачи статики:

```bash
# Проверьте конфиг
sudo nano /etc/nginx/sites-available/videofy-backend

# Должно быть:
location /uploads {
    alias /var/www/videofy/2dip-back/uploads;
    # ...
}
```

---

## 🔄 Автоматическая синхронизация (для будущего)

Если нужно регулярно синхронизировать файлы:

### Создайте скрипт `sync-uploads.sh`:

```bash
#!/bin/bash
# Файл: /var/www/videofy/deploy/sync-uploads.sh

LOCAL_UPLOADS="/path/to/local/uploads"
REMOTE_UPLOADS="/var/www/videofy/2dip-back/uploads"

rsync -avz --delete \
    --exclude='*.tmp' \
    --exclude='*.log' \
    $LOCAL_UPLOADS/ user@your-server-ip:$REMOTE_UPLOADS/
```

### Добавьте в cron (если нужно):

```bash
crontab -e
# Синхронизация каждую ночь в 3:00
0 3 * * * /var/www/videofy/deploy/sync-uploads.sh
```

---

## 📊 Оценка времени передачи

| Размер | Скорость 10 Мбит/с | Скорость 100 Мбит/с |
|--------|-------------------|---------------------|
| 1 GB   | ~13 минут         | ~1.3 минуты         |
| 10 GB  | ~2 часа           | ~13 минут          |
| 50 GB  | ~11 часов         | ~1 час              |
| 100 GB | ~22 часа          | ~2 часа             |

**Совет:** Для больших объёмов используйте внешний диск и копируйте напрямую на сервере.

---

## ✅ Быстрая команда (всё в одной строке)

### С Windows (PowerShell):

```powershell
# Загрузить всю папку uploads
scp -r C:\Users\Ильдар\Desktop\2diplom\2dip-back\uploads user@your-server-ip:/var/www/videofy/2dip-back/
```

### Затем на сервере:

```bash
ssh user@your-server-ip
cd /var/www/videofy/2dip-back
chmod -R 755 uploads/
chown -R $USER:$USER uploads/
```

---

## 🎯 Рекомендация

**Для первого раза:**
1. Используйте **WinSCP** или **FileZilla** (проще для новичков)
2. Или **SCP** через командную строку (быстрее)

**Для регулярной синхронизации:**
- Используйте **rsync** через cron

**Для очень больших файлов:**
- Используйте внешний диск и копируйте напрямую на сервере

---

## 🆘 Troubleshooting

### Ошибка "Permission denied"
```bash
# На сервере
sudo chown -R $USER:$USER /var/www/videofy/2dip-back/uploads
chmod -R 755 /var/www/videofy/2dip-back/uploads
```

### Ошибка "No space left on device"
```bash
# Проверьте свободное место
df -h

# Очистите место если нужно
sudo apt autoremove
sudo apt clean
```

### Медленная передача
- Используйте архив для сжатия
- Используйте rsync с опцией `--compress`
- Проверьте скорость интернета

---

**Готово!** После переноса файлов ваши видео и изображения будут доступны на сервере! 🚀


