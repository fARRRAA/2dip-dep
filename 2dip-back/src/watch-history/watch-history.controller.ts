import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Post,
  UsePipes,
  ValidationPipe
} from '@nestjs/common'
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiBody } from '@nestjs/swagger'
import { Auth } from 'src/auth/decorators/auth.decorator'
import { CurrentUser } from 'src/user/decorators/user.decorator'
import { WatchHistoryService } from './watch-history.service'

@ApiTags('История просмотров')
@ApiBearerAuth()
@Controller('watch-history')
export class WatchHistoryController {
  constructor(private readonly watchHistoryService: WatchHistoryService) {}

  @ApiOperation({ summary: 'Получить историю просмотров пользователя' })
  @ApiResponse({ status: 200, description: 'История просмотров получена' })
  @ApiResponse({ status: 401, description: 'Не авторизован' })
  @Get()
  @Auth()
  async getUserHistory(@CurrentUser('id') userId: string) {
    return this.watchHistoryService.getByUserId(userId)
  }

  @ApiOperation({ summary: 'Добавить видео в историю просмотров' })
  @ApiResponse({ status: 200, description: 'Видео добавлено в историю' })
  @ApiResponse({ status: 401, description: 'Не авторизован' })
  @ApiResponse({ status: 400, description: 'Ошибка валидации' })
  @ApiBody({ 
    schema: { 
      type: 'object', 
      properties: { 
        videoId: { type: 'string', description: 'ID видео' } 
      } 
    } 
  })
  @Post()
  @Auth()
  @UsePipes(new ValidationPipe())
  @HttpCode(200)
  async addToHistory(
    @CurrentUser('id') userId: string,
    @Body('videoId') videoId: string
  ) {
    return this.watchHistoryService.addToHistory(userId, videoId)
  }

  @ApiOperation({ summary: 'Очистить историю просмотров' })
  @ApiResponse({ status: 200, description: 'История просмотров очищена' })
  @ApiResponse({ status: 401, description: 'Не авторизован' })
  @Delete()
  @Auth()
  @HttpCode(200)
  async clearHistory(@CurrentUser('id') userId: string) {
    return this.watchHistoryService.clearHistory(userId)
  }
}
