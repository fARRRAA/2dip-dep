import { IsEnum, IsOptional, IsString, IsBoolean } from 'class-validator'
import { VideoAccessStatus } from '@prisma/client'

export class UpdateVideoDto {
	@IsOptional()
	@IsString()
	title?: string

	@IsOptional()
	@IsString()
	description?: string

	@IsOptional()
	@IsEnum(VideoAccessStatus)
	accessStatus?: VideoAccessStatus

	@IsOptional()
	@IsBoolean()
	isPublic?: boolean
}






