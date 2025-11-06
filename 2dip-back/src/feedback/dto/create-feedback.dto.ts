import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator'

export class CreateFeedbackDto {
	@ApiProperty({ description: 'Имя отправителя', example: 'Иван Иванов' })
	@IsNotEmpty({ message: 'Имя обязательно' })
	@IsString({ message: 'Имя должно быть строкой' })
	@MinLength(2, { message: 'Имя должно содержать минимум 2 символа' })
	name: string

	@ApiProperty({ description: 'Email отправителя', example: 'user@example.com' })
	@IsNotEmpty({ message: 'Email обязателен' })
	@IsEmail({}, { message: 'Некорректный email адрес' })
	email: string

	@ApiProperty({ description: 'Текст отзыва', example: 'Отличная платформа!' })
	@IsNotEmpty({ message: 'Текст отзыва обязателен' })
	@IsString({ message: 'Текст отзыва должен быть строкой' })
	@MinLength(10, { message: 'Текст отзыва должен содержать минимум 10 символов' })
	message: string
}



