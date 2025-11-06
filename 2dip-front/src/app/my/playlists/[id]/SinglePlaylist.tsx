'use client'

import { useQuery } from '@tanstack/react-query'
import { ListVideo } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { VideoItem } from '@/ui/video-item/VideoItem'

import { playlistService } from '@/services/playlist.service'

export function SinglePlaylist({ id }: { id: string }) {
	const { data, isLoading } = useQuery({
		queryKey: ['playlist', id],
		queryFn: () => playlistService.getPlaylistById(id as string),
		enabled: !!id
	})

	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<Heading
				isPageHeading
				Icon={ListVideo}
				className='mb-7'
			>
				{data?.data.title}
			</Heading>
			<section className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
			{isLoading ? (
					<SkeletonLoader
						count={6}
						className='h-36 rounded-md'
					/>
				) : data?.data.videos?.length ? (
					data?.data.videos?.map(video => (
						<VideoItem
							key={video.id}
							video={video}
						/>
					))
				) : (
					<p>Видео в плейлисте не найдены!</p>
				)}
			</section>
		</section>
	)
}
