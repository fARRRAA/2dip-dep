import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { GoogleRecaptchaModule } from '@nestlab/google-recaptcha'
import { AuthModule } from './auth/auth.module'
import { getGoogleRecaptchaConfig } from './config/google-recaptcha.config'
import { EmailModule } from './email/email.module'

import { AdminModule } from './admin/admin.module'
import { ChannelModule } from './channel/channel.module'
import { FeedbackModule } from './feedback/feedback.module'
import { MediaModule } from './media/media.module'
import { PlaylistModule } from './playlist/playlist.module'
import { ReportModule } from './report/report.module'
import { UserModule } from './user/user.module'
import { VideoModule } from './video/video.module'
import { WatchHistoryModule } from './watch-history/watch-history.module'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true
		}),
		GoogleRecaptchaModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: getGoogleRecaptchaConfig,
			inject: [ConfigService]
		}),
		AuthModule,UserModule,
		AdminModule,ChannelModule,
		MediaModule,VideoModule,
		EmailModule,WatchHistoryModule,
		PlaylistModule,ReportModule,
		FeedbackModule
	]
})
export class AppModule {}
