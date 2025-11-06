import { Auth } from '@/auth/decorators/auth.decorator'
import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Post,
	Put,
	Request
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger'
import { CommentService } from './comment.service'
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto'

@ApiTags('Комментарии')
@ApiBearerAuth()
@Controller('comments')
export class CommentController {
	constructor(private readonly commentService: CommentService) {}

	@ApiOperation({ summary: 'Создать комментарий' })
	@ApiResponse({ status: 201, description: 'Комментарий создан' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: CreateCommentDto })
	@Auth()
	@Post()
	async createComment(@Body() dto: CreateCommentDto, @Request() req) {
		const userId = req.user.id
		return await this.commentService.createComment(userId, dto)
	}

	@ApiOperation({ summary: 'Обновить комментарий' })
	@ApiResponse({ status: 200, description: 'Комментарий обновлен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Нет прав на редактирование' })
	@ApiResponse({ status: 404, description: 'Комментарий не найден' })
	@ApiParam({ name: 'id', description: 'ID комментария' })
	@ApiBody({ type: UpdateCommentDto })
	@Auth()
	@Put(':id')
	async updateComment(
		@Param('id') commentId: string,
		@Body() dto: UpdateCommentDto,
		@Request() req
	) {
		const userId = req.user.id
		return await this.commentService.updateComment(commentId, userId, dto)
	}

	@ApiOperation({ summary: 'Удалить комментарий' })
	@ApiResponse({ status: 200, description: 'Комментарий удален' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Нет прав на удаление' })
	@ApiResponse({ status: 404, description: 'Комментарий не найден' })
	@ApiParam({ name: 'id', description: 'ID комментария' })
	@Auth()
	@Delete(':id')
	async deleteComment(@Param('id') commentId: string, @Request() req) {
		const userId = req.user.id
		return await this.commentService.deleteComment(commentId, userId)
	}

	@ApiOperation({ summary: 'Получить комментарии к видео' })
	@ApiResponse({ status: 200, description: 'Список комментариев получен' })
	@ApiParam({ name: 'publicId', description: 'Публичный ID видео' })
	@Get('by-video/:publicId')
	async getCommentsByPublicId(@Param('publicId') publicId: string) {
		return await this.commentService.getCommentsByPublicId(publicId)
	}
}
