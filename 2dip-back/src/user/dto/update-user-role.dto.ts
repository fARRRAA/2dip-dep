import { IsEnum, IsNotEmpty } from 'class-validator'
import { UserRole } from '@/common/enums/user-role.enum'

export class UpdateUserRoleDto {
	@IsEnum(UserRole, { message: 'Неверная роль пользователя' })
	@IsNotEmpty({ message: 'Роль обязательна' })
	role: UserRole
}
