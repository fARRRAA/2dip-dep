import {
	IsArray,
	IsBoolean,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsString
} from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'
import { EnumVideoPlayerQuality } from './video.types'

export enum VideoAccessStatus {
	PUBLIC = 'PUBLIC',
	UNLISTED = 'UNLISTED',
	PRIVATE = 'PRIVATE'
}

export class CreateVideoDto {
	@ApiProperty({
		description: 'Название видео',
		example: 'Мое первое видео'
	})
	@IsString({ message: 'Title must be a string' })
	@IsNotEmpty({ message: 'Title cannot be empty' })
	title: string

	@ApiProperty({
		description: 'Описание видео',
		example: 'Описание моего видео'
	})
	@IsString({ message: 'Description must be a string' })
	@IsNotEmpty({ message: 'Description cannot be empty' })
	description: string

	@ApiProperty({
		description: 'URL превью видео',
		example: '/uploads/thumbnails/thumbnail.jpg',
		required: false
	})
	@IsOptional()
	@IsString({ message: 'Thumbnail URL must be a string' })
	thumbnailUrl?: string

	@ApiProperty({
		description: 'Имя файла видео',
		example: 'video_1234567890.mp4'
	})
	@IsString({ message: 'Video file name must be a string' })
	@IsNotEmpty({ message: 'Video file name cannot be empty' })
	videoFileName: string

	@ApiProperty({
		description: 'Максимальное разрешение видео',
		enum: EnumVideoPlayerQuality,
		required: false
	})
	@IsOptional()
	@IsEnum(EnumVideoPlayerQuality, { message: 'Invalid video quality' })
	maxResolution?: EnumVideoPlayerQuality

	@ApiProperty({
		description: 'Публичность видео',
		example: true,
		required: false
	})
	@IsOptional()
	@IsBoolean({ message: 'isPublic must be a boolean' })
	isPublic?: boolean

	@ApiProperty({
		description: 'Статус доступа к видео',
		enum: VideoAccessStatus,
		required: false
	})
	@IsOptional()
	@IsEnum(VideoAccessStatus, { message: 'Invalid access status' })
	accessStatus?: VideoAccessStatus

	@ApiProperty({
		description: 'Теги видео',
		example: ['программирование', 'javascript', 'урок'],
		required: false,
		type: [String]
	})
	@IsOptional()
	@IsArray({ message: 'Tags must be an array' })
	@IsString({ each: true, message: 'Each tag must be a string' })
	tags?: string[]
}

export class UpdateVideoDto {
	@ApiProperty({
		description: 'Название видео',
		example: 'Обновленное название видео',
		required: false
	})
	@IsString({ message: 'Title must be a string' })
	@IsNotEmpty({ message: 'Title cannot be empty' })
	title?: string

	@ApiProperty({
		description: 'Описание видео',
		example: 'Обновленное описание видео',
		required: false
	})
	@IsString({ message: 'Description must be a string' })
	@IsNotEmpty({ message: 'Description cannot be empty' })
	description?: string

	@ApiProperty({
		description: 'URL превью видео',
		example: '/uploads/thumbnails/updated_thumbnail.jpg',
		required: false
	})
	@IsOptional()
	@IsString({ message: 'Thumbnail URL must be a string' })
	thumbnailUrl?: string

	@ApiProperty({
		description: 'Имя файла видео',
		example: 'updated_video_1234567890.mp4',
		required: false
	})
	@IsString({ message: 'Video file name must be a string' })
	@IsNotEmpty({ message: 'Video file name cannot be empty' })
	videoFileName?: string

	@ApiProperty({
		description: 'Максимальное разрешение видео',
		enum: EnumVideoPlayerQuality,
		required: false
	})
	@IsOptional()
	@IsEnum(EnumVideoPlayerQuality, { message: 'Invalid video quality' })
	maxResolution?: EnumVideoPlayerQuality

	@ApiProperty({
		description: 'Публичность видео',
		example: true,
		required: false
	})
	@IsOptional()
	@IsBoolean({ message: 'isPublic must be a boolean' })
	isPublic?: boolean

	@ApiProperty({
		description: 'Статус доступа к видео',
		enum: VideoAccessStatus,
		required: false
	})
	@IsOptional()
	@IsEnum(VideoAccessStatus, { message: 'Invalid access status' })
	accessStatus?: VideoAccessStatus

	@ApiProperty({
		description: 'Теги видео',
		example: ['обновленные', 'теги', 'видео'],
		required: false,
		type: [String]
	})
	@IsOptional()
	@IsArray({ message: 'Tags must be an array' })
	@IsString({ each: true, message: 'Each tag must be a string' })
	tags?: string[]
}
