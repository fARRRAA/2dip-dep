import { Controller, Get, Put, Delete, Param, Body, Query, UseGuards } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { Roles } from 'src/auth/decorators/roles.decorator'
import { RolesGuard } from 'src/auth/guards/roles.guard'
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard'
import { CurrentUser } from '@/user/decorators/user.decorator'

import { UserRole } from '@/common/enums/user-role.enum'
import { UserService } from 'src/user/user.service'
import { AdminService } from './admin.service'
import { UpdateUserDto } from './dto/update-user.dto'
import { UpdateVideoDto } from './dto/update-video.dto'

@ApiTags('Админ панель')
@ApiBearerAuth()
@Controller('admin')
export class AdminController {
	constructor(
		private readonly userService: UserService,
		private readonly adminService: AdminService
	) {}

	@ApiOperation({ summary: 'Получить данные дашборда админ панели' })
	@ApiResponse({ status: 200, description: 'Данные дашборда получены' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@Get('dashboard')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(RolesGuard)
	async getDashboard() {
		const stats = await this.userService.getUserStats()
		
		return {
			message: 'Добро пожаловать в админ панель',
			stats,
			timestamp: new Date().toISOString()
		}
	}

	@ApiOperation({ summary: 'Проверить доступ к админ панели' })
	@ApiResponse({ status: 200, description: 'Доступ проверен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@Get('check-access')
	@Auth()
	async checkAccess(@CurrentUser() user: any) {
		console.log('Admin check-access - пользователь:', {
			id: user?.id,
			email: user?.email,
			role: user?.role
		})
		
		return {
			user: {
				id: user.id,
				email: user.email,
				role: user.role
			},
			hasAccess: user.role === UserRole.ADMIN || user.role === UserRole.MODERATOR
		}
	}

	@Get('create-admin')
	async createAdmin() {
		// Временный эндпоинт для создания админа
		return this.adminService.createAdmin()
	}

	// Управление пользователями
	@ApiOperation({ summary: 'Получить всех пользователей (админ)' })
	@ApiResponse({ status: 200, description: 'Список пользователей получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'search', required: false, description: 'Поисковый запрос' })
	@Get('users')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async getAllUsers(
		@Query('page') page?: string,
		@Query('limit') limit?: string,
		@Query('search') search?: string,
		@CurrentUser() user?: any
	) {
		console.log('Admin getAllUsers - запрос получен:', {
			page,
			limit,
			search,
			user: user ? { id: user.id, email: user.email, role: user.role } : 'no user'
		})
		
		const pageNum = page ? parseInt(page) : 1
		const limitNum = limit ? parseInt(limit) : 10
		
		const result = await this.adminService.getAllUsers(pageNum, limitNum, search)
		console.log('Admin getAllUsers - результат:', {
			usersCount: result.users?.length || 0,
			total: result.total,
			page: result.page,
			limit: result.limit
		})
		
		return result
	}

	@Get('users/:id')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async getUserById(@Param('id') id: string) {
		return this.adminService.getUserById(id)
	}

	@Put('users/:id')
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async updateUser(
		@Param('id') id: string,
		@Body() updateData: UpdateUserDto,
		@CurrentUser() admin: any
	) {
		return this.adminService.updateUser(id, updateData, admin.id)
	}

	@Delete('users/:id')
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async deleteUser(@Param('id') id: string) {
		return this.adminService.deleteUser(id)
	}

	// Управление видео
	@Get('videos')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async getAllVideos(
		@Query('page') page?: string,
		@Query('limit') limit?: string,
		@Query('search') search?: string,
		@Query('status') status?: string
	) {
		const pageNum = page ? parseInt(page) : 1
		const limitNum = limit ? parseInt(limit) : 10
		
		return this.adminService.getAllVideos(pageNum, limitNum, search, status)
	}

	@Get('videos/:id')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async getVideoById(@Param('id') id: string) {
		return this.adminService.getVideoById(id)
	}

	@Put('videos/:id')
	@Auth()
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async updateVideo(
		@Param('id') id: string,
		@Body() updateData: UpdateVideoDto,
		@CurrentUser() admin: any
	) {
		return this.adminService.updateVideo(id, updateData, admin.id)
	}

	@Delete('videos/:id')
	@Auth()
	@Roles(UserRole.ADMIN)
	@UseGuards(JwtAuthGuard, RolesGuard)
	async deleteVideo(@Param('id') id: string) {
		return this.adminService.deleteVideo(id)
	}
}
