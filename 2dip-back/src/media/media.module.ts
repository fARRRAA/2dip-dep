import { Module } from '@nestjs/common'
import { MulterModule } from '@nestjs/platform-express'
import { ServeStaticModule } from '@nestjs/serve-static'
import { path } from 'app-root-path'
import { MediaController } from './media.controller'
import { MediaService } from './media.service'
import { UploadsController } from './uploads.controller'

@Module({
	imports: [
		MulterModule.register({
			limits: {
				fileSize: 3 * 1024 * 1024 * 1024, // 3 ГБ
			},
		}),
		ServeStaticModule.forRoot({
			rootPath: `${path}/uploads`,
			serveRoot: '/uploads',
			serveStaticOptions: {
				index: false, // Отключаем автоматический поиск index.html
				fallthrough: false // Не передаем запросы дальше, если файл не найден
			}
		})
	],
	controllers: [MediaController, UploadsController],
	providers: [MediaService],
	exports: [MediaService]
})
export class MediaModule {}
