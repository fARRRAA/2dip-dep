import { isDev } from '@/utils/is-dev.util'
import { MailerOptions } from '@nestjs-modules/mailer'
import { ConfigService } from '@nestjs/config'

export const getMailerConfig = async (
	configService: ConfigService
): Promise<MailerOptions> => ({
	transport: {
		host: 'smtp.gmail.com', // Gmail SMTP сервер
		port: 587, // Порт для TLS
		secure: false, // Используем TLS, не SSL
		auth: {
			user: configService.get('GMAIL_EMAIL'), // Ваш Gmail адрес
			pass: configService.get('GMAIL_APP_PASSWORD') // Пароль приложения Gmail
		},
		tls: {
			rejectUnauthorized: false // Для разработки
		}
	},
	defaults: {
		from: `"${configService.get('APP_NAME', 'Mediafy')}" <${configService.get('GMAIL_EMAIL')}>`
	}
})
