import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common'
import { PrismaService } from '@/prisma.service'
import { CreateReportDto } from './dto/create-report.dto'
import { UpdateReportDto } from './dto/update-report.dto'
import { ReportType, ReportStatus } from '@prisma/client'

@Injectable()
export class ReportService {
	constructor(private readonly prisma: PrismaService) {}

	async createReport(userId: string, dto: CreateReportDto) {
		const { type, reason, description, reportedUserId, reportedVideoId } = dto

		// Валидация: должен быть указан либо пользователь, либо видео
		if (type === ReportType.USER && !reportedUserId) {
			throw new BadRequestException('User ID is required for user reports')
		}
		if (type === ReportType.VIDEO && !reportedVideoId) {
			throw new BadRequestException('Video ID is required for video reports')
		}

		// Проверяем, не жаловался ли уже этот пользователь на этот контент
		const existingReport = await this.prisma.report.findFirst({
			where: {
				reporterId: userId,
				...(type === ReportType.USER 
					? { reportedUserId } 
					: { reportedVideoId }
				)
			}
		})

		if (existingReport) {
			throw new BadRequestException('You have already reported this content')
		}

		// Проверяем существование пользователя/видео
		if (type === ReportType.USER) {
			const user = await this.prisma.user.findUnique({
				where: { id: reportedUserId }
			})
			if (!user) {
				throw new NotFoundException('User not found')
			}
		} else {
			const video = await this.prisma.video.findUnique({
				where: { id: reportedVideoId }
			})
			if (!video) {
				throw new NotFoundException('Video not found')
			}
		}

		return this.prisma.report.create({
			data: {
				type,
				reason,
				description,
				reporterId: userId,
				reportedUserId,
				reportedVideoId,
				status: ReportStatus.PENDING
			},
			include: {
				reporter: {
					select: {
						id: true,
						name: true,
						email: true
					}
				},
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
						title: true,
						thumbnailUrl: true
					}
				}
			}
		})
	}

	async getAllReports(page: number = 1, limit: number = 10, status?: ReportStatus) {
		const skip = (page - 1) * limit
		
		const where = status ? { status } : {}

		const [reports, total] = await Promise.all([
			this.prisma.report.findMany({
				where,
				skip,
				take: limit,
				orderBy: { createdAt: 'desc' },
				include: {
					reporter: {
						select: {
							id: true,
							name: true,
							email: true
						}
					},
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
							title: true,
							thumbnailUrl: true
						}
					},
					reviewedBy: {
						select: {
							id: true,
							name: true,
							email: true
						}
					}
				}
			}),
			this.prisma.report.count({ where })
		])

		return {
			reports,
			total,
			page,
			limit,
			totalPages: Math.ceil(total / limit)
		}
	}

	async getReportById(id: string) {
		const report = await this.prisma.report.findUnique({
			where: { id },
			include: {
				reporter: {
					select: {
						id: true,
						name: true,
						email: true
					}
				},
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
						title: true,
						thumbnailUrl: true
					}
				},
				reviewedBy: {
					select: {
						id: true,
						name: true,
						email: true
					}
				}
			}
		})

		if (!report) {
			throw new NotFoundException('Report not found')
		}

		return report
	}

	async updateReport(id: string, adminId: string, dto: UpdateReportDto) {
		const report = await this.getReportById(id)

		return this.prisma.report.update({
			where: { id },
			data: {
				...dto,
				reviewedById: adminId,
				reviewedAt: new Date()
			},
			include: {
				reporter: {
					select: {
						id: true,
						name: true,
						email: true
					}
				},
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
						title: true,
						thumbnailUrl: true
					}
				},
				reviewedBy: {
					select: {
						id: true,
						name: true,
						email: true
					}
				}
			}
		})
	}

	async deleteReport(id: string) {
		const report = await this.getReportById(id)
		
		return this.prisma.report.delete({
			where: { id }
		})
	}

	async getReportsByUser(userId: string) {
		return this.prisma.report.findMany({
			where: { reporterId: userId },
			orderBy: { createdAt: 'desc' },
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
						title: true,
						thumbnailUrl: true
					}
				}
			}
		})
	}
}






