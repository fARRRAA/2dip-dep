import * as m from 'framer-motion/m'
import { Eye } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { PAGE } from '@/config/public-page.config'

import { transformCount } from '@/utils/transform-count'
import { transformDate } from '@/utils/transform-date'
import { getStaticUrl } from '@/utils/getStaticUrl'
import { getRandomColor, getInitials } from '@/app/(public)/v/[publicId]/comments/get-random-color'

import { VideoChannelName } from './VideoChannelName'
import { VideoItemTitle } from './VideoItemTitle'
import type { IVideo } from '@/types/video.types'

interface Props {
	video: IVideo
}

export function HorizontalVideoItem({ video }: Props) {
	return (
		<m.div
			whileHover={{
				scale: 1.01,
				y: -5
			}}
			transition={{
				// пружина
				type: 'spring',
				// жесткость
				stiffness: 500,
				// демпфирование
				damping: 30
			}}
			className="group"
		>
			{/* Мобильная версия - вертикальная карточка */}
			<div className='md:hidden mb-6'>
				<div className='relative mb-1.5'>
					{/* Неоновое свечение при hover */}
					<div className="absolute inset-0 bg-gradient-to-br from-neon-blue/0 via-neon-purple/0 to-neon-pink/0 group-hover:from-neon-blue/20 group-hover:via-neon-purple/20 group-hover:to-neon-pink/20 rounded-md blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
					
					<Link href={PAGE.VIDEO(video.publicId)} className="block relative overflow-hidden rounded-md">
						{/* Overlay gradient */}
						<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
						
						{video.thumbnailUrl && video.thumbnailUrl.trim() !== '' ? (
							<Image
								src={getStaticUrl(video.thumbnailUrl)}
								width={280}
								height={157}
								alt={video.title}
								className='rounded-md w-full transition-transform duration-500 group-hover:scale-110'
							/>
						) : (
							<div className='w-full h-[157px] bg-gray-800 rounded-md flex items-center justify-center text-gray-400'>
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
									width={35}
									height={35}
									alt={video?.channel?.user?.name || 'Канал'}
									className='rounded-full shadow'
									quality={100}
								/>
							) : (
								<div 
									className='w-[35px] h-[35px] rounded-full shadow flex items-center justify-center text-white text-sm font-medium'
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
						{/* Иконка глаза и количество просмотров */}
						<Eye className='text-red-500' size={16} />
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
			</div>

			{/* Десктопная версия - горизонтальная карточка */}
			<div className='hidden md:block'>
				<div className='flex items-stretch gap-4 mb-6'>
					<Link
						href={PAGE.VIDEO(video.publicId)}
						className='flex-shrink-0'
					>
						{video.thumbnailUrl && video.thumbnailUrl.trim() !== '' ? (
							<Image
								src={getStaticUrl(video.thumbnailUrl)}
								width={206}
								height={115}
								alt={video.title}
								className='rounded-md'
							/>
						) : (
							<div className='w-[206px] h-[115px] bg-gray-800 rounded-md flex items-center justify-center text-gray-400'>
								<span>Нет заставки</span>
							</div>
						)}
					</Link>
					<div className='flex flex-col justify-between'>
						<div>
							<div className='mb-1 text-lg'>
								<VideoItemTitle video={video} />
							</div>
							<div className='mb-1'>
								<VideoChannelName
									channel={video.channel}
									spanClassName='text-base mr-0.5'
								/>
							</div>
						</div>
						<div className='flex items-center gap-2 pb-1'>
							{/* Иконка глаза и количество просмотров */}
							<Eye className='text-red-500' size={16} />
							<span className='text-gray-400 text-lg'>{transformCount(video.viewsCount)}</span>
							<span>•</span>
							<span className='text-gray-400'>{transformDate(video.createdAt)}</span>
						</div>
					</div>
				</div>
			</div>
		</m.div>
	)
}
