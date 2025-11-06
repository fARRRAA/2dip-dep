'use client'

import cn from 'clsx'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import { Heading } from '@/ui/Heading'
import { VideoPlayer } from '@/ui/video-player/VideoPlayer'
import { AccessStatusBadge } from '@/components/ui/access-status-badge/AccessStatusBadge'

import { SimilarVideos } from './SimilarVideos'
import { useUpdateViews } from './useUpdateViews'
import { VideoActions } from './video-actions/VideoActions'
import { VideoChannel } from './video-channel/VideoChannel'
import type { ISingleVideoResponse } from '@/types/video.types'

const DynamicVideoDescription = dynamic(() =>
	import('./description/VideoDescription').then(mod => mod.VideoDescription)
)

const DynamicComments = dynamic(() => import('./comments/Comments').then(mod => mod.Comments))

interface Props {
	video: ISingleVideoResponse
}

export function SingleVideo({ video }: Props) {
	const [isTheaterMode, setIsTheaterMode] = useState(false)

	useUpdateViews({ video })

	return (
		<div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<section className='grid gap-8 lg:gap-16 grid-cols-1 lg:grid-cols-[3fr_.8fr] relative'>
				<div>
				<div className={cn(isTheaterMode ? 'absolute top-0 left-0 w-full' : 'relative')}>
					<VideoPlayer
						fileName={video.videoFileName}
						toggleTheaterMode={() => {
							setIsTheaterMode(!isTheaterMode)
						}}
						maxResolution={video.maxResolution}
					/>
				</div>

				<div
					className={cn('flex flex-col lg:flex-row justify-between items-start pb-6 mb-6 border-b border-border/30 gap-4', {
						'pt-[55.5rem]': isTheaterMode
					})}
				>
					<div className='flex-1'>
						<Heading
							className='mb-1'
							isH1
							classNameHeading='text-base sm:text-lg lg:text-xl'
						>
							{video.title}
						</Heading>
					<div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mb-2'>
						<div className='text-[var(--text-tertiary)] text-sm sm:text-base'>{video.viewsCount.toLocaleString('ru-RU')} просмотров</div>
							{video.accessStatus !== 'PUBLIC' && (
								<AccessStatusBadge accessStatus={video.accessStatus} />
							)}
						</div>
					</div>
					<VideoActions video={video} />
				</div>
				<VideoChannel video={video} />

				<DynamicVideoDescription description={video.description} tags={video.tags} />

				<DynamicComments video={video} />
			</div>

			{!!video.similarVideos.length && (
				<div
					className={cn({
						'pt-[55.5rem]': isTheaterMode
					})}
				>
					<SimilarVideos videos={video.similarVideos} />
				</div>
			)}
			</section>
		</div>
	)
}
