'use client'

import * as m from 'framer-motion/m'
import { type LucideIcon, Eye } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { PAGE } from '@/config/public-page.config'

import { transformCount } from '@/utils/transform-count'
import { transformDate } from '@/utils/transform-date'
import { getRandomColor, getInitials } from '@/app/(public)/v/[publicId]/comments/get-random-color'
import { getStaticUrl } from '@/utils/getStaticUrl'

import { VideoChannelName } from './VideoChannelName'
import { VideoItemTitle } from './VideoItemTitle'
import type { IVideo } from '@/types/video.types'

// Функция для генерации рандомного неонового цвета
const getRandomNeonColor = () => {
	const gradients = [
		'linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(183, 68, 255, 0.2) 50%, rgba(255, 20, 147, 0.2) 100%)',
		'linear-gradient(135deg, rgba(255, 20, 147, 0.2) 0%, rgba(0, 212, 255, 0.2) 50%, rgba(183, 68, 255, 0.2) 100%)',
		'linear-gradient(135deg, rgba(183, 68, 255, 0.2) 0%, rgba(255, 20, 147, 0.2) 50%, rgba(0, 212, 255, 0.2) 100%)',
		'linear-gradient(135deg, rgba(34, 211, 238, 0.2) 0%, rgba(59, 130, 246, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)',
		'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(34, 211, 238, 0.2) 50%, rgba(59, 130, 246, 0.2) 100%)',
		'linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(236, 72, 153, 0.2) 50%, rgba(34, 211, 238, 0.2) 100%)',
		'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(34, 211, 238, 0.2) 50%, rgba(59, 130, 246, 0.2) 100%)',
		'linear-gradient(135deg, rgba(251, 146, 60, 0.2) 0%, rgba(236, 72, 153, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)',
		'linear-gradient(135deg, rgba(250, 204, 21, 0.2) 0%, rgba(251, 146, 60, 0.2) 50%, rgba(236, 72, 153, 0.2) 100%)',
		'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(16, 185, 129, 0.2) 50%, rgba(34, 211, 238, 0.2) 100%)'
	]
	return gradients[Math.floor(Math.random() * gradients.length)]
}

interface Props {
	video: IVideo
	Icon?: LucideIcon
	isImagePriority?: boolean
}

export function VideoItem({ video, Icon, isImagePriority }: Props) {
	const [hoverColor, setHoverColor] = useState('')

	const handleMouseEnter = () => {
		setHoverColor(getRandomNeonColor())
	}

	return (
		<m.div
			whileHover={{scale: 1.03,y: -5}}
			transition={{type: 'spring',stiffness: 500,damping: 30}}
			className="group" onMouseEnter={handleMouseEnter}>
			<div className='relative mb-1.5'>
				<div 
					className="absolute inset-0 rounded-md blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
					style={{
						background: hoverColor || 'transparent'
					}}
				/>
				<Link href={PAGE.VIDEO(video.publicId)} className="block relative overflow-hidden rounded-md">
					{/* Overlay gradient */}
					<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
					
					{video.thumbnailUrl && video.thumbnailUrl.trim() !== '' ? (
						<Image
							src={getStaticUrl(video.thumbnailUrl)}
							width={320}
							height={180}
							alt={video.title}
							className='rounded-md w-full transition-transform duration-500 group-hover:scale-110'
							priority={isImagePriority}
						/>
					) : (
						<div className='w-full h-[180px] bg-gray-800 rounded-md flex items-center justify-center text-gray-400'>
							<span>Нет заставки</span>
						</div>
					)}
				</Link>
				{video?.channel?.slug && (
					<Link
						href={PAGE.CHANNEL(video.channel.slug)}
						className='absolute left-1.5 bottom-2'
					>
						{video.channel?.avatarUrl && video.channel.avatarUrl.trim() !== '' ? (
							<Image
								src={getStaticUrl(video.channel.avatarUrl)}
								width={40}
								height={40}
								alt={video?.channel?.user?.name || 'Канал'}
								className='rounded-full shadow'
								quality={100}
								priority={isImagePriority}
							/>
						) : (
							<div 
								className='w-[40px] h-[40px] rounded-full shadow flex items-center justify-center text-white text-sm font-medium'
								style={{ backgroundColor: getRandomColor(video?.channel?.user?.id || video?.channel?.user?.name || 'default-channel') }}
							>
								{getInitials(video?.channel?.user?.name)}
							</div>
						)}
					</Link>
				)}
			</div>
			<div className='mb-1.5 flex items-center justify-between'>
				<div className='flex items-center gap-0.5'>
					{Icon && (
						<Icon
							className='text-red-600'
							size={22}
						/>
					)}
					{/* Иконка глаза и количество просмотров */}
					<Eye className='text-red-500' size={18} />
					<span className='text-gray-400 text-base'>{transformCount(video.viewsCount)}</span>
				</div>
				<div>
					<span className='text-gray-400 text-sm'>{transformDate(video.createdAt)}</span>
				</div>
			</div>
			<div className='mb-1'>
				<VideoItemTitle video={video} />
			</div>
			<div>
				<VideoChannelName channel={video.channel} />
			</div>
		</m.div>
	)
}
