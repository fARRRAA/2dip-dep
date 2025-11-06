import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	Param,
	Put,
	Query,
	UseGuards,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { Roles } from 'src/auth/decorators/roles.decorator'
import { RolesGuard } from 'src/auth/guards/roles.guard'

import { UserRole } from '@/common/enums/user-role.enum'
import { CurrentUser } from './decorators/user.decorator'
import { UpdateUserDto } from './dto/update-user.dto'
import { UpdateUserRoleDto } from './dto/update-user-role.dto'
import { UserService } from './user.service'

@ApiTags('Пользователи')
@ApiBearerAuth()
@Controller('users')
export class UserController {
	constructor(private readonly userService: UserService) {}

	@ApiOperation({ summary: 'Получить профиль текущего пользователя' })
	@ApiResponse({ status: 200, description: 'Профиль пользователя успешно получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@Get('profile')
	@Auth()
	async getProfile(@CurrentUser('id') id: string) {
		return this.userService.getProfile(id)
	}

	@ApiOperation({ summary: 'Обновить профиль пользователя' })
	@ApiResponse({ status: 200, description: 'Профиль успешно обновлен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: UpdateUserDto })
	@UsePipes(new ValidationPipe())
	@Put('profile')
	@HttpCode(200)
	@Auth()
	async updateProfile(
		@CurrentUser('id') id: string,
		@Body() dto: UpdateUserDto
	) {
		return this.userService.updateProfile(id, dto)
	}

	@ApiOperation({ summary: 'Переключить лайк видео' })
	@ApiResponse({ status: 200, description: 'Лайк успешно переключен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiBody({ 
		schema: { 
			type: 'object', 
			properties: { 
				videoId: { type: 'string', description: 'ID видео' } 
			} 
		} 
	})
	@Put('profile/likes')
	@HttpCode(200)
	@Auth()
	async toggleLike(
		@Body('videoId') videoId: string,
		@CurrentUser() user: any
	) {
		return this.userService.toggleLike(videoId, user.id)
	}

	// Admin endpoints
	@ApiOperation({ summary: 'Получить всех пользователей (только для админов)' })
	@ApiResponse({ status: 200, description: 'Список пользователей получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'searchTerm', required: false, description: 'Поисковый запрос' })
	@Get('admin/all')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(RolesGuard)
	async getAllUsers(
		@Query('page') page?: string,
		@Query('limit') limit?: string,
		@Query('searchTerm') searchTerm?: string
	) {
		const pageNum = page ? parseInt(page, 10) : 1
		const limitNum = limit ? parseInt(limit, 10) : 10
		
		return this.userService.getAllUsers(pageNum, limitNum, searchTerm)
	}

	@ApiOperation({ summary: 'Получить статистику пользователей (только для админов)' })
	@ApiResponse({ status: 200, description: 'Статистика получена' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@Get('admin/stats')
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(RolesGuard)
	async getUserStats() {
		return this.userService.getUserStats()
	}

	@ApiOperation({ summary: 'Изменить роль пользователя (только для админов)' })
	@ApiResponse({ status: 200, description: 'Роль пользователя изменена' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiParam({ name: 'id', description: 'ID пользователя' })
	@ApiBody({ type: UpdateUserRoleDto })
	@Put('admin/:id/role')
	@HttpCode(200)
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(RolesGuard)
	@UsePipes(new ValidationPipe())
	async updateUserRole(
		@Param('id') userId: string,
		@Body() dto: UpdateUserRoleDto,
		@CurrentUser('id') adminId: string
	) {
		return this.userService.updateUserRole(userId, dto.role, adminId)
	}

	@ApiOperation({ summary: 'Удалить пользователя (только для админов)' })
	@ApiResponse({ status: 200, description: 'Пользователь удален' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@ApiParam({ name: 'id', description: 'ID пользователя' })
	@Delete('admin/:id')
	@HttpCode(200)
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(RolesGuard)
	async deleteUser(
		@Param('id') userId: string,
		@CurrentUser('id') adminId: string
	) {
		return this.userService.deleteUser(userId, adminId)
	}
}
