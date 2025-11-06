import Image from 'next/image'
import Link from 'next/link'
import { useMutation } from '@tanstack/react-query'

import type { IChannel } from '@/types/channel.types'
import { transformCount } from '@/utils/transform-count'
import { getStaticUrl } from '@/utils/getStaticUrl'
import { VerifiedBadge } from '@/ui/VerifiedBadge'
import { useProfile } from '@/hooks/useProfile'
import { channelService } from '@/services/channel.service'

interface Props {
	channel: IChannel
}

export function ChannelItem({ channel }: Props) {
	const { profile, refetch } = useProfile()

	const { mutate, isPending } = useMutation({
		mutationKey: ['subscribe', channel.slug],
		mutationFn: () => channelService.toggleSubscribe(channel.slug),
		onSuccess: () => {
			refetch()
		}
	})

	const isSubscribed = profile?.subscriptions?.some(sub => sub.slug === channel.slug)
	const isOwnChannel = profile?.channel?.slug === channel.slug

	const handleSubscribe = () => {
		mutate()
	}

	return (
		<div className='flex items-center gap-4 p-4 bg-[var(--bg-secondary)]/30 rounded-lg hover:bg-[var(--bg-secondary)]/50 transition-colors'>
			{/* Аватар канала */}
			<div className='flex-shrink-0'>
				{channel.avatarUrl ? (
					<Image
						src={getStaticUrl(channel.avatarUrl)}
						alt={channel.user?.name || 'Канал'}
						width={60}
						height={60}
						className='w-16 h-16 rounded-full object-cover'
					/>
				) : (
					<div className='w-16 h-16 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center text-[var(--text-primary)] text-xl font-medium'>
						{channel.user?.name?.charAt(0) || '?'}
					</div>
				)}
			</div>

			{/* Информация о канале */}
			<div className='flex-1 min-w-0'>
				<div className='flex items-center gap-2 mb-1'>
					<Link
						href={`/c/${channel.slug}`}
						className='font-semibold text-[var(--text-primary)] hover:text-[var(--neon-blue)] transition-colors truncate'
					>
						{channel.user?.name || 'Без названия'}
					</Link>
					{channel.isVerified && (
						<VerifiedBadge size={16} />
					)}
				</div>
				
				<div className='flex items-center gap-2 text-sm text-[var(--text-tertiary)] mb-2'>
					<span>@{channel.slug}</span>
					<span>•</span>
					<span>{transformCount(channel.subscribers?.length || 0)} подписчиков</span>
				</div>

				{channel.description && (
					<p className='text-sm text-[var(--text-secondary)] line-clamp-2'>
						{channel.description}
					</p>
				)}
			</div>

			{/* Кнопка подписки */}
			{!isOwnChannel && (
				<div className='flex-shrink-0 ml-2'>
					<button 
						onClick={handleSubscribe}
						disabled={isPending}
						className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors whitespace-nowrap ${
							isSubscribed 
								? 'bg-[var(--bg-tertiary)] hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-primary)]' 
								: 'bg-[var(--primary)] hover:bg-[var(--primary)]/80 text-[var(--text-primary)]'
						} ${isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
					>
						<span className='text-sm font-medium'>
							{isPending 
								? 'Загрузка...' 
								: isSubscribed 
									? 'Вы подписаны' 
									: 'Подписаться'
							}
						</span>
					</button>
				</div>
			)}
		</div>
	)
}
