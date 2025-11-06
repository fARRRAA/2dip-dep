import { IsEnum, IsOptional, IsString } from 'class-validator'
import { ReportReason, ReportType } from '@prisma/client'

export class CreateReportDto {
	@IsEnum(ReportType)
	type: ReportType

	@IsEnum(ReportReason)
	reason: ReportReason

	@IsOptional()
	@IsString()
	description?: string

	@IsOptional()
	@IsString()
	reportedUserId?: string

	@IsOptional()
	@IsString()
	reportedVideoId?: string
}

