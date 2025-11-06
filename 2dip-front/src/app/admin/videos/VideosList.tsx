'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Edit, Trash2, Eye, Play, MessageSquare, Heart, Flag, Globe, Lock, Link } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { adminService } from '@/services/admin.service'
import { VideoAccessStatus, VIDEO_ACCESS_STATUSES, type IAdminVideo, type IUpdateVideoDto } from '@/types/admin.types'
import { VideoDetailsModal } from './VideoDetailsModal'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export function VideosList() {
	const [page, setPage] = useState(1)
	const [search, setSearch] = useState('')
	const [searchQuery, setSearchQuery] = useState('') // Отдельное состояние для поискового запроса
	const [status, setStatus] = useState<VideoAccessStatus | ''>('')
	const [selectedVideo, setSelectedVideo] = useState<IAdminVideo | null>(null)

	const queryClient = useQueryClient()

	const { data, isLoading } = useQuery({
		queryKey: ['admin-videos', page, searchQuery, status],
		queryFn: () => adminService.getAllVideos(page, 10, searchQuery || undefined, status || undefined),
		select: (response) => response.data // Извлекаем data из ответа axios
	})

	const { mutate: deleteVideo } = useMutation({
		mutationFn: (id: string) => adminService.deleteVideo(id),
		onSuccess: () => {
			toast.success('Видео удалено')
			queryClient.invalidateQueries({ queryKey: ['admin-videos'] })
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при удалении видео')
		}
	})

	const handleSearch = () => {
		setSearchQuery(search)
		setPage(1)
	}

	const handleClearSearch = () => {
		setSearch('')
		setSearchQuery('')
		setPage(1)
	}

	const handleStatusChange = (newStatus: VideoAccessStatus | '') => {
		setStatus(newStatus)
		setPage(1)
	}

	const getStatusIcon = (status: VideoAccessStatus) => {
		switch (status) {
			case VideoAccessStatus.PUBLIC:
				return <Globe className="w-4 h-4 text-green-500" />
			case VideoAccessStatus.UNLISTED:
				return <Link className="w-4 h-4 text-yellow-500" />
			case VideoAccessStatus.PRIVATE:
				return <Lock className="w-4 h-4 text-red-500" />
			default:
				return null
		}
	}

	const getStatusColor = (status: VideoAccessStatus) => {
		switch (status) {
			case VideoAccessStatus.PUBLIC:
				return 'bg-green-500/20 text-green-400 border-green-500/30'
			case VideoAccessStatus.UNLISTED:
				return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
			case VideoAccessStatus.PRIVATE:
				return 'bg-red-500/20 text-red-400 border-red-500/30'
			default:
				return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
		}
	}

	if (isLoading) {
		return <SkeletonLoader className="h-96 rounded-md" />
	}

	return (
		<div className="space-y-4 sm:space-y-6">
			{/* Фильтры */}
			<div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
				<div className="relative flex-1">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)] w-4 h-4" />
					<input
						type="text"
						placeholder="Поиск по названию или описанию..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
							className="w-full pl-10 pr-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--border-secondary)] text-sm sm:text-base"
					/>
				</div>
				<div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
					<button
						onClick={handleSearch}
								className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm sm:text-base whitespace-nowrap"
					>
						Поиск
					</button>
					{searchQuery && (
						<button
							onClick={handleClearSearch}
									className="px-3 sm:px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors text-sm sm:text-base whitespace-nowrap"
						>
							Очистить
						</button>
					)}
					
					<select
						value={status}
						onChange={(e) => handleStatusChange(e.target.value as VideoAccessStatus | '')}
										className="px-3 sm:px-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)] text-sm sm:text-base"
					>
						<option value="">Все статусы</option>
						<option value={VideoAccessStatus.PUBLIC}>Публичные</option>
						<option value={VideoAccessStatus.UNLISTED}>По ссылке</option>
						<option value={VideoAccessStatus.PRIVATE}>Приватные</option>
					</select>
				</div>
			</div>

			{/* Список видео */}
				<div className="bg-[var(--bg-tertiary)] rounded-lg overflow-hidden">
				{!data?.videos || data.videos.length === 0 ? (
						<div className="p-8 text-center text-[var(--text-secondary)]">
						Видео не найдены
					</div>
				) : (
							<div className="divide-y divide-[var(--border-primary)]">
						{data.videos.map((video) => (
								<div key={video.id} className="p-4 sm:p-6 transition-colors hover:bg-[var(--bg-secondary)]">
								<div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
									{/* Превью видео */}
										<div className="w-full sm:w-32 h-32 sm:h-20 bg-[var(--bg-secondary)] rounded-lg flex-shrink-0 overflow-hidden">
										{video.thumbnailUrl ? (
											<img
												src={video.thumbnailUrl}
												alt={video.title}
												className="w-full h-full object-cover"
											/>
										) : (
											<div className="w-full h-full flex items-center justify-center">
														<Play className="w-8 h-8 text-[var(--text-secondary)]" />
											</div>
										)}
									</div>

									{/* Информация о видео */}
									<div className="flex-1 w-full">
										<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 gap-2">
											<div className="flex-1">
															<h3 className="text-[var(--text-primary)] font-medium mb-1 line-clamp-2 text-sm sm:text-base">
													{video.title}
												</h3>
												<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
													<span className={`px-2 py-1 rounded-full text-xs border flex items-center gap-1 w-fit ${getStatusColor(video.accessStatus)}`}>
														{getStatusIcon(video.accessStatus)}
														<span>{VIDEO_ACCESS_STATUSES[video.accessStatus]}</span>
													</span>
																<span className="text-xs sm:text-sm text-[var(--text-secondary)]">
														{video.isPublic ? 'Публичное' : 'Непубличное'}
													</span>
												</div>
											</div>
										</div>

																	<p className="text-[var(--text-secondary)] text-xs sm:text-sm mb-3 line-clamp-2">
											{video.description}
										</p>

																		<div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-[var(--text-tertiary)]">
											<div className="flex items-center gap-1">
												<Eye className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
												<span className="hidden sm:inline">{video.viewsCount.toLocaleString('ru-RU')} просмотров</span>
												<span className="sm:hidden">{video.viewsCount.toLocaleString('ru-RU')}</span>
											</div>
											<div className="flex items-center gap-1">
												<Heart className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
												{video._count.likes} лайков
											</div>
											<div className="flex items-center gap-1">
												<MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
												<span className="hidden sm:inline">{video._count.comments} комментариев</span>
												<span className="sm:hidden">{video._count.comments} комм.</span>
											</div>
											<div className="flex items-center gap-1">
												<Flag className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
												{video._count.reports} жалоб
											</div>
										</div>

										<div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs text-text-tertiary">
											<span className="hidden sm:inline">Канал: {video.channel.name}</span>
											<span className="sm:hidden">{video.channel.name}</span>
											<span className="hidden sm:inline">ID: {video.publicId}</span>
											<span className="sm:hidden">{video.publicId}</span>
											<span>{new Date(video.createdAt).toLocaleDateString('ru-RU')}</span>
										</div>
									</div>

									{/* Действия */}
									<div className="flex items-center gap-1 sm:gap-2 self-start sm:self-center">
										<button
											onClick={() => setSelectedVideo(video)}
											className="p-1.5 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
											title="Редактировать"
										>
											<Edit size={14} className="sm:w-4 sm:h-4" />
										</button>
										<button
											onClick={() => {
												if (confirm('Вы уверены, что хотите удалить это видео?')) {
													deleteVideo(video.id)
												}
											}}
											className="p-1.5 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
											title="Удалить"
										>
											<Trash2 size={14} className="sm:w-4 sm:h-4" />
										</button>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Пагинация */}
			{data && data.totalPages > 1 && (
				<div className="flex justify-center gap-2">
					<button
						onClick={() => setPage(page - 1)}
						disabled={page === 1}
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Назад
					</button>
					
					<span className="px-3 py-2 text-[var(--text-tertiary)]">
						{page} из {data.totalPages}
					</span>
					
					<button
						onClick={() => setPage(page + 1)}
						disabled={page === data.totalPages}
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Вперед
					</button>
				</div>
			)}

			{/* Модальное окно с деталями видео */}
			{selectedVideo && (
				<VideoDetailsModal
					video={selectedVideo}
					onClose={() => setSelectedVideo(null)}
					onUpdate={() => queryClient.invalidateQueries({ queryKey: ['admin-videos'] })}
				/>
			)}
		</div>
	)
}
