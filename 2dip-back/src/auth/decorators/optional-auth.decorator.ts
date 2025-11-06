import { applyDecorators, UseGuards } from '@nestjs/common'
import { OptionalJwtAuthGuard } from '../guards/optional-jwt.guard'

export const OptionalAuth = () =>
	applyDecorators(
		UseGuards(OptionalJwtAuthGuard)
	)






