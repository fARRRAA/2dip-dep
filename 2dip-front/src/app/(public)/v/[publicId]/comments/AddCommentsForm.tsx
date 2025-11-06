import { useMutation } from '@tanstack/react-query'
import { type SubmitHandler, useForm } from 'react-hook-form'

import { Textarea } from '@/ui/field/Textarea'

import { useAuth } from '@/hooks/useAuth'

import { commentService } from '@/services/comment.service'
import type { ICommentData } from '@/types/comment.types'

interface Props {
	videoId: string
	refetch: () => void
}

export function AddCommentsForm({ refetch, videoId }: Props) {
	const { isLoggedIn } = useAuth()

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
		clearErrors
	} = useForm<ICommentData>({
		mode: 'onChange'
	})

	const { mutate, isPending } = useMutation({
		mutationKey: ['create comment'],
		mutationFn: (data: ICommentData) => commentService.create(data),
		onSuccess: () => {
			refetch()
			reset()
		}
	})

	const onSubmit: SubmitHandler<ICommentData> = ({ text }) => {
		mutate({
			text,
			videoId
		})
	}

	if (!isLoggedIn) return null

	return (
		<div className='mb-6'>
			<div className='flex items-center gap-2 mb-4'>
				<h3 className='text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wide'>Комментарии</h3>
			</div>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className='bg-[var(--bg-secondary)]/30 backdrop-blur-sm   rounded-xl p-4 shadow-sm'
			>
				<div className='flex gap-3'>
					<div className='flex-1'>
						<Textarea
							registration={register('text', {
								required: 'Комментарий не может быть пустым',
								onChange: () => {
									// Очищаем ошибку когда пользователь начинает печатать
									if (errors.text) {
										clearErrors('text')
									}
								}
							})}
							placeholder='Напишите комментарий...'
							rows={2}
							wrapperClassName='mb-0'
							error={errors.text?.message}
								className='resize-none bg-transparent focus:border-[var(--primary)]/50 transition-colors'
							onBlur={() => {
								// Очищаем ошибку при потере фокуса (клик вне поля)
								if (errors.text) {
									clearErrors('text')
								}
							}}
						/>
					</div>
					<button
						className='bg-gradient-to-r from-primary to-primary-glow text-white active:scale-95 relative py-2 px-10 font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group self-start '
						disabled={isPending}
					>
						<span className="relative z-10">
							{isPending ? 'Загрузка...' : 'Отправить'}
						</span>
					</button>
				</div>
			</form>
		</div>
	)
}
