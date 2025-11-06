import { Controller, Get, HttpCode, Param, Put, Query, Req } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger'

import { PaginationQueryDto } from '@/dto/pagination.dto'
import { VideoService } from './video.service'
import { Auth } from '@/auth/decorators/auth.decorator'
import { OptionalAuth } from '@/auth/decorators/optional-auth.decorator'
import { CurrentUser } from '@/user/decorators/user.decorator'

@ApiTags('Видео')
@Controller('videos')
export class VideoController {
	constructor(private readonly videoService: VideoService) {}

	@ApiOperation({ summary: 'Получить видео по публичному ID' })
	@ApiResponse({ status: 200, description: 'Видео найдено' })
	@ApiResponse({ status: 404, description: 'Видео не найдено' })
	@ApiParam({ name: 'publicId', description: 'Публичный ID видео' })
	@Get('by-publicId/:publicId')
	@OptionalAuth()
	async getVideoByPublicId(
		@Param('publicId') publicId: string,
		@CurrentUser() user?: any
	) {
		return this.videoService.getVideoByPublicId(publicId, user?.id)
	}

	@ApiOperation({ summary: 'Получить видео канала' })
	@ApiResponse({ status: 200, description: 'Список видео канала получен' })
	@ApiParam({ name: 'channelId', description: 'ID канала' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@Get('by-channel/:channelId')
	async byChannel(
		@Param('channelId') channelId: string,
		@Query() paginationQuery: PaginationQueryDto
	) {
		const { page, limit } = paginationQuery
		return this.videoService.byChannel(channelId, page, limit)
	}

	@ApiOperation({ summary: 'Получить все видео' })
	@ApiResponse({ status: 200, description: 'Список видео получен' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'searchTerm', required: false, description: 'Поисковый запрос' })
	@Get()
	async getAll(@Query() paginationQuery: PaginationQueryDto) {
		const { page, limit, searchTerm } = paginationQuery
		return this.videoService.getAll(searchTerm, page, limit)
	}

	@ApiOperation({ summary: 'Получить игровые видео' })
	@ApiResponse({ status: 200, description: 'Список игровых видео получен' })
	@Get('games')
	async getVideoGames() {
		return this.videoService.getAll('game')
	}

	@ApiOperation({ summary: 'Получить трендовые видео' })
	@ApiResponse({ status: 200, description: 'Список трендовых видео получен' })
	@Get('trending')
	async getTrending() {
		return this.videoService.getTrendingVideos()
	}

	@ApiOperation({ summary: 'Получить рекомендации видео' })
	@ApiResponse({ status: 200, description: 'Список рекомендаций получен' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'userId', required: false, description: 'ID пользователя для персонализации' })
	@ApiQuery({ name: 'excludeIds', required: false, description: 'ID видео для исключения (через запятую)' })
	@Get('explore')
	async getExplore(
		@Query() paginationQuery: PaginationQueryDto,
		@Query('userId') userId?: string,
		@Query('excludeIds') excludeIds?: string
	) {
		const excludeIdArray = excludeIds ? excludeIds.split(',') : []
		const { page, limit } = paginationQuery
		return this.videoService.getRecommendations(
			userId,
			page,
			limit,
			excludeIdArray
		)
	}

	@ApiOperation({ summary: 'Обновить счетчик просмотров видео' })
	@ApiResponse({ status: 200, description: 'Счетчик просмотров обновлен' })
	@ApiResponse({ status: 404, description: 'Видео не найдено' })
	@ApiParam({ name: 'publicId', description: 'Публичный ID видео' })
	@Put('update-views-count/:publicId')
	@HttpCode(200)
	async updateViewsCount(@Param('publicId') publicId: string) {
		return this.videoService.updateViewsCount(publicId)
	}
}




