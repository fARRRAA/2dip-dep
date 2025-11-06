import { PrismaService } from '@/prisma.service'
import { Injectable } from '@nestjs/common'
import { hash } from 'argon2'

@Injectable()
export class AdminSeederService {
	constructor(private readonly prisma: PrismaService) {}

	async createFirstAdmin() {
		const adminEmail = 'admin@example.com'
		const adminPassword = 'admin123'

		// Проверяем, есть ли уже админ
		const existingAdmin = await this.prisma.user.findFirst({
			where: {
				email: adminEmail
			}
		})

		if (existingAdmin) {
			console.log('Админ уже существует:', existingAdmin.email)
			return existingAdmin
		}

		// Создаем первого админа
		const admin = await this.prisma.user.create({
			data: {
				name: 'Администратор',
				email: adminEmail,
				password: await hash(adminPassword),
				role: 'ADMIN', // Используем строковое значение
				channel: {
					create: {
						slug: 'admin-channel',
						description: 'Канал администратора',
						isVerified: true
					}
				}
			},
			include: {
				channel: true
			}
		})

		console.log('Первый админ создан:')
		console.log('Email:', admin.email)
		console.log('Пароль:', adminPassword)
		console.log('Роль:', admin.role)

		return admin
	}
}
