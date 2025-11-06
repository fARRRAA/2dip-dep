'use client'

import { useQuery } from '@tanstack/react-query'
import { Users, Video, Flag, TrendingUp, Eye, Heart, MessageSquare } from 'lucide-react'
import { adminService } from '@/services/admin.service'
import { reportService } from '@/services/report.service'
import { VideoAccessStatus, UserRole } from '@/types/admin.types'
import { ReportStatus } from '@/types/report.types'

export function AdminDashboard() {
	const { data: usersData } = useQuery({
		queryKey: ['admin-users-stats'],
		queryFn: () => adminService.getAllUsers(1, 10000), // Увеличиваем лимит до 100
		select: (response) => response.data // Извлекаем data из ответа axios
	})

	const { data: videosData } = useQuery({
		queryKey: ['admin-videos-stats'],
		queryFn: () => adminService.getAllVideos(1, 10000), // Увеличиваем лимит до 100
		select: (response) => {
			return response.data // Извлекаем data из ответа axios
		}
	})

	const { data: reportsData } = useQuery({
		queryKey: ['admin-reports-stats'],
		queryFn: () => reportService.getAllReports(1, 10000),
		select: (response) => {
			return response.data // Извлекаем data из ответа axios
		}
	})

	const stats = [
		{
			title: 'Всего пользователей',
			value: usersData?.total || 0,
			icon: Users,
			color: 'text-blue-400',
			bgColor: 'bg-gradient-to-br from-blue-500/20 to-blue-400/10',
			borderColor: 'border-blue-500/30',
			gradientBg: 'bg-gradient-to-br from-blue-500/30 to-blue-400/20'
		},
		{
			title: 'Всего видео',
			value: videosData?.total || 0,
			icon: Video,
			color: 'text-green-400',
			bgColor: 'bg-gradient-to-br from-green-500/20 to-green-400/10',
			borderColor: 'border-green-500/30',
			gradientBg: 'bg-gradient-to-br from-green-500/30 to-green-400/20'
		},
		{
			title: 'Активных жалоб',
			value: (() => {
				const activeReports = reportsData?.reports?.filter(report => {
					return report.status === 'PENDING'
				}) || []
				return activeReports.length
			})(),
			icon: Flag,
			color: 'text-red-400',
			bgColor: 'bg-gradient-to-br from-red-500/20 to-red-400/10',
			borderColor: 'border-red-500/30',
			gradientBg: 'bg-gradient-to-br from-red-500/30 to-red-400/20'
		},
		{
			title: 'Общие просмотры',
			value: videosData?.videos.reduce((sum, video) => sum + video.viewsCount, 0) || 0,
			icon: Eye,
			color: 'text-purple-400',
			bgColor: 'bg-gradient-to-br from-purple-500/20 to-purple-400/10',
			borderColor: 'border-purple-500/30',
			gradientBg: 'bg-gradient-to-br from-purple-500/30 to-purple-400/20'
		}
	]

	return (
		<div className="space-y-4 sm:space-y-6">
			<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
				{stats.map((stat, index) => {
					const Icon = stat.icon
					return (
						<div
							key={index}
							className={`${stat.bgColor} ${stat.borderColor} border rounded-lg p-4 sm:p-6 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
						>
							<div className="flex items-center justify-between">
								<div>
									<p className="text-[var(--text-secondary)] text-xs sm:text-sm font-medium">{stat.title}</p>
									<p className={`text-xl sm:text-2xl font-bold ${stat.color} mt-1 drop-shadow-lg`}>
										{stat.value.toLocaleString('ru-RU')}
									</p>
								</div>
								<div className={`${stat.gradientBg} p-2 sm:p-3 rounded-lg shadow-md`}>
									<Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color} drop-shadow-md`} />
								</div>
							</div>
						</div>
					)
				})}
			</div>

			{/* Быстрые действия */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
				<div className="bg-[var(--bg-tertiary)] rounded-lg p-4 sm:p-6">
					<h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-3 sm:mb-4">Быстрые действия</h3>
					<div className="space-y-2 sm:space-y-3">
						<a
							href="/admin/users"
							className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gradient-to-r from-blue-500/20 to-blue-400/10 rounded-lg hover:from-blue-500/30 hover:to-blue-400/20 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg backdrop-blur-sm border border-blue-500/20"
						>
							<Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 drop-shadow-md" />
							<span className="text-[var(--text-primary)] text-sm sm:text-base font-medium">Управление пользователями</span>
						</a>
						<a
							href="/admin/videos"
							className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gradient-to-r from-green-500/20 to-green-400/10 rounded-lg hover:from-green-500/30 hover:to-green-400/20 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg backdrop-blur-sm border border-green-500/20"
						>
							<Video className="w-4 h-4 sm:w-5 sm:h-5 text-green-400 drop-shadow-md" />
							<span className="text-[var(--text-primary)] text-sm sm:text-base font-medium">Управление видео</span>
						</a>
						<a
							href="/admin/reports"
							className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gradient-to-r from-red-500/20 to-red-400/10 rounded-lg hover:from-red-500/30 hover:to-red-400/20 transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg backdrop-blur-sm border border-red-500/20"
						>
							<Flag className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 drop-shadow-md" />
							<span className="text-[var(--text-primary)] text-sm sm:text-base font-medium">Обработка жалоб</span>
						</a>
					</div>
				</div>

				<div className="bg-[var(--bg-tertiary)] rounded-lg p-4 sm:p-6">
					<h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-3 sm:mb-4">Последние активности</h3>
					<div className="space-y-2 sm:space-y-3">
						{videosData?.videos.slice(0, 3).map((video) => (
								<div key={video.id} className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-[var(--bg-secondary)] rounded-lg">
									<div className="w-8 h-8 sm:w-10 sm:h-10 bg-[var(--bg-tertiary)] rounded-lg flex items-center justify-center">
										<Video className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--text-secondary)]" />
								</div>
								<div className="flex-1 min-w-0">
											<p className="text-[var(--text-primary)] text-xs sm:text-sm font-medium line-clamp-1">{video.title}</p>
											<p className="text-[var(--text-secondary)] text-xs">
										{video.channel.name} • {new Date(video.createdAt).toLocaleDateString('ru-RU')}
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Системная информация */}
			<div className="bg-[var(--bg-tertiary)] rounded-lg p-4 sm:p-6">
				<h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)] mb-3 sm:mb-4">Системная информация</h3>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
					<div className="text-center">
						<div className="text-xl sm:text-2xl font-bold text-blue-400">
							{usersData?.users?.filter(user => user.role === 'ADMIN').length || 0}
						</div>
						<div className="text-xs sm:text-sm text-[var(--text-secondary)]">Администраторов</div>
					</div>
					<div className="text-center">
						<div className="text-xl sm:text-2xl font-bold text-green-400">
							{usersData?.users?.filter(user => user.role === 'MODERATOR').length || 0}
						</div>
						<div className="text-xs sm:text-sm text-[var(--text-secondary)]">Модераторов</div>
					</div>
					<div className="text-center">
						<div className="text-xl sm:text-2xl font-bold text-purple-400">
							{(() => {
								const publicVideos = videosData?.videos?.filter(video => {
									console.log('Video accessStatus:', video.accessStatus, 'Type:', typeof video.accessStatus)
									return video.accessStatus === 'PUBLIC'
								}) || []
								console.log('Public videos count:', publicVideos.length)
								return publicVideos.length
							})()}
						</div>
						<div className="text-xs sm:text-sm text-[var(--text-secondary)]">Публичных видео</div>
					</div>
				</div>
			</div>
		</div>
	)
}
