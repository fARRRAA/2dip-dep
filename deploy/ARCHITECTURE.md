# 🏗️ Архитектура VideoFy

## 📊 Общая схема

```
┌─────────────────────────────────────────────────────────────────┐
│                        Пользователь                              │
└─────────────────┬───────────────────────────────────────────────┘
                  │
                  │ HTTPS
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Nginx (Reverse Proxy)                        │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ SSL Termination (Let's Encrypt)                            │ │
│  │ Load Balancing                                             │ │
│  │ Static Files Serving                                       │ │
│  │ Caching                                                    │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────┬─────────────────────────────────────────┬─────────────────┘
      │                                         │
      │ Port 3000                              │ Port 4200
      ▼                                         ▼
┌──────────────────┐                    ┌──────────────────┐
│   Next.js        │                    │   NestJS         │
│   Frontend       │◄───────API─────────┤   Backend        │
│                  │                    │                  │
│  ┌────────────┐  │                    │  ┌────────────┐  │
│  │ Pages      │  │                    │  │ Controllers│  │
│  │ Components │  │                    │  │ Services   │  │
│  │ Services   │  │                    │  │ Guards     │  │
│  │ Hooks      │  │                    │  │ Pipes      │  │
│  └────────────┘  │                    │  └────────────┘  │
│                  │                    │                  │
│  SSR & SSG       │                    │  REST API        │
│  Image Opt.      │                    │  Swagger Docs    │
└──────────────────┘                    └────────┬─────────┘
                                                 │
                                                 │
                    ┌────────────────────────────┼─────────────┐
                    │                            │             │
                    ▼                            ▼             ▼
            ┌───────────────┐          ┌──────────────┐  ┌─────────┐
            │  PostgreSQL   │          │   FFmpeg     │  │  Gmail  │
            │   Database    │          │  Processor   │  │  SMTP   │
            │               │          │              │  │         │
            │  ┌─────────┐  │          │  Video       │  │  Email  │
            │  │ Users   │  │          │  Conversion  │  │  Sender │
            │  │ Videos  │  │          │  Thumbnails  │  │         │
            │  │ Channels│  │          │              │  │         │
            │  │ Comments│  │          │              │  │         │
            │  └─────────┘  │          │              │  │         │
            └───────────────┘          └──────────────┘  └─────────┘
```

---

## 🔄 Поток данных

### 1. Регистрация пользователя

```
User Browser
     │
     ├─► POST /api/auth/register
     │   └─► NestJS Backend
     │       ├─► Validate Data (class-validator)
     │       ├─► Hash Password (argon2)
     │       ├─► Save to Database (Prisma)
     │       ├─► Generate JWT Tokens
     │       ├─► Send Confirmation Email (Nodemailer)
     │       └─► Return Tokens
     │
     └─► Redirect to /verify-email
```

### 2. Загрузка видео

```
User Browser
     │
     ├─► POST /api/upload-file?folder=videos
     │   └─► NestJS Backend
     │       ├─► Validate Auth (JWT Guard)
     │       ├─► Validate File Size/Type
     │       ├─► Save Original File
     │       ├─► Add to Processing Queue
     │       └─► Return File URL
     │
     ├─► POST /api/video
     │   └─► Create Video Record in DB
     │
     └─► Background Processing
         └─► FFmpeg
             ├─► Generate Thumbnail
             ├─► Convert to 1080p
             ├─► Convert to 720p
             ├─► Convert to 480p
             └─► Update Progress
```

### 3. Просмотр видео

```
User Browser
     │
     ├─► GET /v/[publicId]
     │   └─► Next.js SSR
     │       ├─► Fetch Video Data from API
     │       ├─► Generate HTML with metadata
     │       └─► Return Page
     │
     ├─► GET /uploads/videos/video.mp4
     │   └─► Nginx
     │       ├─► Serve from disk
     │       └─► Support Range Requests
     │
     └─► POST /api/video/update-views/[id]
         └─► Increment view count
```

---

## 🗄️ Структура базы данных

```
┌──────────────┐
│    User      │
├──────────────┤
│ id           │───┐
│ email        │   │
│ name         │   │
│ password     │   │
│ avatarUrl    │   │
│ role         │   │
│ createdAt    │   │
└──────────────┘   │
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
┌──────────────┐      ┌──────────────┐
│   Channel    │      │  Subscription│
├──────────────┤      ├──────────────┤
│ id           │◄─────┤ channelId    │
│ userId       │      │ userId       │
│ slug         │      └──────────────┘
│ description  │
│ avatarUrl    │
│ bannerUrl    │
│ isVerified   │
└──────┬───────┘
       │
       ├────────────┐
       │            │
       ▼            ▼
┌──────────────┐  ┌──────────────┐
│    Video     │  │   Playlist   │
├──────────────┤  ├──────────────┤
│ id           │  │ id           │
│ channelId    │  │ channelId    │
│ publicId     │  │ name         │
│ name         │  │ description  │
│ description  │  └──────────────┘
│ videoUrl     │
│ thumbnailUrl │
│ views        │
│ duration     │
│ createdAt    │
└──────┬───────┘
       │
       ├────────────┬──────────────┐
       │            │              │
       ▼            ▼              ▼
┌──────────────┐ ┌────────────┐ ┌───────────┐
│   Comment    │ │  VideoLike │ │  WatchHist│
├──────────────┤ ├────────────┤ ├───────────┤
│ id           │ │ videoId    │ │ videoId   │
│ videoId      │ │ userId     │ │ userId    │
│ userId       │ │ isLiked    │ │ viewedAt  │
│ text         │ └────────────┘ └───────────┘
│ createdAt    │
└──────────────┘
```

