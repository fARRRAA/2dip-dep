import { 
	Controller, 
	Get, 
	Post, 
	Put, 
	Delete, 
	Body, 
	Param, 
	Query,
	UseGuards,
	Request
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger'
import { ReportService } from './report.service'
import { CreateReportDto } from './dto/create-report.dto'
import { UpdateReportDto } from './dto/update-report.dto'
import { Auth } from '@/auth/decorators/auth.decorator'
import { CurrentUser } from '@/user/decorators/user.decorator'
import { RolesGuard } from '@/auth/guards/roles.guard'
import { JwtAuthGuard } from '@/auth/guards/jwt.guard'
import { Roles } from '@/auth/decorators/roles.decorator'
import { UserRole } from '@/common/enums/user-role.enum'

@ApiTags('Жалобы')
@ApiBearerAuth()
@Controller('reports')
export class ReportController {
	constructor(private readonly reportService: ReportService) {}

	@ApiOperation({ summary: 'Создать жалобу' })
	@ApiResponse({ status: 201, description: 'Жалоба создана' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: CreateReportDto })
	@Post()
	@Auth()
	async createReport(
		@Body() dto: CreateReportDto,
		@CurrentUser() user: any
	) {
		return this.reportService.createReport(user.id, dto)
	}

	@ApiOperation({ summary: 'Получить все жалобы (только для админов)' })
	@ApiResponse({ status: 200, description: 'Список жалоб получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@ApiResponse({ status: 403, description: 'Недостаточно прав' })
	@ApiQuery({ name: 'page', required: false, description: 'Номер страницы' })
	@ApiQuery({ name: 'limit', required: false, description: 'Количество элементов на странице' })
	@ApiQuery({ name: 'status', required: false, description: 'Статус жалобы' })
	@Get()
	@Auth()
	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	async getAllReports(
		@Query('page') page?: string,
		@Query('limit') limit?: string,
		@Query('status') status?: string
	) {
		const pageNum = page ? parseInt(page) : 1
		const limitNum = limit ? parseInt(limit) : 10
		
		return this.reportService.getAllReports(pageNum, limitNum, status as any)
	}

	@ApiOperation({ summary: 'Получить мои жалобы' })
	@ApiResponse({ status: 200, description: 'Список жалоб пользователя получен' })
	@ApiResponse({ status: 401, description: 'Не авторизован' })
	@Get('my')
	@Auth()
	async getMyReports(@CurrentUser() user: any) {
		return this.reportService.getReportsByUser(user.id)
	}

	@Get(':id')
	@Auth()
	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	async getReportById(@Param('id') id: string) {
		return this.reportService.getReportById(id)
	}

	@Put(':id')
	@Auth()
	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN, UserRole.MODERATOR)
	async updateReport(
		@Param('id') id: string,
		@Body() dto: UpdateReportDto,
		@CurrentUser() user: any
	) {
		return this.reportService.updateReport(id, user.id, dto)
	}

	@Delete(':id')
	@Auth()
	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN)
	async deleteReport(@Param('id') id: string) {
		return this.reportService.deleteReport(id)
	}
}
