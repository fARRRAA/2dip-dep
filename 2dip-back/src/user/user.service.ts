import { PrismaService } from '@/prisma.service'
import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common'
import { hash } from 'argon2'
import { omit } from 'lodash'
import { UpdateUserDto } from './dto/update-user.dto'
import { UserRole } from '@/common/enums/user-role.enum'

@Injectable()
export class UserService {
	constructor(private readonly prisma: PrismaService) {}

	async byId(id: string) {
		const user = await this.prisma.user.findUnique({
			where: { id },
			include: {
				likes: {
					include: {
						video: {
							include: {
								channel: {
									include: {
										user: true
									}
								}
							}
						}
					}
				},
				channel: true,
				subscriptions: {
					include: {
						user: true,
						subscribers: true
					}
				}
			}
		})
		if (!user) throw new NotFoundException('User not found')

		return omit(user, ['password'])
	}

	async getProfile(id: string) {
		const user = await this.byId(id)

		const subscribedVideos = await this.prisma.video.findMany({
			where: {
				channel: {
					subscribers: {
						some: {
							id: id
						}
					}
				}
			},
			include: {
				channel: {
					include: {
						user: true
					}
				},
				likes: true
			},
			orderBy: {
				createdAt: 'desc'
			}
		})

		return {
			...user,
			subscribedVideos
		}
	}

	async updateProfile(
		id: string,
		{ channel, password, ...dto }: UpdateUserDto
	) {
		const user = await this.prisma.user.findUnique({
			where: { id },
			include: { channel: true }
		})
		if (!user) throw new NotFoundException('User not found')
		
		const isSameUser = await this.prisma.user.findUnique({
			where: { email: dto.email }
		})

		if (isSameUser && String(id) !== String(isSameUser.id))
			throw new BadRequestException('Email уже используется')

		// Проверяем уникальность slug канала
		if (channel?.slug) {
			const existingChannel = await this.prisma.channel.findUnique({
				where: { slug: channel.slug }
			})

			// Если slug уже существует и это не текущий канал пользователя
			if (existingChannel && existingChannel.userId !== id) {
				throw new BadRequestException('Slug уже используется')
			}
		}

		if (password) {
			const hashPassword = await hash(password)
			user.password = hashPassword
		}

		try {
			// Подготавливаем данные для обновления канала
			const channelData = channel ? {
				...(channel.slug && { slug: channel.slug }),
				...(channel.description !== undefined && { description: channel.description }),
				...(channel.avatarUrl !== undefined && { avatarUrl: channel.avatarUrl }),
				...(channel.bannerUrl !== undefined && { bannerUrl: channel.bannerUrl })
			} : undefined

			// Если канал существует, обновляем его отдельно
			if (user.channel && channelData && Object.keys(channelData).length > 0) {
				await this.prisma.channel.update({
					where: { userId: id },
					data: channelData
				})
			}

			// Подготавливаем данные для создания канала (если его нет)
			const createChannelData = !user.channel && channel && channel.slug ? {
				slug: channel.slug,
				description: channel.description || '',
				avatarUrl: channel.avatarUrl || '',
				bannerUrl: channel.bannerUrl || ''
			} : undefined

			const updatedUser = await this.prisma.user.update({
				where: { id },
				data: {
					...(password && { password: user.password }),
					...dto,
					channel: createChannelData ? {
						create: createChannelData
					} : undefined
				},
				include: {
					channel: true
				}
			})

			// Если канал был обновлён отдельно, получаем обновлённые данные
			if (user.channel && channelData && Object.keys(channelData).length > 0) {
				return this.prisma.user.findUnique({
					where: { id },
					include: {
						channel: true
					}
				})
			}

			return updatedUser
		} catch (error) {
			// Обрабатываем ошибки Prisma
			if (error.code === 'P2002') {
				throw new BadRequestException('Данные уже используются')
			}
			throw error
		}
	}