---

## 🔐 Система аутентификации

```
┌─────────────────────────────────────────────────────────┐
│                  Authentication Flow                     │
└─────────────────────────────────────────────────────────┘

1. Login
   User Credentials
        │
        ▼
   NestJS Backend
        │
        ├─► Validate Credentials
        │   └─► argon2.verify(password, hash)
        │
        ├─► Generate Access Token (JWT)
        │   └─► expires: 15 minutes
        │
        ├─► Generate Refresh Token (JWT)
        │   └─► expires: 7 days
        │
        └─► Return Both Tokens
            ├─► Access Token → Authorization Header
            └─► Refresh Token → HTTP-only Cookie

2. Authenticated Request
   User Request + Access Token
        │
        ▼
   JWT Guard
        │
        ├─► Validate Token
        │   ├─► Check signature
        │   ├─► Check expiration
        │   └─► Extract user data
        │
        ├─► If Valid: Allow Request
        └─► If Invalid: Return 401

3. Token Refresh
   Refresh Token (from cookie)
        │
        ▼
   NestJS Backend
        │
        ├─► Validate Refresh Token
        │
        ├─► Generate New Access Token
        │
        └─► Return New Token

4. Logout
   User Logout Request
        │
        ▼
   NestJS Backend
        │
        ├─► Clear Refresh Token Cookie
        └─► Return Success
```

---

## 📁 Файловая система

```
/var/www/videofy/
│
├── 2dip-back/
│   ├── dist/                      # Compiled backend
│   ├── src/                       # Source code
│   │   ├── auth/                  # Authentication module
│   │   ├── user/                  # User management
│   │   ├── video/                 # Video CRUD
│   │   ├── channel/               # Channel management
│   │   ├── media/                 # File upload & processing
│   │   │   ├── media.service.ts   # FFmpeg processing
│   │   │   ├── media.controller.ts
│   │   │   └── pipes/             # Validation pipes
│   │   ├── comment/               # Comments
│   │   ├── playlist/              # Playlists
│   │   └── ...
│   │
│   ├── uploads/                   # User uploaded files
│   │   ├── videos/                # Original + processed videos
│   │   │   ├── original.mp4
│   │   │   ├── video_1080p.mp4
│   │   │   ├── video_720p.mp4
│   │   │   └── video_480p.mp4
│   │   ├── thumbnails/            # Auto-generated thumbnails
│   │   ├── avatars/               # User avatars
│   │   ├── banners/               # Channel banners
│   │   └── default/               # Default images
│   │
│   └── prisma/
│       ├── schema/                # Database schema
│       └── migrations/            # Database migrations
│
└── 2dip-front/
    ├── .next/                     # Compiled frontend
    ├── src/
    │   ├── app/                   # Next.js App Router
    │   │   ├── (auth)/            # Auth pages
    │   │   ├── (public)/          # Public pages
    │   │   ├── studio/            # Creator studio
    │   │   └── admin/             # Admin panel
    │   │
    │   ├── components/            # React components
    │   │   ├── layout/            # Layout components
    │   │   ├── ui/                # UI components
    │   │   └── video/             # Video components
    │   │
    │   ├── services/              # API services
    │   ├── hooks/                 # Custom hooks
    │   ├── types/                 # TypeScript types
    │   └── utils/                 # Utilities
    │
    └── public/                    # Static files
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Production Server                     │
│  ┌────────────────────────────────────────────────────┐ │
│  │                    Nginx                            │ │
│  │  ┌──────────────────┐  ┌──────────────────┐        │ │
│  │  │  Port 80 → 443   │  │  Static Serving  │        │ │
│  │  │  SSL/TLS         │  │  /uploads/*      │        │ │
│  │  └──────────────────┘  └──────────────────┘        │ │
│  └─────┬──────────────────────┬────────────────────────┘ │
│        │                      │                          │
│  ┌─────▼──────────────┐ ┌────▼─────────────────┐        │
│  │   PM2 (Frontend)   │ │  PM2 (Backend)       │        │
│  │  ┌──────────────┐  │ │  ┌──────────────┐    │        │
│  │  │ Next.js      │  │ │  │ NestJS       │    │        │
│  │  │ Port: 3000   │  │ │  │ Port: 4200   │    │        │
│  │  │ Instances: 1 │  │ │  │ Instances: 1 │    │        │
│  │  └──────────────┘  │ │  └──────┬───────┘    │        │
│  └────────────────────┘ │         │            │        │
│                         │         │            │        │
│                         │  ┌──────▼───────┐    │        │
│                         │  │   FFmpeg     │    │        │
│                         │  │   Worker     │    │        │
│                         │  └──────────────┘    │        │
│                         └────────┬──────────────┘        │
└──────────────────────────────────┼─────────────────────┘
                                   │
                        ┌──────────▼──────────┐
                        │   PostgreSQL DB     │
                        │   (External/Local)  │
                        └─────────────────────┘
```

