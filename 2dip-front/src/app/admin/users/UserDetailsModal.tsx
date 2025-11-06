'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { X, User, Mail, Shield, Calendar, MessageSquare, Heart, Flag } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { adminService } from '@/services/admin.service'
import { UserRole, USER_ROLES, type IAdminUser, type IUpdateUserDto } from '@/types/admin.types'

interface Props {
	user: IAdminUser
	onClose: () => void
	onUpdate: () => void
}

export function UserDetailsModal({ user, onClose, onUpdate }: Props) {
	const [name, setName] = useState(user.name || '')
	const [email, setEmail] = useState(user.email)
	const [role, setRole] = useState<UserRole>(user.role)

	const { mutate: updateUser, isPending } = useMutation({
		mutationFn: (dto: IUpdateUserDto) => adminService.updateUser(user.id, dto),
		onSuccess: () => {
			toast.success('Пользователь обновлен')
			onUpdate()
			onClose()
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при обновлении пользователя')
		}
	})

	const handleUpdate = () => {
		const dto: IUpdateUserDto = {
			name: name.trim() || undefined,
			email: email.trim(),
			role
		}

		updateUser(dto)
	}

	const getRoleColor = (role: UserRole) => {
		switch (role) {
			case UserRole.ADMIN:
				return 'bg-[var(--primary)]/20 text-[var(--primary)] border-[var(--primary)]/30'
			case UserRole.MODERATOR:
				return 'bg-[var(--neon-blue)]/20 text-[var(--neon-blue)] border-[var(--neon-blue)]/30'
			case UserRole.USER:
				return 'bg-[var(--bg-tertiary)]/20 text-[var(--text-tertiary)] border-[var(--border-primary)]/30'
			default:
				return 'bg-[var(--bg-tertiary)]/20 text-[var(--text-tertiary)] border-[var(--border-primary)]/30'
		}
	}

	return (
			<div className="fixed inset-0 bg-[var(--bg-primary)]/50 flex items-center justify-center z-50 p-4">
				<div className="bg-[var(--bg-tertiary)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
				{/* Header */}
					<div className="flex items-center justify-between p-6 border-b border-[var(--border-primary)]">
						<h2 className="text-xl font-semibold text-[var(--text-primary)]">Детали пользователя</h2>
					<button
						onClick={onClose}
							className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
					>
						<X size={24} />
					</button>
				</div>

				{/* Content */}
				<div className="p-6 space-y-6">
					{/* Основная информация */}
					<div className="grid grid-cols-2 gap-6">
						<div>
							<h3 className="text-lg font-medium text-text-primary mb-4">Основная информация</h3>
							<div className="space-y-4">
								<div>
									<label className="block text-text-tertiary text-sm mb-2">Имя</label>
									<input
										type="text"
										value={name}
										onChange={(e) => setName(e.target.value)}
										className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
									/>
								</div>
								<div>
									<label className="block text-text-tertiary text-sm mb-2">Email</label>
									<input
										type="email"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
									/>
								</div>
								<div>
									<label className="block text-text-tertiary text-sm mb-2">Роль</label>
									<select
										value={role}
										onChange={(e) => setRole(e.target.value as UserRole)}
										className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
									>
										<option value={UserRole.USER}>Пользователь</option>
										<option value={UserRole.MODERATOR}>Модератор</option>
										<option value={UserRole.ADMIN}>Администратор</option>
									</select>
								</div>
							</div>
						</div>

						<div>
							<h3 className="text-lg font-medium text-text-primary mb-4">Информация о канале</h3>
							{user.channel ? (
								<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
									<div className="flex items-center gap-3 mb-3">
										{user.channel.avatarUrl ? (
											<img
												src={user.channel.avatarUrl}
												alt={user.channel.name}
												className="w-12 h-12 rounded-full object-cover"
											/>
										) : (
											<div className="w-12 h-12 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center">
												<User className="w-6 h-6 text-text-tertiary" />
											</div>
										)}
										<div>
											<h4 className="text-text-primary font-medium">{user.channel.name}</h4>
											<p className="text-text-tertiary text-sm">@{user.channel.slug}</p>
										</div>
									</div>
									<div className="text-sm text-text-tertiary">
										<p>Подписчиков: {user.channel.subscribers.length}</p>
										<p>Верифицирован: {user.channel.isVerified ? 'Да' : 'Нет'}</p>
									</div>
								</div>
							) : (
								<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center text-[var(--text-tertiary)]">
									Канал не создан
								</div>
							)}
						</div>
					</div>

					{/* Статистика */}
					<div>
						<h3 className="text-lg font-medium text-text-primary mb-4">Статистика</h3>
						<div className="grid grid-cols-4 gap-4">
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<MessageSquare className="w-8 h-8 text-blue-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-text-primary">{user._count.comments}</div>
								<div className="text-sm text-text-tertiary">Комментариев</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Heart className="w-8 h-8 text-red-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-text-primary">{user._count.likes}</div>
								<div className="text-sm text-text-tertiary">Лайков</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Flag className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-text-primary">{user._count.reportsAsReporter}</div>
								<div className="text-sm text-text-tertiary">Жалоб отправлено</div>
							</div>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4 text-center">
								<Flag className="w-8 h-8 text-orange-400 mx-auto mb-2" />
								<div className="text-2xl font-bold text-text-primary">{user._count.reportsAsReported}</div>
								<div className="text-sm text-text-tertiary">Жалоб получено</div>
							</div>
						</div>
					</div>

					{/* Дополнительная информация */}
					<div>
						<h3 className="text-lg font-medium text-text-primary mb-4">Дополнительная информация</h3>
						<div className="bg-[var(--bg-secondary)] rounded-lg p-4 space-y-2">
							<div className="flex items-center gap-2 text-sm">
								<Calendar className="w-4 h-4 text-text-tertiary" />
								<span className="text-text-tertiary">Дата регистрации:</span>
								<span className="text-white">{new Date(user.createdAt).toLocaleString('ru-RU')}</span>
							</div>
							<div className="flex items-center gap-2 text-sm">
								<Shield className="w-4 h-4 text-text-tertiary" />
								<span className="text-text-tertiary">Текущая роль:</span>
								<span className={`px-2 py-1 rounded-full text-xs border ${getRoleColor(user.role)}`}>
									{USER_ROLES[user.role]}
								</span>
							</div>
						</div>
					</div>
				</div>

				{/* Footer */}
				<div className="flex items-center justify-end gap-3 п-6 border-t border-border">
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
