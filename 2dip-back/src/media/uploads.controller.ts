import { Controller, Get, HttpStatus, Res } from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger'
import { Response } from 'express'

@ApiTags('Загруженные файлы')
@Controller('uploads')
export class UploadsController {
	@ApiOperation({ summary: 'Получить доступ к директории uploads (запрещено)' })
	@ApiResponse({ status: 403, description: 'Доступ к директории запрещен' })
	@Get()
	getAll(@Res() res: Response) {
		res
			.status(HttpStatus.FORBIDDEN)
			.send('Access to this directory is forbidden')
	}

	@ApiOperation({ summary: 'Получить доступ к index.html в uploads (запрещено)' })
	@ApiResponse({ status: 403, description: 'Доступ к директории запрещен' })
	@Get('index.html')
	getAllByIndexHtml(@Res() res: Response) {
		res
			.status(HttpStatus.FORBIDDEN)
			.send('Access to this directory is forbidden')
	}
}
