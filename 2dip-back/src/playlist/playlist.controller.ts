import {
	Body,
	Controller,
	Get,
	Param,
	Post,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiBody } from '@nestjs/swagger'
import { PlaylistService } from './playlist.service'

import { Auth } from '@/auth/decorators/auth.decorator'
import { CurrentUser } from '@/user/decorators/user.decorator'
import { CreatePlaylistDto } from './dto/create-playlist.dto'
import { ToggleVideoDto } from './dto/toggle-video.dto'

@ApiTags('Плейлисты')
@ApiBearerAuth()
@Controller('playlists')
export class PlaylistController {
	constructor(private readonly playlistService: PlaylistService) {}

	@ApiOperation({ summary: 'Получить плейлисты пользователя' })
	@ApiResponse({ status: 200, description: 'Список плейлистов получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@Get()
	@Auth()
	getUserPlaylists(@CurrentUser('id') userId: string) {
		return this.playlistService.getUserPlaylists(userId)
	}

	@ApiOperation({ summary: 'Получить плейлист по ID' })
	@ApiResponse({ status: 200, description: 'Плейлист найден' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 404, description: 'Плейлист не найден' })
	@ApiParam({ name: 'playlistId', description: 'ID плейлиста' })
	@Get(':playlistId')
	@Auth()
	getPlaylistById(@Param('playlistId') playlistId: string) {
		return this.playlistService.getPlaylistById(playlistId)
	}

	@ApiOperation({ summary: 'Добавить/удалить видео из плейлиста' })
	@ApiResponse({ status: 200, description: 'Видео добавлено/удалено из плейлиста' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 404, description: 'Плейлист или видео не найдено' })
	@ApiParam({ name: 'playlistId', description: 'ID плейлиста' })
	@ApiBody({ type: ToggleVideoDto })
	@Post(':playlistId/toggle-video')
	@UsePipes(new ValidationPipe({ whitelist: true }))
	@Auth()
	toggleVideoInPlaylist(
		@Param('playlistId') playlistId: string,
		@Body() toggleVideoDto: ToggleVideoDto,
		@CurrentUser('id') userId: string
	) {
		const { videoId } = toggleVideoDto
		return this.playlistService.toggleVideoInPlaylist(
			playlistId,
			videoId,
			userId
		)
	}

	@ApiOperation({ summary: 'Создать новый плейлист' })
	@ApiResponse({ status: 201, description: 'Плейлист создан' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: CreatePlaylistDto })
	@Auth()
	@Post()
	@UsePipes(new ValidationPipe({ whitelist: true }))
	createPlaylist(
		@Body() createPlaylistDto: CreatePlaylistDto,
		@CurrentUser('id') userId: string
	) {
		return this.playlistService.createPlaylist(userId, createPlaylistDto)
	}
}
