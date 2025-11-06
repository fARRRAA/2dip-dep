'use client'

import { X } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useMutation } from '@tanstack/react-query'
import { AnimatePresence, m } from 'framer-motion'

import { useProfile } from '@/hooks/useProfile'
import { feedbackService } from '@/services/feedback.service'
import { Button } from '@/ui/button/Button'

interface Props {
	isOpen: boolean
	onClose: () => void
}

export function FeedbackModal({ isOpen, onClose }: Props) {
	const { profile } = useProfile()
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [message, setMessage] = useState('')

	// Автозаполнение при открытии модалки, если пользователь авторизован
	useEffect(() => {
		if (isOpen && profile) {
			setName(profile.name || '')
			setEmail(profile.email || '')
		} else if (isOpen && !profile) {
			setName('')
			setEmail('')
		}
	}, [isOpen, profile])

	const { mutate: sendFeedback, isPending } = useMutation({
		mutationFn: (data: { name: string; email: string; message: string }) =>
			feedbackService.sendFeedback(data),
		onSuccess: async () => {
			const { toast } = await import('react-hot-toast')
			toast.success('Отзыв успешно отправлен!')
			handleClose()
		},
		onError: async (error: any) => {
			const { toast } = await import('react-hot-toast')
			toast.error(error?.response?.data?.message || 'Ошибка при отправке отзыва')
		}
	})

	const handleClose = () => {
		setName(profile?.name || '')
		setEmail(profile?.email || '')
		setMessage('')
		onClose()
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		
		if (!name.trim() || !email.trim() || !message.trim()) {
			return
		}

		sendFeedback({ name: name.trim(), email: email.trim(), message: message.trim() })
	}

	if (!isOpen) return null

	return (
		<AnimatePresence>
			{isOpen && (
				<>
					{/* Overlay */}
					<m.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={handleClose}
						className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50'
					/>

					{/* Modal */}
					<div className='fixed inset-0 flex items-center justify-center z-50 p-4'>
						<m.div
							initial={{ opacity: 0, scale: 0.9 }}
							animate={{ opacity: 1, scale: 1 }}
							exit={{ opacity: 0, scale: 0.9 }}
							transition={{ duration: 0.2 }}
							onClick={e => e.stopPropagation()}
							className='relative w-full max-w-md bg-[var(--bg-secondary)] rounded-xl shadow-xl border border-[var(--border-primary)]'
						>
							{/* Header */}
							<div className='flex items-center justify-between p-4 sm:p-6 border-b border-[var(--border-primary)]'>
								<h2 className='text-lg sm:text-xl font-semibold text-[var(--text-primary)]'>
									Отправить отзыв
								</h2>
								<button
									onClick={handleClose}
									className='p-1 hover:bg-[var(--bg-tertiary)] rounded-lg transition-colors'
									aria-label='Закрыть'
								>
									<X size={20} className='text-[var(--text-secondary)]' />
								</button>
							</div>

							{/* Form */}
							<form onSubmit={handleSubmit} className='p-4 sm:p-6 space-y-4'>
								<div className='mb-4 group'>
									<label>
										<span className='block text-[var(--text-tertiary)] font-semibold mb-2 transition-colors duration-300 group-focus-within:text-[var(--neon-blue)]/80'>
											Имя: <span className='text-red-500'>*</span>
										</span>
										<div className="relative">
											<input
												type='text'
												value={name}
												onChange={e => setName(e.target.value)}
												placeholder='Введите ваше имя'
												required
												className='w-full px-3 py-2 border border-[var(--border-primary)] rounded-lg shadow-sm transition-all duration-300 focus:outline-none focus:ring-0 bg-[var(--bg-tertiary)] backdrop-blur-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--neon-blue)]/30 focus:shadow-[0_0_8px_rgba(0,212,255,0.15)]'
											/>
											<div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-blue)]/0 via-[var(--neon-purple)]/0 to-[var(--neon-pink)]/0 group-focus-within:from-[var(--neon-blue)]/5 group-focus-within:via-[var(--neon-purple)]/5 group-focus-within:to-[var(--neon-pink)]/5 rounded-lg blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10" />
										</div>
									</label>
								</div>

								<div className='mb-4 group'>
									<label>
										<span className='block text-[var(--text-tertiary)] font-semibold mb-2 transition-colors duration-300 group-focus-within:text-[var(--neon-blue)]/80'>
											Email: <span className='text-red-500'>*</span>
										</span>
										<div className="relative">
											<input
												type='email'
												value={email}
												onChange={e => setEmail(e.target.value)}
												placeholder='Введите ваш email'
												required
												className='w-full px-3 py-2 border border-[var(--border-primary)] rounded-lg shadow-sm transition-all duration-300 focus:outline-none focus:ring-0 bg-[var(--bg-tertiary)] backdrop-blur-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--neon-blue)]/30 focus:shadow-[0_0_8px_rgba(0,212,255,0.15)]'
											/>
											<div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-blue)]/0 via-[var(--neon-purple)]/0 to-[var(--neon-pink)]/0 group-focus-within:from-[var(--neon-blue)]/5 group-focus-within:via-[var(--neon-purple)]/5 group-focus-within:to-[var(--neon-pink)]/5 rounded-lg blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10" />
										</div>
									</label>
								</div>

								<div>
									<label className='block text-sm font-medium text-[var(--text-secondary)] mb-2'>
										Текст отзыва: <span className='text-red-500'>*</span>
									</label>
									<textarea
										value={message}
										onChange={e => setMessage(e.target.value)}
										placeholder='Опишите ваши впечатления, предложения или проблемы...'
										required
										rows={6}
										className='w-full px-3 py-2 bg-[var(--bg-tertiary)]  rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--neon-blue)] focus:border-transparent resize-none'
									/>
								</div>

								{/* Buttons */}
								<div className='flex gap-3 pt-2'>
									<Button
										type='button'
										variant='secondary'
										onClick={handleClose}
										className='flex-1'
										disabled={isPending}
									>
										Отмена
									</Button>
									<Button
										type='submit'
										className='flex-1'
										isLoading={isPending}
										disabled={!name.trim() || !email.trim() || !message.trim()}
									>
										Отправить
									</Button>
								</div>
							</form>
						</m.div>
					</div>
				</>
			)}
		</AnimatePresence>
	)
}

