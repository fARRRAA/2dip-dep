import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { type SubmitHandler, type UseFormReturn } from 'react-hook-form'

import { Button } from '@/ui/button/Button'

import { STUDIO_PAGE } from '@/config/studio-page'
import { useAuth } from '@/hooks/useAuth'

import { VideoForm } from './VideoForm'
import { studioVideoService } from '@/services/studio/studio-video.service'
import type { IVideoFormData } from '@/types/studio-video.types'

interface Props {
	form: UseFormReturn<IVideoFormData, any, any>
	isReadyToPublish: boolean
}

export function CreateVideoForm({ form, isReadyToPublish }: Props) {
	const router = useRouter()
	const { user, isLoggedIn, accessToken } = useAuth()

	const { mutate, isPending } = useMutation({
		mutationKey: ['create a video'],
		mutationFn: (data: IVideoFormData) => studioVideoService.create(data),
		async onSuccess() {
			form.reset()
			const { toast } = await import('react-hot-toast')
			toast.success('Видео успешно создано!')
			router.push(STUDIO_PAGE.HOME)
		},
		async onError() {
			const { toast } = await import('react-hot-toast')
			toast.error('Ошибка при создании видео!')
		}
	})

	const onSubmit: SubmitHandler<IVideoFormData> = data => {
		if (!isLoggedIn || !accessToken) {
			console.error('Пользователь не авторизован')
			return
		}
		
		mutate(data)
	}

	return (
		<form onSubmit={form.handleSubmit(onSubmit)}>
			<VideoForm form={form} />
			<div className='text-center mt-8 sm:mt-10 relative z-0'>
				<Button
					type='submit'
					disabled={!isReadyToPublish}
					isLoading={isPending}
				>
					{isReadyToPublish ? 'Опубликовать' : 'Ожидание обработки...'}
				</Button>
			</div>
		</form>
	)
}