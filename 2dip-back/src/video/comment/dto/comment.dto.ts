import { IsNotEmpty, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreateCommentDto {
	@ApiProperty({
		description: 'Текст комментария',
		example: 'Отличное видео!'
	})
	@IsString()
	@IsNotEmpty()
	text: string

	@ApiProperty({
		description: 'ID видео',
		example: 'cmfqn50f1000jsem54hvj8rwt'
	})
	@IsString()
	@IsNotEmpty()
	videoId: string
}

export class UpdateCommentDto {
	@ApiProperty({
		description: 'Новый текст комментария',
		example: 'Обновленный комментарий',
		required: false
	})
	@IsString()
	@IsNotEmpty()
	text?: string
}
