'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Search, Edit, Trash2, User, Mail, Calendar, Shield } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { adminService } from '@/services/admin.service'
import { UserRole, USER_ROLES, type IAdminUser, type IUpdateUserDto } from '@/types/admin.types'
import { UserDetailsModal } from './UserDetailsModal'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export function UsersList() {
	const [page, setPage] = useState(1)
	const [search, setSearch] = useState('')
	const [searchQuery, setSearchQuery] = useState('') // Отдельное состояние для поискового запроса
	const [selectedUser, setSelectedUser] = useState<IAdminUser | null>(null)

	const queryClient = useQueryClient()

	const { data, isLoading } = useQuery({
		queryKey: ['admin-users', page, searchQuery],
		queryFn: () => adminService.getAllUsers(page, 10, searchQuery || undefined),
		select: (response) => response.data // Извлекаем data из ответа axios
	})

	const { mutate: deleteUser } = useMutation({
		mutationFn: (id: string) => adminService.deleteUser(id),
		onSuccess: () => {
			toast.success('Пользователь удален')
			queryClient.invalidateQueries({ queryKey: ['admin-users'] })
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при удалении пользователя')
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

	const getRoleColor = (role: UserRole) => {
		switch (role) {
			case UserRole.ADMIN:
				return 'bg-red-500/20 text-red-400 border-red-500/30'
			case UserRole.MODERATOR:
				return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
			case UserRole.USER:
				return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
			default:
				return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
		}
	}

	if (isLoading) {
		return <SkeletonLoader className="h-96 rounded-md" />
	}

	return (
		<div className="space-y-4 sm:space-y-6">
			{/* Поиск */}
			<div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
				<div className="relative flex-1">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)] w-4 h-4" />
					<input
						type="text"
						placeholder="Поиск по имени или email..."
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
							className="w-full pl-10 pr-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--border-secondary)] text-sm sm:text-base"
					/>
				</div>
				<div className="flex gap-2">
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
				</div>
			</div>

			{/* Список пользователей */}
				<div className="bg-[var(--bg-tertiary)] rounded-lg overflow-hidden">
				{!data?.users || data.users.length === 0 ? (
						<div className="p-8 text-center text-[var(--text-secondary)]">
						Пользователи не найдены
					</div>
				) : (
							<div className="divide-y divide-[var(--border-primary)]">
						{data.users.map((user) => (
								<div key={user.id} className="p-4 sm:p-6 hover:bg-[var(--bg-secondary)] transition-colors">
								<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
									<div className="flex items-start sm:items-center gap-3 sm:gap-4">
										<div className="w-10 h-10 sm:w-12 sm:h-12 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center flex-shrink-0">
											{user.channel?.avatarUrl ? (
												<img
													src={user.channel.avatarUrl}
													alt={user.name || 'Пользователь'}
													className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
												/>
											) : (
												<User className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--text-secondary)]" />
											)}
										</div>

										{/* Информация о пользователе */}
										<div className="flex-1 min-w-0">
											<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2 sm:mb-1">
													<h3 className="text-[var(--text-primary)] font-medium text-sm sm:text-base truncate">
													{user.name || 'Без имени'}
												</h3>
												<span className={`px-2 py-1 rounded-full text-xs border flex-shrink-0 w-fit ${getRoleColor(user.role)}`}>
													{USER_ROLES[user.role]}
												</span>
											</div>
											
														<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-[var(--text-secondary)]">
												<div className="flex items-center gap-1">
													<Mail className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
													<span className="truncate">{user.email}</span>
												</div>
												<div className="flex items-center gap-1">
													<Calendar className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
													{new Date(user.createdAt).toLocaleDateString('ru-RU')}
												</div>
												{user.channel && (
													<div className="flex items-center gap-1">
														<Shield className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
														<span className="hidden sm:inline">{user.channel.subscribers.length} подписчиков</span>
														<span className="sm:hidden">{user.channel.subscribers.length}</span>
													</div>
												)}
											</div>

											{/* Статистика */}
															<div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs text-[var(--text-tertiary)]">
												<span>{user._count.comments} комм.</span>
												<span>{user._count.likes} лайков</span>
												<span className="hidden sm:inline">{user._count.reportsAsReporter} жалоб отправлено</span>
												<span className="hidden sm:inline">{user._count.reportsAsReported} жалоб получено</span>
												<span className="sm:hidden">{user._count.reportsAsReporter} отпр.</span>
												<span className="sm:hidden">{user._count.reportsAsReported} получ.</span>
											</div>
										</div>
									</div>

									{/* Действия */}
									<div className="flex items-center gap-1 sm:gap-2 self-start sm:self-center">
										<button
											onClick={() => setSelectedUser(user)}
																className="p-1.5 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
											title="Редактировать"
										>
											<Edit size={14} className="sm:w-4 sm:h-4" />
										</button>
										{user.role !== UserRole.ADMIN && (
											<button
												onClick={() => {
													if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
														deleteUser(user.id)
													}
												}}
																	className="p-1.5 sm:p-2 text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors"
												title="Удалить"
											>
												<Trash2 size={14} className="sm:w-4 sm:h-4" />
											</button>
										)}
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
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Назад
					</button>
					
					<span className="px-3 py-2 text-[var(--text-tertiary)]">
						{page} из {data.totalPages}
					</span>
					
					<button
						onClick={() => setPage(page + 1)}
						disabled={page === data.totalPages}
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Вперед
					</button>
				</div>
			)}

			{/* Модальное окно с деталями пользователя */}
			{selectedUser && (
				<UserDetailsModal
					user={selectedUser}
					onClose={() => setSelectedUser(null)}
					onUpdate={() => queryClient.invalidateQueries({ queryKey: ['admin-users'] })}
				/>
			)}
		</div>
	)
}
