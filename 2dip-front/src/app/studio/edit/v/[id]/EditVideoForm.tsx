'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'

import { Heading } from '@/ui/Heading'
import { Button } from '@/ui/button/Button'

import { STUDIO_PAGE } from '@/config/studio-page'

import { VideoForm } from '@/app/studio/upload/VideoForm'
import { studioVideoService } from '@/services/studio/studio-video.service'
import type { IVideoFormData } from '@/types/studio-video.types'
import { VideoAccessStatus } from '@/types/video.types'

export function EditVideoForm() {
	const { id } = useParams()
	const router = useRouter()

	const form = useForm<IVideoFormData>({
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			thumbnailUrl: '',
			videoFileName: '',
			tags: [],
			maxResolution: undefined,
			accessStatus: VideoAccessStatus.PUBLIC
		}
	})

	const { data, isLoading, isSuccess } = useQuery({
		queryKey: ['get studio video', id],
		queryFn: () => studioVideoService.byId(id as string)
	})

	useEffect(() => {
		if (!isSuccess) return

		const initialVideo = data.data

		form.reset({
			title: initialVideo.title,
			description: initialVideo.description,
			maxResolution: initialVideo.maxResolution,
			thumbnailUrl: initialVideo.thumbnailUrl,
			tags: initialVideo.tags.map(tag => tag.name),
			videoFileName: initialVideo.videoFileName,
			accessStatus: initialVideo.accessStatus
		})
	}, [form, isSuccess, data])

	const queryClient = useQueryClient()

	const { mutate, isPending } = useMutation({
		mutationKey: ['edit a video'],
		mutationFn: (data: IVideoFormData) => studioVideoService.update(id as string, data),
		async onSuccess() {
			queryClient.invalidateQueries({
				queryKey: ['studioVideoList']
			})
			const { toast } = await import('react-hot-toast')
			toast.success('Видео успешно обновлено!')
			router.push(STUDIO_PAGE.HOME)
		},
		async onError() {
			const { toast } = await import('react-hot-toast')
			toast.error('Ошибка при обновлении видео!')
		}
	})

	const onSubmit: SubmitHandler<IVideoFormData> = data => {
		mutate(data)
	}

	return (
		<div className='w-full max-w-6xl'>
			<Heading
				Icon={Edit}
				isPageHeading
				className='mb-7'
			>
				Редактировать видео
			</Heading>

			<form onSubmit={form.handleSubmit(onSubmit)}>
				<VideoForm
					form={form}
					isPending={isLoading || isPending}
				/>
				<div className='text-center mt-8'>
					<Button
						type='submit'
						isLoading={isPending}
					>
						Обновить
					</Button>
				</div>
			</form>
		</div>
	)
}
