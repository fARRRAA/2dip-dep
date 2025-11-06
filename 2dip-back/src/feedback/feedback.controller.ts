import { Body, Controller, Post, UsePipes, ValidationPipe } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger'
import { FeedbackService } from './feedback.service'
import { CreateFeedbackDto } from './dto/create-feedback.dto'

@ApiTags('Отзывы')
@Controller('feedback')
export class FeedbackController {
	constructor(private readonly feedbackService: FeedbackService) {}

	@ApiOperation({ summary: 'Отправить отзыв' })
	@ApiResponse({ status: 200, description: 'Отзыв успешно отправлен' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiResponse({ status: 500, description: 'Ошибка сервера' })
	@ApiBody({ type: CreateFeedbackDto })
	@Post()
	@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
	async sendFeedback(@Body() dto: CreateFeedbackDto) {
		return this.feedbackService.sendFeedback(dto)
	}
}



