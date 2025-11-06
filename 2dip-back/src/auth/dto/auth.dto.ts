import { IsEmail, IsString, MinLength } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class AuthDto {
	@ApiProperty({
		description: 'Email пользователя',
		example: 'user@example.com',
		type: String
	})
	@IsEmail()
	email: string

	@ApiProperty({
		description: 'Пароль пользователя',
		example: 'password123',
		minLength: 6,
		type: String
	})
	@MinLength(6, {
		message: 'Password cannot be less than 6 characters!'
	})
	@IsString()
	password: string
}
