import { useMutation } from '@tanstack/react-query'
import { AnimatePresence, m } from 'framer-motion'
import { Check, ListVideo, Plus, X } from 'lucide-react'
import { useState } from 'react'

import { useOutside } from '@/hooks/useOutside'
import { Button } from '@/ui/button/Button'

import { useUserPlaylists } from '@/app/my/playlists/useUserPlaylists'
import { playlistService } from '@/services/playlist.service'
import type { ISingleVideoResponse } from '@/types/video.types'

interface Props {
	video: ISingleVideoResponse
}

export function SaveToPlaylist({ video }: Props) {
	const { data, refetch: refetchPlaylists } = useUserPlaylists()
	const [showCreateForm, setShowCreateForm] = useState(false)
	const [newPlaylistTitle, setNewPlaylistTitle] = useState('')

	const { isShow, ref, setIsShow } = useOutside(false)

	const { mutate: togglePlaylist, isPending } = useMutation({
		mutationKey: ['toggle video'],
		mutationFn: (playlistId: string) => playlistService.toggleVideoInPlaylist(playlistId, video.id),
		async onSuccess() {
			const { toast } = await import('react-hot-toast')
			toast.success('Успешно изменено!', {
				id: 'playlist'
			})
			refetchPlaylists()
		}
	})

	const { mutate: createPlaylist, isPending: isCreating } = useMutation({
		mutationKey: ['create-playlist'],
		mutationFn: (title: string) => playlistService.createPlaylist({ title }),
		async onSuccess() {
			const { toast } = await import('react-hot-toast')
			toast.success('Плейлист создан!', {
				id: 'create-playlist'
			})
			refetchPlaylists()
			setNewPlaylistTitle('')
			setShowCreateForm(false)
		}
	})


	const handleCreatePlaylist = () => {
		if (newPlaylistTitle.trim()) {
			createPlaylist(newPlaylistTitle.trim())
		}
	}

	const handlePlaylistToggle = (playlistId: string) => {
		// Проверяем, есть ли видео уже в плейлисте
		const playlist = data?.data?.find(p => p.id === playlistId)
		const isVideoInPlaylist = playlist?.videos.some(v => v.id === video.id)
		
		if (isVideoInPlaylist) {
			// Если видео уже в плейлисте, убираем его
			togglePlaylist(playlistId)
		} else {
			// Если видео не в плейлисте, добавляем его
			togglePlaylist(playlistId)
		}
	}

	const handleClose = () => {
		setIsShow(false)
	}

	return (
		<div
			className='relative z-10'
			ref={ref}
		>
			<button
				onClick={() => setIsShow(!isShow)}
				className='flex items-center gap-1 transition-opacity opacity-80 hover:opacity-100'
			>
				<ListVideo size={20} />
				Сохранить
			</button>
			<AnimatePresence>
				{isShow && (
					<m.div
						initial={{ opacity: 0, y: 10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 10 }}
						transition={{ duration: 0.3 }}
					>
						<div className='bg-[var(--bg-tertiary)] rounded-lg absolute bottom-8 right-0 shadow w-80'>
							{/* Заголовок */}
						<div className="flex items-center justify-between p-4 border-b border-[var(--border-primary)]">
							<h2 className="text-lg font-semibold text-[var(--text-primary)]">Выберите плейлист</h2>
							<button
								onClick={handleClose}
								className="text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors"
							>
								<X size={20} />
							</button>
						</div>

							{/* Список плейлистов */}
							<div className="max-h-64 overflow-y-auto">
								{data?.data?.length ? (
									<div className="py-2">
										{data.data.map(playlist => (
												<div
													key={playlist.id}
													className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-secondary)]/30 transition-colors cursor-pointer"
													onClick={() => handlePlaylistToggle(playlist.id)}
												>
													<div className={`w-4 h-4 border-2 rounded flex items-center justify-center ${
														playlist.videos.some(v => v.id === video.id)
															? 'bg-[var(--text-primary)] border-[var(--text-primary)]'
															: 'border-[var(--text-tertiary)]'
													}`}>
														{playlist.videos.some(v => v.id === video.id) && (
															<Check size={10} className="text-[var(--bg-primary)]" />
														)}
													</div>
													<span className="text-[var(--text-primary)] text-sm flex-1">{playlist.title}</span>
													<div className="w-4 h-4 text-[var(--text-tertiary)]">
														<ListVideo size={16} />
													</div>
												</div>
										))}
									</div>
								) : (
									<div className="text-center py-8 px-4">
										<div className="w-12 h-12 bg-[var(--bg-secondary)]/50 rounded-full flex items-center justify-center mx-auto mb-3">
											<ListVideo className="w-6 h-6 text-[var(--text-tertiary)]" />
										</div>
										<p className="text-[var(--text-tertiary)] text-sm">У вас нет плейлистов</p>
									</div>
								)}
							</div>

							{/* Кнопка создания */}
						<div className="border-t border-[var(--border-primary)] p-4">
							<button
								onClick={() => setShowCreateForm(true)}
								className="w-full flex items-center justify-center gap-2 p-3 bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors"
							>
								<Plus size={16} className="text-[var(--text-primary)]" />
								<span className="text-[var(--text-primary)] font-medium">Новый</span>
							</button>
						</div>
						</div>
					</m.div>
				)}
			</AnimatePresence>

			{/* Модальное окно создания плейлиста */}
			{showCreateForm && (
					<div className="fixed inset-0 bg-[var(--bg-primary)]/50 backdrop-blur-sm flex items-center justify-center z-50">
						<m.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.9 }}
							transition={{ duration: 0.2 }}
							className="bg-[var(--bg-tertiary)] rounded-lg p-6 w-full max-w-sm mx-4"
						>
							<div className="flex items-center justify-between mb-4">
								<h3 className="text-lg font-semibold text-[var(--text-primary)]">Создать плейлист</h3>
								<button
									onClick={() => {
										setShowCreateForm(false)
										setNewPlaylistTitle('')
									}}
										className="text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors"
									>
										<X size={20} />
									</button>
							</div>

							<input
								type="text"
								value={newPlaylistTitle}
								onChange={(e) => setNewPlaylistTitle(e.target.value)}
								placeholder="Название плейлиста"
								className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary)] mb-4"
								autoFocus
							/>

						<div className="flex gap-3">
							<Button
								variant="primary"
								onClick={handleCreatePlaylist}
								isLoading={isCreating}
								disabled={!newPlaylistTitle.trim()}
								className="flex-1"
							>
								Создать
							</Button>
							<Button
								variant="secondary"
								onClick={() => {
									setShowCreateForm(false)
									setNewPlaylistTitle('')
								}}
								className="flex-1"
							>
								Отмена
							</Button>
						</div>
					</m.div>
				</div>
			)}
		</div>
	)
}
