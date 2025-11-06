import { AuthGuard } from '@nestjs/passport'
import { Injectable, ExecutionContext } from '@nestjs/common'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
	canActivate(context: ExecutionContext) {
		const request = context.switchToHttp().getRequest()
		const token = request.headers.authorization?.replace('Bearer ', '')
		
		console.log('JWT Guard - проверка токена:', {
			url: request.url,
			hasToken: !!token,
			token: token ? token.substring(0, 20) + '...' : 'none'
		})
		
		return super.canActivate(context)
	}

	handleRequest(err: any, user: any, info: any) {
		console.log('JWT Guard - результат:', {
			error: err ? err.message : 'none',
			user: user ? { id: user.id, email: user.email, role: user.role } : 'no user',
			info: info ? info.message : 'none'
		})
		
		if (err || !user) {
			throw err || new Error('Unauthorized')
		}
		
		return user
	}
}
