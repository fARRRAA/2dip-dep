import { Controller, Get, Param, Patch } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger'

import { Auth } from '@/auth/decorators/auth.decorator'
import { CurrentUser } from '@/user/decorators/user.decorator'
import { ChannelService } from './channel.service'

@ApiTags('Каналы')
@Controller('channels')
export class ChannelController {
	constructor(private readonly channelService: ChannelService) {}

	@ApiOperation({ summary: 'Получить все каналы' })
	@ApiResponse({ status: 200, description: 'Список каналов получен' })
	@Get()
	async getAll() {
		return this.channelService.getAll()
	}

	@ApiOperation({ summary: 'Получить канал по слагу' })
	@ApiResponse({ status: 200, description: 'Канал найден' })
	@ApiResponse({ status: 404, description: 'Канал не найден' })
	@ApiParam({ name: 'slug', description: 'Слаг канала' })
	@Get('by-slug/:slug')
	async getProfile(@Param('slug') slug: string) {
		return this.channelService.bySlug(slug)
	}

	@ApiOperation({ summary: 'Подписаться/отписаться от канала' })
	@ApiResponse({ status: 200, description: 'Подписка изменена' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 404, description: 'Канал не найден' })
	@ApiParam({ name: 'slug', description: 'Слаг канала' })
	@ApiBearerAuth()
	@Patch('toggle-subscribe/:slug')
	@Auth()
	async toggleSubscribe(
		@Param('slug') slug: string,
		@CurrentUser('id') userId: string
	) {
		return this.channelService.toggleSubscribe(slug, userId)
	}
}
