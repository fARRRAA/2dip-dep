import {
	Body,
	Controller,
	Get,
	HttpCode,
	Post,
	Query,
	Redirect,
	Req,
	Res,
	UnauthorizedException,
	UsePipes,
	ValidationPipe
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth, ApiQuery } from '@nestjs/swagger'
import { Recaptcha } from '@nestlab/google-recaptcha'
import { Request, Response } from 'express'
import { AuthService } from './auth.service'
import { AuthDto } from './dto/auth.dto'
import { RefreshTokenService } from './refresh-token.service'

@ApiTags('Аутентификация')
@Controller()
export class AuthController {
	constructor(
		private readonly authService: AuthService,
		private readonly refreshTokenService: RefreshTokenService
	) {}

	@ApiOperation({ summary: 'Вход в систему' })
	@ApiResponse({ status: 200, description: 'Успешный вход' })
	@ApiResponse({ status: 401, description: 'Неверные учетные данные' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации' })
	@ApiBody({ type: AuthDto })
	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Recaptcha()
	@Post('auth/login')
	async login(@Body() dto: AuthDto, @Res({ passthrough: true }) res: Response) {
		const { refreshToken, ...response } = await this.authService.login(dto)

		this.refreshTokenService.addRefreshTokenToResponse(res, refreshToken)

		return response
	}

	@ApiOperation({ summary: 'Регистрация пользователя' })
	@ApiResponse({ status: 200, description: 'Успешная регистрация' })
	@ApiResponse({ status: 400, description: 'Ошибка валидации или пользователь уже существует' })
	@ApiBody({ type: AuthDto })
	@UsePipes(new ValidationPipe())
	@HttpCode(200)
	@Recaptcha()
	@Post('auth/register')
	async register(
		@Body() dto: AuthDto,
		@Res({ passthrough: true }) res: Response
	) {
		const { refreshToken, ...response } = await this.authService.register(dto)
		this.refreshTokenService.addRefreshTokenToResponse(res, refreshToken)
		return response
	}

	@ApiOperation({ summary: 'Подтверждение email' })
	@ApiResponse({ status: 302, description: 'Перенаправление на страницу подтверждения' })
	@ApiResponse({ status: 401, description: 'Неверный или отсутствующий токен' })
	@ApiQuery({ name: 'token', required: true, description: 'Токен подтверждения email' })
	@Get('verify-email')
	@Redirect('http://localhost:3000/verified', 302)
	async verifyEmail(@Query('token') token?: string) {
		if (!token) {
			throw new UnauthorizedException('Token not passed')
		}

		return this.authService.verifyEmail(token)
	}

	@ApiOperation({ summary: 'Обновление токенов доступа' })
	@ApiResponse({ status: 200, description: 'Токены успешно обновлены' })
	@ApiResponse({ status: 401, description: 'Неверный refresh token' })
	@HttpCode(200)
	@Post('auth/access-token')
	async getNewTokens(
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response
	) {
		const refreshTokenFromCookies =
			req.cookies[this.refreshTokenService.REFRESH_TOKEN_NAME]

		if (!refreshTokenFromCookies) {
			this.refreshTokenService.removeRefreshTokenFromResponse(res)
			throw new UnauthorizedException('Refresh token not passed')
		}

		const { refreshToken, ...response } = await this.authService.getNewTokens(
			refreshTokenFromCookies
		)

		this.refreshTokenService.addRefreshTokenToResponse(res, refreshToken)

		return response
	}

	@ApiOperation({ summary: 'Выход из системы' })
	@ApiResponse({ status: 200, description: 'Успешный выход' })
	@HttpCode(200)
	@Post('auth/logout')
	async logout(@Res({ passthrough: true }) res: Response) {
		this.refreshTokenService.removeRefreshTokenFromResponse(res)

		return true
	}
}
