'use client'

import { useMutation, useQuery } from '@tanstack/react-query'
import { History } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { Button } from '@/ui/button/Button'
import { HorizontalVideoItem } from '@/ui/video-item/HorizontalVideoItem'

import { watchHistoryService } from '@/services/watch-history.service'

export function HistoryPage() {
	const { data, isLoading, refetch } = useQuery({
		queryKey: ['watchHistory'],
		queryFn: () => watchHistoryService.getUserHistory()
	})

	const { mutate, isPending } = useMutation({
		mutationKey: ['clear history'],
		mutationFn: () => watchHistoryService.clearHistory(),
		onSuccess() {
			refetch()
		}
	})

	return (
		<section className='w-full max-w-4xl px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10'>
				<Heading
					isPageHeading
					Icon={History}
					className='mb-0'
				>
					История
				</Heading>
				<Button
					variant='secondary'
					isLoading={isPending}
					onClick={() => mutate()}
					
				>
					Очистить историю
				</Button>
			</div>
			<div>
				{isLoading ? (
					<SkeletonLoader
						count={3}
						className='h-28 rounded-md mb-6'
					/>
				) : data?.data?.length ? (
					data?.data?.map(history => (
						<HorizontalVideoItem
							key={history.video.id}
							video={history.video}
						/>
					))
				) : (
					<p>История не найдена!</p>
				)}
			</div>
		</section>
	)
}
