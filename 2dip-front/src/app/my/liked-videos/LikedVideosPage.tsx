'use client'

import { Heart } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { HorizontalVideoItem } from '@/ui/video-item/HorizontalVideoItem'

import { useProfile } from '@/hooks/useProfile'

export function LikedVideosPage() {
	const { profile, isLoading } = useProfile()

	return (
		<section className='w-full max-w-4xl  px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col sm:flex-row sm:items-center gap-4 mb-10'>
				<Heading
					isPageHeading
					Icon={Heart}
					className='mb-0'
				>
					Понравившиеся видео
				</Heading>

				{!!profile?.likes.length && (
					<span className='text-gray-400 text-sm sm:text-base'>
						{profile.likes.length} видео
					</span>
				)}
			</div>
			<div>
				{isLoading ? (
					<SkeletonLoader
						count={3}
						className='h-28 rounded-md mb-6'
					/>
				) : profile?.likes?.length ? (
					profile?.likes?.map(like => (
						<HorizontalVideoItem
							key={like.video.id}
							video={like.video}
						/>
					))
				) : (
					<p>Понравившиеся видео не найдены!</p>
				)}
			</div>
		</section>
	)
}
