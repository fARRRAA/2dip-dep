import { IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class ToggleVideoDto {
	@ApiProperty({
		description: 'ID видео для добавления/удаления из плейлиста',
		example: 'cmfqn50f1000jsem54hvj8rwt'
	})
	@IsString()
	@IsNotEmpty()
	videoId: string
}
