import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { EmailService } from '@/email/email.service'
import { CreateFeedbackDto } from './dto/create-feedback.dto'

@Injectable()
export class FeedbackService {
	constructor(
		private readonly emailService: EmailService,
		private readonly configService: ConfigService
	) {}

	async sendFeedback(dto: CreateFeedbackDto) {
		const recipientEmail = this.configService.get('GMAIL_EMAIL')
		
		if (!recipientEmail) {
			throw new Error('GMAIL_EMAIL не настроен в переменных окружения')
		}

		const subject = `Отзыв от ${dto.name} (${dto.email})`
		
		const html = `
			<!DOCTYPE html>
			<html>
			<head>
				<meta charset="UTF-8">
				<style>
					body {
						font-family: Arial, sans-serif;
						line-height: 1.6;
						color: #333;
						max-width: 600px;
						margin: 0 auto;
						padding: 20px;
					}
					.header {
						background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
						color: white;
						padding: 20px;
						border-radius: 8px 8px 0 0;
						margin-bottom: 0;
					}
					.content {
						background: #f9f9f9;
						padding: 20px;
						border: 1px solid #ddd;
						border-top: none;
						border-radius: 0 0 8px 8px;
					}
					.info {
						background: #fff;
						padding: 15px;
						border-left: 4px solid #667eea;
						margin: 15px 0;
					}
					.message {
						background: #fff;
						padding: 15px;
						border-radius: 4px;
						margin-top: 15px;
						white-space: pre-wrap;
					}
				</style>
			</head>
			<body>
				<div class="header">
					<h2>Новый отзыв от пользователя</h2>
				</div>
				<div class="content">
					<div class="info">
						<strong>Имя:</strong> ${dto.name}<br>
						<strong>Email:</strong> ${dto.email}
					</div>
					<div class="message">
						<strong>Текст отзыва:</strong><br>
						${dto.message}
					</div>
				</div>
			</body>
			</html>
		`

		await this.emailService.sendEmail(recipientEmail, subject, html)

		return {
			success: true,
			message: 'Отзыв успешно отправлен'
		}
	}
}



