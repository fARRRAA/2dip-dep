import { Video } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { VideoItem } from '@/ui/video-item/VideoItem'

import type { IChannel } from '@/types/channel.types'

export function ChannelVideos({ videos }: { videos: IChannel['videos'] }) {
	return (
		<section className='mb-10'>
			<Heading Icon={Video}>Видео</Heading>
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 sm:gap-6'>
				{videos.map(video => (
					<VideoItem
						key={video.id}
						video={video}
					/>
				))}
			</div>
		</section>
	)
}
