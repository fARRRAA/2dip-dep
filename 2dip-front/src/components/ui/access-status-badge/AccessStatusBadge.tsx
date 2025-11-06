'use client'

import cn from 'clsx'
import { VideoAccessStatus } from '@/types/video.types'

interface Props {
	accessStatus: VideoAccessStatus
	className?: string
}

const getStatusConfig = (status: VideoAccessStatus) => {
	switch (status) {
		case VideoAccessStatus.PUBLIC:
			return {
				label: 'Публичное',
				className: 'bg-green-500/20 text-green-400 border-green-500/30',
				icon: '🌐'
			}
		case VideoAccessStatus.UNLISTED:
			return {
				label: 'По ссылке',
				className: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
				icon: '🔗'
			}
		case VideoAccessStatus.PRIVATE:
			return {
				label: 'Приватное',
				className: 'bg-red-500/20 text-red-400 border-red-500/30',
				icon: '🔒'
			}
		default:
			return {
				label: 'Неизвестно',
				className: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
				icon: '❓'
			}
	}
}

export function AccessStatusBadge({ accessStatus, className }: Props) {
	const config = getStatusConfig(accessStatus)

	return (
		<div
			className={cn(
				'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border',
				config.className,
				className
			)}
		>
			<span>{config.icon}</span>
			<span>{config.label}</span>
		</div>
	)
}






