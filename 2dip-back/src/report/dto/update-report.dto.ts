import { IsEnum, IsOptional, IsString } from 'class-validator'
import { ReportStatus } from '@prisma/client'

export class UpdateReportDto {
	@IsOptional()
	@IsEnum(ReportStatus)
	status?: ReportStatus

	@IsOptional()
	@IsString()
	adminNotes?: string

	@IsOptional()
	@IsString()
	resolution?: string
}






