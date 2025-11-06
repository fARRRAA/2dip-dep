import { RequestMethod, ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import { NestExpressApplication } from '@nestjs/platform-express'
import * as cookieParser from 'cookie-parser'
import * as express from 'express'
import helmet from 'helmet'
import { AppModule } from './app.module'
import { PrismaService } from './prisma.service'
import { IS_DEV_ENV } from './utils/is-dev.util'
// 👉 Импортируем Swagger-модули
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger'

async function bootstrap() {
	const app = await NestFactory.create<NestExpressApplication>(AppModule)

	// Увеличиваем лимит размера тела запроса для загрузки больших файлов
	app.use(express.json({ limit: '3gb' }))
	app.use(express.urlencoded({ limit: '3gb', extended: true }))

	const prismaService = app.get(PrismaService)
	await prismaService.enableShutdownHooks(app)

	app.setGlobalPrefix('api', {
		exclude: [
			{ path: 'verify-email', method: RequestMethod.GET },
			{ path: 'uploads', method: RequestMethod.GET },
			{ path: 'uploads/(.*)', method: RequestMethod.GET }
		]
	})

	app.useGlobalPipes(new ValidationPipe({ transform: true }))

	// Обновленные настройки helmet для разрешения статических файлов
	app.use(helmet({
		contentSecurityPolicy: IS_DEV_ENV ? false : undefined,
		crossOriginResourcePolicy: { policy: "cross-origin" } // Добавлено
	}))

	app.use(cookieParser())

	// Обновленные настройки CORS
	const allowedOrigins = [
		'http://localhost:3000',
		'http://localhost:4200',
		process.env.CLIENT_URL
	].filter(Boolean)

	app.enableCors({
		origin: (origin, callback) => {
			if (!origin) {
				// Разрешить запросы без origin (например, Postman, curl)
				return callback(null, true);
			}

			// Проверка на разрешенные домены
			const isAllowed = allowedOrigins.some(allowed => 
				origin === allowed || 
				origin.startsWith(allowed) ||
				origin.includes('.fly.dev')
			)

			if (isAllowed) {
				return callback(null, true);
			}

			// Запрет для остальных
			return callback(new Error('Not allowed by CORS'), false);
		},
		credentials: true,
		allowedHeaders: ['Content-Type', 'Authorization', 'Range', 'Accept', 'Accept-Encoding', 'recaptcha'],
		exposedHeaders: ['Content-Length', 'Content-Range', 'Accept-Ranges', 'Content-Type'],
		methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS']
	})

	app.disable('x-powered-by')

	// Добавляем middleware для обработки статических файлов с правильными заголовками
	app.use('/uploads', (req, res, next) => {
		res.header('Access-Control-Allow-Origin', req.headers.origin || '*')
		res.header('Access-Control-Allow-Credentials', 'true')
		res.header('Cross-Origin-Resource-Policy', 'cross-origin')
		next()
	})

	if (IS_DEV_ENV) {
		const config = new DocumentBuilder()
			.setTitle(' API')
			.setDescription('Документация REST API проекта VideoFy')
			.setVersion('1.0')
			.addBearerAuth() // добавляет кнопку "Authorize" для JWT
			.build()

		const document = SwaggerModule.createDocument(app, config)
		SwaggerModule.setup('api/docs', app, document, {
			swaggerOptions: {
				persistAuthorization: true, // сохраняет JWT после обновления страницы
			},
			customSiteTitle: 'VideoFy API Docs',
		})
	}


	await app.listen(process.env.PORT || 4200)
}
bootstrap()