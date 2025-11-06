'use client'

import dynamicNext from 'next/dynamic'
import Image from 'next/image'
import { useState } from 'react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { VerifiedBadge } from '@/ui/VerifiedBadge'
import { ReportModal } from '@/components/ui/report-modal/ReportModal'

import { transformCount } from '@/utils/transform-count'
import { getRandomColor, getInitials } from '@/app/(public)/v/[publicId]/comments/get-random-color'
import { getStaticUrl } from '@/utils/getStaticUrl'

import type { IChannel } from '@/types/channel.types'
import { ReportType } from '@/types/report.types'
import { useProfile } from '@/hooks/useProfile'

const DynamicSubscribeButton = dynamicNext(
	() => import('@/components/SubscribeButton').then(mod => mod.SubscribeButton),
	{ ssr: false, loading: () => <SkeletonLoader className='w-36 h-10 rounded-md' /> }
)



export function ChannelPage({ channel }: { channel: IChannel }) {

	const { profile } = useProfile()
	const isOwnChannel = profile?.channel?.id === channel.id
	const [isReportModalOpen, setIsReportModalOpen] = useState(false)


	return (
		<div>
			{/* Баннер на всю ширину */}
			<div className='relative w-full h-[200px] sm:h-[300px] overflow-hidden shadow-lg mb-4 sm:mb-6'>
				{channel.bannerUrl && channel.bannerUrl.trim() !== '' ? (
					<Image
						alt={channel.user.name || 'Баннер канала'}
						src={getStaticUrl(channel.bannerUrl)}
						fill
						style={{ objectFit: 'cover' }}
						quality={100}
						priority
					/>
				) : (
					<div className='w-full h-full bg-gradient-to-r from-[var(--neon-purple)]/40 to-[var(--neon-blue)]/40 flex items-center justify-center'>
						<h2 className='text-[var(--text-primary)] text-3xl font-bold'>{channel.user.name}</h2>
					</div>
				)}
			</div>

			{/* Основной контент */}
			<div className="w-full max-w-4xl mb-7">

				{/* Основная информация */}
				<div className='flex flex-col sm:flex-row items-start gap-4 sm:gap-6'>
					{/* Аватар с индикатором онлайн */}
					<div className="relative mx-auto sm:mx-0">
						{channel.avatarUrl && channel.avatarUrl.trim() !== '' ? (
							<Image
								alt={channel.user.name || 'Аватар канала'}
								src={getStaticUrl(channel.avatarUrl)}
								width={120}
								height={120}
								className='rounded-full flex-shrink-0 shadow-lg w-20 h-20 sm:w-[120px] sm:h-[120px]'
								quality={100}
								priority
							/>
						) : (
							<div
								className='w-20 h-20 sm:w-[120px] sm:h-[120px] rounded-full flex-shrink-0 shadow-lg flex items-center justify-center text-[var(--text-primary)] text-xl sm:text-3xl font-bold'
								style={{ backgroundColor: getRandomColor(channel.user.id) }}
							>
								{getInitials(channel.user.name)}
							</div>
						)}
					</div>

					{/* Информация о канале */}
					<div className="flex-1 text-center sm:text-left">
						<h1 className='text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2 flex items-center justify-center sm:justify-start gap-2'>
							{channel.user.name}
							{channel.isVerified && <VerifiedBadge size={20} />}
						</h1>

						<p className='text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed mb-4 max-w-2xl mx-auto sm:mx-0'>
							{channel.description || 'Профессиональный контент для творческих проектов. Видео, фото, музыка и многое другое.'}
						</p>

				{/* Кнопки действий */}
				<div className='flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 mb-8'>
					<DynamicSubscribeButton slug={channel.slug} />
					{!isOwnChannel && (
						<button 
							onClick={() => setIsReportModalOpen(true)}
							className="px-6 py-2 bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/30 rounded-lg hover:bg-[var(--primary)]/30 hover:border-[var(--primary)]/50 transition-all duration-300 flex items-center gap-2 hover:shadow-[0_0_15px_var(--border-glow)]"
						>
							<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
								<path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
							</svg>
							Пожаловаться
						</button>
					)}
				</div>
					</div>
				</div>


				{/* Статистика */}
				<div className='mt-2 flex items-start justify-center sm:justify-start'>
					<div className='bg-[var(--bg-tertiary)] rounded-2xl px-3 sm:px-8 w-full max-w-fit'>
						<div className='grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-8 lg:gap-20'>
								<div className="text-center group cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[var(--text-primary)]/5 rounded-xl px-2 sm:px-4 py-3 hover:shadow-[0_0_20px_var(--shadow-primary)]">
									<div className="text-base sm:text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--neon-blue)] transition-colors duration-300 group-hover:drop-shadow-[0_0_10px_var(--glow-medium)]">
										{transformCount(channel.subscribers.length)}
									</div>
									<div className="text-[var(--text-tertiary)] text-xs group-hover:text-[var(--text-secondary)] transition-colors duration-300">Подписчиков</div>
							</div>
								<div className="text-center group cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[var(--neon-green)]/5 rounded-xl px-2 sm:px-4 py-2 hover:shadow-[0_0_20px_var(--glow-weak)]">
									<div className="text-base sm:text-lg font-bold text-[var(--neon-green)] mb-2 group-hover:text-[var(--neon-green)] transition-colors duration-300 group-hover:drop-shadow-[0_0_10px_var(--glow-medium)] group-hover:animate-pulse">
										{transformCount(channel.videos.reduce((acc, video) => acc + video.viewsCount, 0))}
									</div>
									<div className="text-[var(--text-tertiary)] text-xs group-hover:text-[var(--neon-green)] transition-colors duration-300">Просмотров</div>
							</div>
								<div className="text-center group cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[var(--neon-pink)]/5 rounded-xl px-2 sm:px-4 py-3 hover:shadow-[0_0_20px_var(--glow-weak)]">
									<div className="text-base sm:text-lg font-bold text-[var(--neon-pink)] mb-2 group-hover:text-[var(--neon-pink)] transition-colors duration-300 group-hover:drop-shadow-[0_0_10px_var(--glow-medium)] group-hover:rotate-3">
										{channel.videos.length}
									</div>
									<div className="text-[var(--text-tertiary)] text-xs group-hover:text-[var(--neon-pink)] transition-colors duration-300">Видео</div>
							</div>
								<div className="text-center group cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[var(--neon-purple)]/5 rounded-xl px-2 sm:px-4 py-3 hover:shadow-[0_0_20px_var(--glow-weak)]">
									<div className="text-base sm:text-lg font-bold text-[var(--neon-purple)] mb-2 group-hover:text-[var(--neon-purple)] transition-colors duration-300 group-hover:drop-shadow-[0_0_10px_var(--glow-medium)] group-hover:animate-bounce">
										{transformCount(channel.videos.reduce((acc, video) => acc + ((video as any)._count?.likes || 0), 0))}
									</div>
									<div className="text-[var(--text-tertiary)] text-xs group-hover:text-[var(--neon-purple)] transition-colors duration-300">Лайков</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Модальное окно для жалобы */}
			<ReportModal
				isOpen={isReportModalOpen}
				onClose={() => setIsReportModalOpen(false)}
				type={ReportType.USER}
				reportedId={channel.user.id}
				reportedTitle={channel.user.name}
			/>
		</div>
	)
}
