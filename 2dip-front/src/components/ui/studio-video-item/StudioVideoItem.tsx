import dayjs from 'dayjs'
import parse from 'html-react-parser'
import Image from 'next/image'
import Link from 'next/link'
import { Eye, MessageCircle, Heart } from 'lucide-react'

import { PAGE } from '@/config/public-page.config'
import { STUDIO_PAGE } from '@/config/studio-page'
import { VideoAccessStatus } from '@/types/video.types'

import { processHtmlContent } from '@/utils/process-html-content'
import { getStaticUrl } from '@/utils/getStaticUrl'

import { StudioActions } from './StudioActions'
import type { IFullVideo } from '@/types/video.types'

interface Props {
	video: IFullVideo
}

const getAccessStatusLabel = (status: VideoAccessStatus) => {
	switch (status) {
		case VideoAccessStatus.PUBLIC:
			return 'Публичный'
		case VideoAccessStatus.UNLISTED:
			return 'По ссылке'
		case VideoAccessStatus.PRIVATE:
			return 'Приватный'
		default:
			return 'Неизвестно'
	}
}

const getAccessStatusColor = (status: VideoAccessStatus) => {
	switch (status) {
		case VideoAccessStatus.PUBLIC:
			return 'text-green-400'
		case VideoAccessStatus.UNLISTED:
			return 'text-yellow-400'
		case VideoAccessStatus.PRIVATE:
			return 'text-red-400'
		default:
			return 'text-text-tertiary'
	}
}

export function StudioVideoItem({ video }: Props) {
	const { initialContent } = processHtmlContent(video.description, 1)

	return (
		<div className='bg-[var(--bg-tertiary)] rounded-lg p-4 border-b border-b-border last:border-none'>
			{/* Мобильная версия */}
			<div className='lg:hidden'>
				<div className='flex gap-4 mb-4'>
					<Link
						href={PAGE.VIDEO(video.publicId)}
						target='_blank'
						className='flex-shrink-0'
					>
					{video.thumbnailUrl && video.thumbnailUrl.trim() !== '' ? (
						<Image
							src={getStaticUrl(video.thumbnailUrl)}
							width={120}
							height={68}
							alt={video.title}
							className='rounded-md w-[120px] h-[68px] object-cover'
						/>
					) : (
						<div className='w-[120px] h-[68px] bg-bg-secondary rounded-md flex items-center justify-center text-text-tertiary text-xs'>
							<span>Нет заставки</span>
						</div>
					)}
					</Link>

					<div className='flex-1 min-w-0'>
						<Link
							href={STUDIO_PAGE.EDIT_VIDEO(video.id)}
							className='line-clamp-2 text-base font-medium mb-1 block'
						>
							{video.title}
						</Link>

						<div className={`text-xs font-medium ${getAccessStatusColor(video.accessStatus)} mb-2`}>
							{getAccessStatusLabel(video.accessStatus)}
						</div>

						<div className='text-xs text-text-tertiary mb-2'>
							{dayjs(video.createdAt).format('DD MMM YYYY')}
						</div>
					</div>
				</div>

				{/* Статистика в мобильной версии */}
				<div className='flex justify-center gap-6 mb-4'>
					<div className='flex items-center gap-1'>
						<Eye className='w-4 h-4 text-red-500' />
						<span className='text-sm font-medium text-text-primary'>
							{video.viewsCount.toLocaleString('ru-RU')}
						</span>
					</div>
					<div className='flex items-center gap-1'>
						<MessageCircle className='w-4 h-4 text-blue-500' />
						<span className='text-sm font-medium text-text-primary'>
							{video.comments.length.toLocaleString('ru-RU')}
						</span>
					</div>
					<div className='flex items-center gap-1'>
						<Heart className='w-4 h-4 text-red-500' />
						<span className='text-sm font-medium text-text-primary'>
							{video.likes.length.toLocaleString('ru-RU')}
						</span>
					</div>
				</div>

				{/* Действия в мобильной версии */}
				<div className='flex justify-end'>
					<StudioActions video={video} />
				</div>
			</div>

			{/* Десктопная версия */}
			<div className='hidden lg:grid grid-cols-[.49fr_1.1fr_0.3fr_0.3fr_0.3fr_0.2fr_0.5fr] gap-6'>
				<Link
					href={PAGE.VIDEO(video.publicId)}
					target='_blank'
					className='flex-shrink-0'
				>
					{video.thumbnailUrl && video.thumbnailUrl.trim() !== '' ? (
						<Image
							src={getStaticUrl(video.thumbnailUrl)}
							width={206}
							height={116}
							alt={video.title}
							className='rounded-md'
						/>
					) : (
						<div className='w-[206px] h-[116px] bg-bg-secondary rounded-md flex items-center justify-center text-text-tertiary'>
							<span>Нет заставки</span>
						</div>
					)}
				</Link>

				<div>
					<Link
						href={STUDIO_PAGE.EDIT_VIDEO(video.id)}
						className='line-clamp-1 text-lg mb-1'
					>
						{video.title}
					</Link>

					<div className='opacity-50'>{parse(initialContent)}</div>
					
					<div className={`mt-2 text-sm font-medium ${getAccessStatusColor(video.accessStatus)}`}>
						{getAccessStatusLabel(video.accessStatus)}
					</div>
				</div>

				<div>
					<div className='text-text-tertiary'>{dayjs(video.createdAt).format('DD MMM YYYY')}</div>
					<div className='text-text-secondary'>Опубликовано</div>
				</div>

				<div>
					<div className='flex items-center gap-1 text-text-tertiary'>
						<Eye className='w-4 h-4 text-red-500' />
						<span>{video.viewsCount.toLocaleString('ru-RU')}</span>
					</div>
				</div>

				<div>
					<div className='flex items-center gap-1 text-text-tertiary'>
						<MessageCircle className='w-4 h-4 text-blue-500' />
						<span>{video.comments.length.toLocaleString('ru-RU')}</span>
					</div>
				</div>

				<div>
					<div className='flex items-center gap-1 text-text-tertiary'>
						<Heart className='w-4 h-4 text-red-500' />
						<span>{video.likes.length.toLocaleString('ru-RU')}</span>
					</div>
				</div>

				<StudioActions video={video} />
			</div>
		</div>
	)
}
