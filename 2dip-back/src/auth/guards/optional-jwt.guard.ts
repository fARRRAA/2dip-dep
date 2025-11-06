import { Injectable, ExecutionContext } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
	canActivate(context: ExecutionContext) {
		// Всегда разрешаем доступ, но пытаемся извлечь пользователя если токен есть
		const result = super.canActivate(context)
		
		// Если результат - Promise, обрабатываем ошибки
		if (result instanceof Promise) {
			return result.catch(() => {
				// Если токен недействителен или отсутствует, просто продолжаем без пользователя
				return true
			})
		}
		
		// Если результат - boolean, возвращаем как есть
		return result
	}

	handleRequest(err: any, user: any) {
		// Возвращаем пользователя если он есть, иначе null
		return user || null
	}
}
