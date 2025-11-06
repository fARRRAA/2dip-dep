import {
	BadRequestException,
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Post,
	Put,
	Query,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger'
import { Auth } from 'src/auth/decorators/auth.decorator'

import { PaginationQueryDto } from '@/dto/pagination.dto'
import { PrismaService } from '@/prisma.service'
import { CurrentUser } from '@/user/decorators/user.decorator'
import { Channel } from '@prisma/client'
import { CreateVideoDto, UpdateVideoDto } from '../dto/video.dto'
import { StudioVideoService } from './studio-video.service'

@ApiTags('Студия видео')
@ApiBearerAuth()
@Controller('/studio/videos')
export class StudioVideoController {
	constructor(
		private readonly studioVideoService: StudioVideoService,
		private readonly prisma: PrismaService
	) {}

	private async ensureUserHasChannel(user: any) {
		if (!user.channel) {
			console.log('Creating channel for user:', user.id)
			const updatedUser = await this.prisma.user.update({
				where: { id: user.id },
				data: {
					channel: {
						create: {
							slug: `channel-${user.id}-${Date.now()}`,
							description: 'Welcome to my channel!'
						}
					}
				},
				include: {
					channel: true
				}
			})
			user.channel = updatedUser.channel
			console.log('Channel created:', user.channel.id)
		}
		return user.channel
	}

	@ApiOperation({ summary: 'Получить все видео студии' })
	@ApiResponse({ status: 200, description: 'Список видео студии получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'searchTerm', required: false, description: 'Поисковый запрос' })
	@ApiQuery({ name: 'accessStatus', required: false, description: 'Статус доступа к видео' })
	@Get()
	@Auth()
	async getAll(
		@CurrentUser() user: any,
		@Query() { limit, page, searchTerm }: PaginationQueryDto,
		@Query('accessStatus') accessStatus?: string
	) {
		const channel = await this.ensureUserHasChannel(user)
		return this.studioVideoService.getAll(channel.id, searchTerm, page, limit, accessStatus)
	}

	@ApiOperation({ summary: 'Получить видео студии по ID' })
	@ApiResponse({ status: 200, description: 'Видео найдено' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 404, description: 'Видео не найдено' })
	@ApiParam({ name: 'id', description: 'ID видео' })
	@Get(':id')
	@Auth()
	async get(@Param('id') id: string) {
		return this.studioVideoService.byId(id)
	}

	@ApiOperation({ summary: 'Создать новое видео' })
	@ApiResponse({ status: 200, description: 'Видео создано' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: CreateVideoDto })
	@UsePipes(new ValidationPipe())
	@Post()
	@HttpCode(200)
	@Auth()
	async create(
		@CurrentUser() user: any,
		@Body() dto: CreateVideoDto
	) {
		console.log('Create video request received:')
		console.log('User:', user?.id, user?.email)
		console.log('User channel:', user?.channel)
		console.log('DTO received:', dto)
		
		if (!user) {
			throw new BadRequestException('User not authenticated')
		}
		
		const channel = await this.ensureUserHasChannel(user)
		return this.studioVideoService.create(channel.id, dto)
	}

	@ApiOperation({ summary: 'Обновить видео' })
	@ApiResponse({ status: 200, description: 'Видео обновлено' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Нет прав на редактирование' })
	@ApiResponse({ status: 404, description: 'Видео не найдено' })
	@ApiParam({ name: 'id', description: 'ID видео' })
	@ApiBody({ type: UpdateVideoDto })
	@UsePipes(new ValidationPipe())
	@Put(':id')
	@HttpCode(200)
	@Auth()
	async update(@Param('id') id: string, @Body() dto: UpdateVideoDto) {
		return this.studioVideoService.update(id, dto)
	}

	@ApiOperation({ summary: 'Удалить видео' })
	@ApiResponse({ status: 200, description: 'Видео удалено' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Нет прав на удаление' })
	@ApiResponse({ status: 404, description: 'Видео не найдено' })
	@ApiParam({ name: 'id', description: 'ID видео' })
	@Delete(':id')
	@HttpCode(200)
	@Auth()
	async delete(@Param('id') id: string) {
		return this.studioVideoService.delete(id)
	}
}
