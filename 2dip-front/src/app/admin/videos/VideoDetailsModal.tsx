'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { X, Play, Eye, Heart, MessageSquare, Flag, Globe, Lock, Link, User, Calendar } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { adminService } from '@/services/admin.service'
import { VideoAccessStatus, VIDEO_ACCESS_STATUSES, type IAdminVideo, type IUpdateVideoDto } from '@/types/admin.types'

interface Props {
	video: IAdminVideo
	onClose: () => void
	onUpdate: () => void
}

export function VideoDetailsModal({ video, onClose, onUpdate }: Props) {
	const [title, setTitle] = useState(video.title)
	const [description, setDescription] = useState(video.description)
	const [accessStatus, setAccessStatus] = useState<VideoAccessStatus>(video.accessStatus)
	const [isPublic, setIsPublic] = useState(video.isPublic)

	const { mutate: updateVideo, isPending } = useMutation({
		mutationFn: (dto: IUpdateVideoDto) => adminService.updateVideo(video.id, dto),
		onSuccess: () => {
			toast.success('Видео обновлено')
			onUpdate()
			onClose()
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при обновлении видео')
		}
	})

	const handleUpdate = () => {
		const dto: IUpdateVideoDto = {
			title: title.trim(),
			description: description.trim(),
			accessStatus,
			isPublic
		}

		updateVideo(dto)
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

	return (
		<div className="fixed inset-0 bg-[var(--bg-primary)]/50 flex items-center justify-center z-50 p-4">
			<div className="bg-[var(--bg-tertiary)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
				{/* Header */}
				<div className="flex items-center justify-between p-6 border-b border-[var(--border-primary)]">
					<h2 className="text-xl font-semibold text-[var(--text-primary)]">Детали видео</h2>
					<button
						onClick={onClose}
						className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
					>
						<X size={24} />
					</button>
				</div>

				{/* Content */}
				<div className="p-6 space-y-6">
					{/* Превью и основная информация */}
					<div className="grid grid-cols-2 gap-6">
						<div>
							<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Превью видео</h3>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
								{video.thumbnailUrl ? (
									<img
										src={video.thumbnailUrl}
										alt={video.title}
										className="w-full h-48 object-cover rounded-lg mb-3"
									/>
								) : (
									<div className="w-full h-48 bg-[var(--bg-tertiary)] rounded-lg flex items-center justify-center mb-3">
										<Play className="w-16 h-16 text-[var(--text-tertiary)]" />
									</div>
								)}
								<div className="text-sm text-[var(--text-tertiary)]">
									<p>Файл: {video.videoFileName}</p>
									<p>Разрешение: {video.maxResolution}</p>
									<p>ID: {video.publicId}</p>
								</div>
							</div>
						</div>

						<div>
							<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Информация о канале</h3>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
								<div className="flex items-center gap-3 mb-3">
									{video.channel.avatarUrl ? (
										<img
											src={video.channel.avatarUrl}
											alt={video.channel.name}
											className="w-12 h-12 rounded-full object-cover"
										/>
									) : (
										<div className="w-12 h-12 bg-[var(--bg-tertiary)] rounded-full flex items-center justify-center">
											<User className="w-6 h-6 text-[var(--text-tertiary)]" />
										</div>
									)}
									<div>
										<h4 className="text-[var(--text-primary)] font-medium">{video.channel.name}</h4>
										<p className="text-[var(--text-tertiary)] text-sm">@{video.channel.slug}</p>
									</div>
								</div>
								<div className="text-sm text-[var(--text-tertiary)]">
									<p>Email: {video.channel.user.email}</p>
									<p>Имя: {video.channel.user.name || 'Не указано'}</p>
								</div>
							</div>
						</div>
					</div>

					{/* Редактирование */}
					<div>
						<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Редактирование</h3>
						<div className="space-y-4">
							<div>
								<label className="block text-[var(--text-tertiary)] text-sm mb-2">Название</label>
								<input
									type="text"
									value={title}
									onChange={(e) => setTitle(e.target.value)}
									className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
								/>
							</div>
							<div>
								<label className="block text-[var(--text-tertiary)] text-sm mb-2">Описание</label>
								<textarea
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									className="w-full h-24 p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] resize-none focus:outline-none focus:border-[var(--border-secondary)]"
								/>
							</div>
							<div className="grid grid-cols-2 gap-4 ">
								<div>
									<label className="block text-[var(--text-tertiary)] text-sm mb-2">Статус доступа</label>
									<select
										value={accessStatus}
										onChange={(e) => setAccessStatus(e.target.value as VideoAccessStatus)}
										className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
									>
										<option value={VideoAccessStatus.PUBLIC}>Публичное</option>
										<option value={VideoAccessStatus.UNLISTED}>По ссылке</option>
										<option value={VideoAccessStatus.PRIVATE}>Приватное</option>
									</select>
								</div>
								<div>
									<label className="block text-[var(--text-tertiary)] text-sm mb-2">Видимость</label>
									<select
										value={isPublic ? 'true' : 'false'}
										onChange={(e) => setIsPublic(e.target.value === 'true')}
										className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
									>
										<option value="true">Публичное</option>
										<option value="false">Непубличное</option>
									</select>
								</div>
							</div>
						</div>
					</div>

					{/* Статистика */}
					<div>
						<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Статистика</h3>
						<div className="grid grid-cols-4 gap-4">
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Eye className="w-8 h-8 text-blue-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-[var(--text-primary)]">{video.viewsCount.toLocaleString('ru-RU')}</div>
								<div className="text-sm text-[var(--text-tertiary)]">Просмотров</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-[var(--text-primary)]">{video._count.likes}</div>
								<div className="text-sm text-[var(--text-tertiary)]">Лайков</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<MessageSquare className="w-8 h-8 text-green-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-[var(--text-primary)]">{video._count.comments}</div>
								<div className="text-sm text-[var(--text-tertiary)]">Комментариев</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Flag className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-[var(--text-primary)]">{video._count.reports}</div>
								<div className="text-sm text-[var(--text-tertiary)]">Жалоб</div>
							</div>
						</div>
					</div>

					{/* Теги */}
					{video.tags.length > 0 && (
						<div>
							<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Теги</h3>
							<div className="flex flex-wrap gap-2">
								{video.tags.map((tag) => (
									<span
										key={tag.id}
										className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-sm"
									>
										{tag.name}
									</span>
								))}
							</div>
						</div>
					)}

					{/* Дополнительная информация */}
					<div>
						<h3 className="text-lg font-medium text-[var(--text-primary)] mb-4">Дополнительная информация</h3>
						<div className="bg-[var(--bg-secondary)] rounded-lg p-4 space-y-2">
							<div className="flex items-center gap-2 text-sm">
								<Calendar className="w-4 h-4 text-[var(--text-tertiary)]" />
								<span className="text-[var(--text-tertiary)]">Дата создания:</span>
								<span className="text-[var(--text-primary)]">{new Date(video.createdAt).toLocaleString('ru-RU')}</span>
							</div>
							<div className="flex items-center gap-2 text-sm">
								<Calendar className="w-4 h-4 text-[var(--text-tertiary)]" />
								<span className="text-[var(--text-tertiary)]">Последнее обновление:</span>
								<span className="text-[var(--text-primary)]">{new Date(video.updatedAt).toLocaleString('ru-RU')}</span>
							</div>
							<div className="flex items-center gap-2 text-sm">
								{getStatusIcon(video.accessStatus)}
								<span className="text-[var(--text-tertiary)]">Текущий статус:</span>
								<span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(video.accessStatus)}`}>
									{VIDEO_ACCESS_STATUSES[video.accessStatus]}
								</span>
							</div>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="flex items-center justify-end gap-3 p-6 border-t border-[var(--border-primary)]">
					<button
						onClick={onClose}
						className="px-4 py-2 border border-[var(--border-primary)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Отмена
					</button>
					<button
						onClick={handleUpdate}
						disabled={isPending}
						className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{isPending ? 'Сохранение...' : 'Сохранить'}
					</button>
				</div>
			</div>
		</div>
	)
}
