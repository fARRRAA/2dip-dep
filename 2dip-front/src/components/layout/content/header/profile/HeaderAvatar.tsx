import Image from 'next/image'
import Link from 'next/link'

import { SkeletonLoader } from '@/ui/SkeletonLoader'

import { STUDIO_PAGE } from '@/config/studio-page'

import { useProfile } from '@/hooks/useProfile'
import { getStaticUrl } from '@/utils/getStaticUrl'
import { getRandomColor, getInitials } from '@/app/(public)/v/[publicId]/comments/get-random-color'

export function HeaderAvatar() {
	const { isLoading, profile } = useProfile()

	if (isLoading) return <SkeletonLoader className='w-10 mb-0 rounded-md' />

	return (
		<div className='relative group'>
			<Link
				href={STUDIO_PAGE.SETTINGS}
				className='shrink-0 block relative'
				aria-label='Открыть настройки'
			>
				{/* Неоновое свечение при hover */}
				<div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-blue)]/0 via-[var(--neon-purple)]/0 to-[var(--neon-pink)]/0 group-hover:from-[var(--neon-blue)]/30 group-hover:via-[var(--neon-purple)]/30 group-hover:to-[var(--neon-pink)]/30 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
				
				{/* Пульсирующая граница */}
				<div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--neon-blue)]/50 rounded-lg transition-all duration-300 group-hover:scale-110" />
				
				{profile?.channel?.avatarUrl && profile.channel.avatarUrl.trim() !== '' ? (
					<Image
						src={getStaticUrl(profile.channel.avatarUrl)}
						alt=''
						width={40}
						height={40}
						className='rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 drop-shadow-[0_0_10px_rgba(0,212,255,0.3)]'
					/>
				) : (
					<div 
						className='w-10 h-10 rounded-lg flex items-center justify-center text-[var(--text-primary)] text-lg font-medium transition-all duration-300 group-hover:scale-105 group-hover:rotate-3 group-hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]'
						style={{ backgroundColor: getRandomColor(profile?.id || profile?.name || 'default-user') }}
						suppressHydrationWarning
					>
						{getInitials(profile?.name)}
					</div>
				)}
				
			</Link>

			{profile?.verificationToken && (
				<div className='absolute -left-4 -bottom-3.5 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-glow)] p-0.5 rounded text-xs w-max shadow-[0_0_10px_rgba(239,68,68,0.5)] animate-pulse'>
					почта!
				</div>
			)}
		</div>
	)
}
