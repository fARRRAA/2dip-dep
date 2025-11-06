'use client'

import { useState } from 'react'
import { Heart, Users } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { VideoItem } from '@/ui/video-item/VideoItem'

import { useProfile } from '@/hooks/useProfile'
import type { IChannel } from '@/types/channel.types'
import { ChannelItem } from '@/components/ui/channel-item'

export function SubscriptionsTabs() {
	const { profile, isLoading } = useProfile()
	const [activeTab, setActiveTab] = useState<'videos' | 'channels'>('videos')
	const tabs = [
		{
			id: 'videos' as const,
			label: 'Видео',
			icon: Heart,
			content: (
                <div className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
					{isLoading ? (
						<SkeletonLoader
							count={6}
							className='h-36 rounded-md'
						/>
					) : profile?.subscribedVideos?.length ? (
						profile?.subscribedVideos?.map(video => (
							<VideoItem
								key={video.id}
								video={video}
							/>
						))
					) : (
						<div className='col-span-full text-center py-12'>
							<p className='text-[var(--text-tertiary)] text-lg'>Видео от подписанных каналов не найдены!</p>
						</div>
					)}
				</div>
			)
		},
		{
			id: 'channels' as const,
			label: 'Каналы',
			icon: Users,
			content: (
				<div className='space-y-4'>
					{isLoading ? (
						<SkeletonLoader
							count={4}
							className='h-20 rounded-lg'
						/>
					) : profile?.subscriptions?.length ? (
						profile?.subscriptions?.map((channel: IChannel) => (
							<ChannelItem
								key={channel.id}
								channel={channel}
							/>
						))
					) : (
						<div className='text-center py-12'>
							<p className='text-[var(--text-tertiary)] text-lg'>Подписки на каналы не найдены!</p>
						</div>
					)}
				</div>
			)
		}
	]

	return (
		<div>
			{/* Табы */}
			<div className='flex border-b border-[var(--border-primary)] mb-6'>
				{tabs.map(tab => {
					const Icon = tab.icon
					return (
						<button
							key={tab.id}
							onClick={() => setActiveTab(tab.id)}
							className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
								activeTab === tab.id
									? 'text-[var(--neon-blue)] border-b-2 border-[var(--neon-blue)]'
									: 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
							}`}
						>
							<Icon size={18} />
							{tab.label}
						</button>
					)
				})}
			</div>

			{/* Контент табов */}
			<div>
				{tabs.find(tab => tab.id === activeTab)?.content}
			</div>
		</div>
	)
}
