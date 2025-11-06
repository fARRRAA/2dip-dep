'use client'

import { Heading } from '@/ui/Heading'
import { VideoItem } from '@/ui/video-item/VideoItem'

import type { IVideo } from '@/types/video.types'

interface Props {
	trendingVideos: IVideo[]
}

export function TrendingSection({ trendingVideos }: Props) {
	if (!trendingVideos.length) return null

	return (
		<section className='mb-10'>
			<Heading isPageHeading={true}>Тренды</Heading>
			<div className='grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6'>
				{trendingVideos.map(video => (
					<VideoItem
						key={video.id}
						video={video}
						isImagePriority
					/>
				))}
			</div>
		</section>
	)
}


