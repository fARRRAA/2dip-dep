import { Transform } from 'class-transformer'
import { IsInt, IsOptional, IsString, Min } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class PaginationQueryDto {
	@ApiProperty({
		description: 'Поисковый запрос',
		example: 'javascript tutorial',
		required: false
	})
	@IsOptional()
	@IsString()
	searchTerm?: string

	@ApiProperty({
		description: 'Номер страницы',
		example: 1,
		minimum: 1,
		required: false
	})
	@IsOptional()
	@Transform(({ value }) => parseInt(value, 10))
	@IsInt()
	@Min(1)
	page?: number

	@ApiProperty({
		description: 'Количество элементов на странице',
		example: 10,
		minimum: 1,
		required: false
	})
	@IsOptional()
	@Transform(({ value }) => parseInt(value, 10))
	@IsInt()
	@Min(1)
	limit?: number
}
