import { Type } from 'class-transformer'
import { IsEmail, IsOptional, IsString, ValidateNested, Matches } from 'class-validator'
import { ApiProperty } from '@nestjs/swagger'

export class CreateChannelDto {
	@ApiProperty({
		description: 'Уникальный слаг канала',
		example: 'my-channel',
		pattern: '^[a-zA-Z0-9_-]+$',
		required: false
	})
	@IsOptional()
	@IsString()
	@Matches(/^[a-zA-Z0-9_-]+$/, {
		message: 'Slug может содержать только буквы, цифры, дефисы и подчеркивания'
	})
	slug?: string

	@ApiProperty({
		description: 'Описание канала',
		example: 'Мой канал о программировании',
		required: false
	})
	@IsOptional()
	@IsString()
	description?: string

	@ApiProperty({
		description: 'URL аватара канала',
		example: '/uploads/avatars/avatar.jpg',
		required: false
	})
	@IsOptional()
	@IsString()
	avatarUrl?: string

	@ApiProperty({
		description: 'URL баннера канала',
		example: '/uploads/banners/banner.jpg',
		required: false
	})
	@IsOptional()
	@IsString()
	bannerUrl?: string
}

export class CreateUserDto {
	@ApiProperty({
		description: 'Имя пользователя',
		example: 'Иван Иванов',
		required: false
	})
	@IsString()
	name?: string

	@ApiProperty({
		description: 'Email пользователя',
		example: 'user@example.com'
	})
	@IsEmail()
	email: string

	@ApiProperty({
		description: 'Пароль пользователя',
		example: 'password123',
		required: false
	})
	@IsOptional()
	@IsString()
	password?: string

	@ApiProperty({
		description: 'Данные канала',
		type: CreateChannelDto,
		required: false
	})
	@IsOptional()
	@ValidateNested()
	@Type(() => CreateChannelDto)
	channel?: CreateChannelDto
}

export class UpdateUserDto {
	@ApiProperty({
		description: 'Имя пользователя',
		example: 'Иван Иванов',
		required: false
	})
	@IsOptional()
	@IsString()
	name?: string

	@ApiProperty({
		description: 'Email пользователя',
		example: 'user@example.com',
		required: false
	})
	@IsOptional()
	@IsEmail()
	email?: string

	@ApiProperty({
		description: 'Пароль пользователя',
		example: 'newpassword123',
		required: false
	})
	@IsOptional()
	@IsString()
	password?: string

	@ApiProperty({
		description: 'Данные канала',
		type: CreateChannelDto,
		required: false
	})
	@IsOptional()
	@ValidateNested()
	@Type(() => CreateChannelDto)
	channel?: CreateChannelDto
}
