import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { PrismaService } from '@/prisma.service'
import { UserRole, VideoAccessStatus } from '@prisma/client'
import { hash } from 'argon2'

@Injectable()
export class AdminService {
	constructor(private readonly prisma: PrismaService) {}

	// Создание админа
	async createAdmin() {
		const adminEmail = 'admin@example.com'
		const adminPassword = 'admin123'

		// Проверяем, есть ли уже админ
		const existingAdmin = await this.prisma.user.findFirst({
			where: {
				email: adminEmail
			}
		})

		if (existingAdmin) {
			return {
				message: 'Админ уже существует',
				admin: {
					email: existingAdmin.email,
					role: existingAdmin.role
				}
			}
		}

		// Создаем первого админа
		const admin = await this.prisma.user.create({
			data: {
				name: 'Администратор',
				email: adminEmail,
				password: await hash(adminPassword),
				role: UserRole.ADMIN,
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

		return {
			message: 'Админ создан успешно',
			admin: {
				email: admin.email,
				password: adminPassword,
				role: admin.role
			}
		}
	}

	// Управление пользователями
	async getAllUsers(page: number = 1, limit: number = 10, search?: string) {
		const skip = (page - 1) * limit
		
		const where = search ? {
			OR: [
				{ name: { contains: search, mode: 'insensitive' as const } },
				{ email: { contains: search, mode: 'insensitive' as const } }
			]
		} : {}

		const [users, total] = await Promise.all([
			this.prisma.user.findMany({
				where,
				skip,
				take: limit,
				orderBy: { createdAt: 'desc' },
				include: {
					channel: {
						include: {
							subscribers: true,
							user: true
						}
					},
					_count: {
						select: {
							comments: true,
							likes: true,
							reportsAsReporter: true,
							reportsAsReported: true
						}
					}
				}
			}),
			this.prisma.user.count({ where })
		])

		return {
			users,
			total,
			page,
			limit,
			totalPages: Math.ceil(total / limit)
		}
	}

	async getUserById(id: string) {
		const user = await this.prisma.user.findUnique({
			where: { id },
			include: {
				channel: {
					include: {
						subscribers: true,
						user: true
					}
				},
				comments: {
					include: {
						video: {
							select: {
								id: true,
								publicId: true,
								title: true
							}
						}
					},
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				likes: {
					include: {
						video: {
							select: {
								id: true,
								publicId: true,
								title: true
							}
						}
					},
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				reportsAsReporter: {
					include: {
						reportedUser: {
							select: {
								id: true,
								name: true,
								email: true
							}
						},
						reportedVideo: {
							select: {
								id: true,
								publicId: true,
								title: true
							}
						}
					},
					orderBy: { createdAt: 'desc' }
				},
				reportsAsReported: {
					include: {
						reporter: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					},
					orderBy: { createdAt: 'desc' }
				},
				_count: {
					select: {
						comments: true,
						likes: true,
						reportsAsReporter: true,
						reportsAsReported: true
					}
				}
			}
		})

		if (!user) {
			throw new NotFoundException('User not found')
		}

		return user
	}

	async updateUser(id: string, updateData: any, adminId: string) {
		const user = await this.getUserById(id)

		// Проверяем, что админ не пытается изменить сам себя
		if (id === adminId && updateData.role) {
			throw new BadRequestException('You cannot change your own role')
		}

		// Валидация роли
		if (updateData.role && !Object.values(UserRole).includes(updateData.role)) {
			throw new BadRequestException('Invalid role')
		}

		return this.prisma.user.update({
			where: { id },
			data: {
				...updateData,
				updatedAt: new Date()
			},
			include: {
				channel: {
					include: {
						subscribers: true,
						user: true
					}
				}
			}
		})
	}

	async deleteUser(id: string) {
		const user = await this.getUserById(id)

		// Проверяем, что это не админ
		if (user.role === UserRole.ADMIN) {
			throw new BadRequestException('Cannot delete admin users')
		}

		return this.prisma.user.delete({
			where: { id }
		})
	}

	// Управление видео
	async getAllVideos(page: number = 1, limit: number = 10, search?: string, status?: string) {
		const skip = (page - 1) * limit
		
		const where: any = {}
		
		if (search) {
			where.OR = [
				{ title: { contains: search, mode: 'insensitive' as const } },
				{ description: { contains: search, mode: 'insensitive' as const } }
			]
		}

		if (status) {
			where.accessStatus = status
		}

		const [videos, total] = await Promise.all([
			this.prisma.video.findMany({
				where,
				skip,
				take: limit,
				orderBy: { createdAt: 'desc' },
				include: {
					channel: {
						include: {
							user: {
								select: {
									id: true,
									name: true,
									email: true
								}
							}
						}
					},
					tags: true,
					_count: {
						select: {
							likes: true,
							comments: true,
							reports: true
						}
					}
				}
			}),
			this.prisma.video.count({ where })
		])

		return {
			videos,
			total,
			page,
			limit,
			totalPages: Math.ceil(total / limit)
		}
	}

	async getVideoById(id: string) {
		const video = await this.prisma.video.findUnique({
			where: { id },
			include: {
				channel: {
					include: {
						user: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					}
				},
				tags: true,
				likes: {
					include: {
						user: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					},
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				comments: {
					include: {
						user: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					},
					orderBy: { createdAt: 'desc' },
					take: 10
				},
				reports: {
					include: {
						reporter: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					},
					orderBy: { createdAt: 'desc' }
				},
				_count: {
					select: {
						likes: true,
						comments: true,
						reports: true
					}
				}
			}
		})

		if (!video) {
			throw new NotFoundException('Video not found')
		}

		return video
	}

	async updateVideo(id: string, updateData: any, adminId: string) {
		const video = await this.getVideoById(id)

		// Валидация статуса доступа
		if (updateData.accessStatus && !Object.values(VideoAccessStatus).includes(updateData.accessStatus)) {
			throw new BadRequestException('Invalid access status')
		}

		return this.prisma.video.update({
			where: { id },
			data: {
				...updateData,
				updatedAt: new Date()
			},
			include: {
				channel: {
					include: {
						user: {
							select: {
								id: true,
								name: true,
								email: true
							}
						}
					}
				},
				tags: true
			}
		})
	}

	async deleteVideo(id: string) {
		const video = await this.getVideoById(id)

		return this.prisma.video.delete({
			where: { id }
		})
	}
}