	async getCount() {
		return this.prisma.user.count()
	}

	async getAll(searchTerm?: string) {
		return this.prisma.user.findMany({
			where: searchTerm
				? {
						email: {
							contains: searchTerm,
							mode: 'insensitive'
						}
					}
				: {},
			select: {
				email: true,
				createdAt: true
			},
			orderBy: {
				createdAt: 'desc'
			}
		})
	}

	async delete(id: string) {
		return this.prisma.user.delete({
			where: { id }
		})
	}

	async toggleLike(videoId: string, userId: string) {
		const videoExists = await this.prisma.video.findUnique({
			where: { id: videoId }
		})

		if (!videoExists) {
			throw new Error('Видео не найдено')
		}

		const isLiked = await this.prisma.videoLike.findFirst({
			where: {
				userId: userId,
				videoId: videoId
			}
		})

		if (isLiked) {
			return this.prisma.videoLike.delete({
				where: {
					id: isLiked.id
				}
			})
		}

		return this.prisma.videoLike.create({
			data: {
				userId: userId,
				videoId: videoId
			}
		})
	}

	// Admin methods
	async getAllUsers(page = 1, limit = 10, searchTerm?: string) {
		const skip = (page - 1) * limit
		
		const users = await this.prisma.user.findMany({
			where: searchTerm
				? {
						OR: [
							{
								email: {
									contains: searchTerm,
									mode: 'insensitive'
								}
							},
							{
								name: {
									contains: searchTerm,
									mode: 'insensitive'
								}
							}
						]
					}
				: {},
			select: {
				id: true,
				name: true,
				email: true,
				role: true, 
				createdAt: true,
				updatedAt: true,
				channel: {
					select: {
						id: true,
						slug: true,
						isVerified: true
					}
				}
			},
			orderBy: {
				createdAt: 'desc'
			},
			skip,
			take: limit
		})

		const totalCount = await this.prisma.user.count({
			where: searchTerm
				? {
						OR: [
							{
								email: {
									contains: searchTerm,
									mode: 'insensitive'
								}
							},
							{
								name: {
									contains: searchTerm,
									mode: 'insensitive'
								}
							}
						]
					}
				: {}
		})

		return {
			users,
			page,
			limit,
			totalCount,
			totalPages: Math.ceil(totalCount / limit)
		}
	}

	async updateUserRole(userId: string, role: UserRole, adminId: string) {
		// Проверяем, что админ не может изменить роль самому себе
		if (userId === adminId) {
			throw new BadRequestException('Нельзя изменить роль самому себе')
		}

		const user = await this.prisma.user.findUnique({
			where: { id: userId }
		})

		if (!user) {
			throw new NotFoundException('Пользователь не найден')
		}

		return this.prisma.user.update({
			where: { id: userId },
			data: { role  },
			select: {
				id: true,
				name: true,
				email: true,
				role: true,
				updatedAt: true
			}
		})
	}

	async deleteUser(userId: string, adminId: string) {
		// Проверяем, что админ не может удалить сам себя
		if (userId === adminId) {
			throw new BadRequestException('Нельзя удалить самого себя')
		}

		const user = await this.prisma.user.findUnique({
			where: { id: userId }
		})

		if (!user) {
			throw new NotFoundException('Пользователь не найден')
		}

		return this.prisma.user.delete({
			where: { id: userId }
		})
	}

	async getUserStats() {
		const totalUsers = await this.prisma.user.count()
		const totalAdmins = await this.prisma.user.count({
			where: { role: UserRole.ADMIN }
		})
		const totalModerators = await this.prisma.user.count({
			where: { role: UserRole.MODERATOR }
		})
		const totalRegularUsers = await this.prisma.user.count({
			where: { role: UserRole.USER }
		})

		return {
			totalUsers,
			totalAdmins: 0, // Временно
			totalModerators: 0, // Временно
			totalRegularUsers: totalUsers // Временно
		}
	}
}
