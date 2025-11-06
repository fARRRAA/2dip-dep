import { IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreatePlaylistDto {
	@ApiProperty({
		description: 'Название плейлиста',
		example: 'Мои любимые видео'
	})
	@IsString()
	@IsNotEmpty()
	title: string

	@ApiProperty({
		description: 'Публичный ID видео для добавления в плейлист',
		example: 'abc123def456',
		required: false
	})
	@IsString()
	@IsOptional()
	videoPublicId?: string
}
