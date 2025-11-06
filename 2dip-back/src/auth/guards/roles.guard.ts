import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { UserRole } from '@/common/enums/user-role.enum'
import { ROLES_KEY } from '../decorators/roles.decorator'

@Injectable()
export class RolesGuard implements CanActivate {
	constructor(private reflector: Reflector) {}

	canActivate(context: ExecutionContext): boolean {
		const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
			context.getHandler(),
			context.getClass(),
		])
		
		console.log('RolesGuard - проверка доступа:', {
			requiredRoles,
			url: context.switchToHttp().getRequest().url
		})
		
		if (!requiredRoles) {
			console.log('RolesGuard - роли не требуются, доступ разрешен')
			return true
		}
		
		const { user } = context.switchToHttp().getRequest()
		
		console.log('RolesGuard - пользователь:', {
			user: user ? { id: user.id, email: user.email, role: user.role } : 'no user'
		})
		
		if (!user) {
			console.log('RolesGuard - пользователь не авторизован, доступ запрещен')
			throw new ForbiddenException('Пользователь не авторизован')
		}

		const hasRole = requiredRoles.some((role) => user.role === role)
		
		console.log('RolesGuard - проверка роли:', {
			userRole: user.role,
			requiredRoles,
			hasRole
		})
		
		if (!hasRole) {
			console.log('RolesGuard - недостаточно прав, доступ запрещен')
			throw new ForbiddenException('Недостаточно прав доступа')
		}
		
		console.log('RolesGuard - доступ разрешен')
		return true
	}
}
