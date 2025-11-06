'use client'

import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/hooks/useAuth'
import { videoService } from '@/services/video.service'
import { SingleVideo } from './SingleVideo'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { ErrorMessage } from '@/ui/ErrorMessage'

interface Props {
	publicId: string
}

export function VideoPageClient({ publicId }: Props) {
	const { user } = useAuth()

	const { data, isLoading, error } = useQuery({
		queryKey: ['video', publicId, user?.id],
		queryFn: () => videoService.byPublicId(publicId, user?.id),
		enabled: !!publicId
	})

	if (isLoading) {
		return (
			<div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<SkeletonLoader count={1} className='h-64 sm:h-80 lg:h-96 rounded-md mb-6' />
				<div className='grid gap-8 lg:gap-16 grid-cols-1 lg:grid-cols-[3fr_.8fr]'>
					<div>
						<SkeletonLoader count={3} className='h-6 sm:h-8 rounded-md mb-4' />
					</div>
					<div>
						<SkeletonLoader count={4} className='h-24 sm:h-32 rounded-md mb-4' />
					</div>
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<ErrorMessage 
					title="Видео недоступно"
					message="Это видео недоступно для просмотра. Возможно, оно приватное или было удалено."
				/>
			</div>
		)
	}

	if (!data?.data) {
		return (
			<div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
				<ErrorMessage 
					title="Видео не найдено"
					message="Запрашиваемое видео не существует."
				/>
			</div>
		)
	}

	return <SingleVideo video={data.data} />
}
