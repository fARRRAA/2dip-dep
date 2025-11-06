import { PrismaService } from '@/prisma.service'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { PassportStrategy } from '@nestjs/passport'
import { User } from '@prisma/client'
import { ExtractJwt, Strategy } from 'passport-jwt'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
	constructor(
		private readonly configService: ConfigService,
		private readonly prisma: PrismaService
	) {
		super({
			jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
			ignoreExpiration: true,
			secretOrKey: configService.get('JWT_SECRET')
		})
	}

	async validate({ id, role }: Pick<User, 'id'> & { role?: string }) {
		console.log('JWT Strategy - validate:', { id, role })
		
		const user = await this.prisma.user.findUnique({
			where: { id },
			include: {
				channel: true
			}
		})
		
		console.log('JWT Strategy - найден пользователь:', user ? { id: user.id, email: user.email, role: user.role } : 'null')
		
		if (user) {
			return { ...user, role: user.role }
		}
		
		return null
	}
}
