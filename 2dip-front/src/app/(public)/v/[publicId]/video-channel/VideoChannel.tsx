'use client'

import dynamicNext from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { VerifiedBadge } from '@/ui/VerifiedBadge'

import { PAGE } from '@/config/public-page.config'

import { transformCount } from '@/utils/transform-count'
import { getRandomColor, getInitials } from '../comments/get-random-color'
import { getStaticUrl } from '@/utils/getStaticUrl'
import { ReportButton } from '@/components/ui/report-button/ReportButton'
import { ReportType } from '@/types/report.types'
import { useProfile } from '@/hooks/useProfile'

import type { ISingleVideoResponse } from '@/types/video.types'

const DynamicSubscribeButton = dynamicNext(
	() => import('@/components/SubscribeButton').then(mod => mod.SubscribeButton),
	{ ssr: false, loading: () => <SkeletonLoader className='w-36 h-10 rounded-md' /> }
)

export function VideoChannel({ video }: { video: ISingleVideoResponse }) {
	const { profile } = useProfile()
	const isOwnChannel = profile?.channel?.id === video.channel.id

	return (
		<div className='flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4'>
			<div className='flex gap-3 sm:gap-4 items-center'>
				<Link href={PAGE.CHANNEL(video.channel.slug)}>
					{video.channel.avatarUrl && video.channel.avatarUrl.trim() !== '' ? (
						<Image
							alt={video.channel.user.name || 'Канал'}
							src={getStaticUrl(video.channel.avatarUrl)}
							width={55}
							height={55}
							className='rounded-xl flex-shrink-0 shadow w-12 h-12 sm:w-[55px] sm:h-[55px]'
							priority
						/>
					) : (
						<div 
							className='w-12 h-12 sm:w-[55px] sm:h-[55px] rounded-xl flex-shrink-0 shadow flex items-center justify-center text-[var(--text-primary)] text-sm sm:text-lg font-medium'
							style={{ backgroundColor: getRandomColor(video.channel.user.id || video.channel.user.name || 'default-channel') }}
						>
							{getInitials(video.channel.user.name)}
						</div>
					)}
				</Link>
				<div>
					<Link href={PAGE.CHANNEL(video.channel.slug)}>
						<Heading
							className='mb-0'
							classNameHeading='text-base sm:text-lg'
						>
							<span className='flex items-center gap-2'>
								{video.channel.user.name}
								{video.channel.isVerified && <VerifiedBadge size={14} />}
							</span>
						</Heading>
					</Link>

					<div className='text-[var(--text-tertiary)] text-xs sm:text-sm flex items-center gap-1'>
						{transformCount(video.channel.subscribers.length)} подписчиков
					</div>
				</div>
			</div>
			<div className='flex items-center gap-2 sm:gap-3'>
				{!isOwnChannel && (
					<ReportButton
						type={ReportType.USER}
						reportedId={video.channel.user.id}
						reportedTitle={video.channel.user.name}
					/>
				)}
				<DynamicSubscribeButton slug={video.channel.slug} />
			</div>
		</div>
	)
}