---

## 🔄 Процесс обработки видео

```
User Uploads Video
       │
       ▼
┌─────────────────┐
│ Save Original   │
│ to /uploads     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Add to Queue    │
│ (in-memory)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ FFmpeg Process  │
│                 │
│ 1. Get video    │
│    resolution   │
│                 │
│ 2. Generate     │
│    thumbnail    │
│    (320x180)    │
│                 │
│ 3. Convert to   │
│    1080p        │
│    (if higher)  │
│                 │
│ 4. Convert to   │
│    720p         │
│                 │
│ 5. Convert to   │
│    480p         │
│                 │
│ 6. Update       │
│    progress     │
│    (0-100%)     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Save processed  │
│ versions to     │
│ /uploads/videos │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Update DB with  │
│ maxResolution   │
└─────────────────┘
```

---

## 🌐 Network Flow

```
Internet
   │
   ├─► https://yourdomain.com
   │   └─► Nginx :443
   │       └─► Next.js :3000
   │           └─► SSR Pages
   │
   ├─► https://api.yourdomain.com/api
   │   └─► Nginx :443
   │       └─► NestJS :4200
   │           └─► REST API
   │
   └─► https://api.yourdomain.com/uploads
       └─► Nginx :443
           └─► Static Files (bypass NestJS)
```

---

## 🔒 Security Layers

```
┌─────────────────────────────────────────────────────┐
│                  Security Stack                      │
└─────────────────────────────────────────────────────┘

Layer 1: Network
  └─► Firewall (UFW)
      └─► Allow: 22, 80, 443
      └─► Deny: All others

Layer 2: SSL/TLS
  └─► Let's Encrypt Certificates
      └─► Auto-renewal

Layer 3: Nginx
  └─► Rate Limiting
  └─► Request Size Limits
  └─► Header Security

Layer 4: Application (NestJS)
  └─► JWT Authentication
  └─► Role-based Access Control
  └─► Input Validation (class-validator)
  └─► Helmet.js (HTTP headers)
  └─► CORS Configuration

Layer 5: Database
  └─► Prisma ORM (SQL Injection Protection)
  └─► Parameterized Queries
  └─► Connection Pooling

Layer 6: File System
  └─► Permission Checks (755)
  └─► File Type Validation
  └─► Size Limits (3GB)
  └─► Virus Scanning (optional)
```

---

## 📊 Monitoring & Logging

```
┌─────────────────────────────────────────────────────┐
│              Monitoring Architecture                 │
└─────────────────────────────────────────────────────┘

PM2 Process Manager
  ├─► Process Status
  ├─► Auto-restart on crash
  ├─► Memory monitoring
  ├─► CPU usage
  └─► Logs
      ├─► /var/log/pm2/videofy-backend-*.log
      └─► /var/log/pm2/videofy-frontend-*.log

Nginx Logs
  ├─► /var/log/nginx/access.log
  └─► /var/log/nginx/error.log

System Logs
  └─► journalctl -u nginx

Database Monitoring
  └─► Prisma Query Logs (dev only)
```

---

## 🎯 Performance Optimizations

### Frontend (Next.js)
- ✅ Server-Side Rendering (SSR)
- ✅ Static Site Generation (SSG)
- ✅ Image Optimization
- ✅ Code Splitting
- ✅ Lazy Loading
- ✅ React Query Caching

### Backend (NestJS)
- ✅ Connection Pooling
- ✅ Database Indexes
- ✅ Caching (in-memory)
- ✅ Async Processing
- ✅ Compression

### Nginx
- ✅ Gzip Compression
- ✅ Static File Caching
- ✅ Proxy Caching
- ✅ HTTP/2 Support

---

## 📈 Scalability Considerations

### Horizontal Scaling
```
Load Balancer
     │
     ├─► App Server 1 (Frontend + Backend)
     ├─► App Server 2 (Frontend + Backend)
     └─► App Server 3 (Frontend + Backend)
             │
             └─► Shared Database
             └─► Shared File Storage (NFS/S3)
```

### Vertical Scaling
- Увеличение RAM
- Больше CPU cores
- Faster storage (SSD)

### Microservices (Future)
- Отдельный сервис обработки видео
- Очередь задач (Redis/RabbitMQ)
- Separate authentication service
- CDN для статики

---

Эта архитектура обеспечивает:
- 🚀 **Высокую производительность**
- 🔐 **Безопасность**
- 📈 **Масштабируемость**
- 🛠️ **Удобство в поддержке**


