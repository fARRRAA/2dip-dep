'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { Heading } from '@/ui/Heading'
import { VerifiedBadge } from '@/ui/VerifiedBadge'

import { PAGE } from '@/config/public-page.config'
import { useAuth } from '@/hooks/useAuth'

import { transformDate } from '@/utils/transform-date'

import { getInitials } from './get-initials'
import { getRandomColor } from './get-random-color'
import type { ISingleVideoResponse } from '@/types/video.types'

const DynamicCommentActions = dynamic(
	() => import('./CommentActions').then(mod => mod.CommentActions),
	{ ssr: false }
)

interface Props {
	comment: ISingleVideoResponse['comments'][0]
	refetch: () => void
}

export function CommentItem({ comment, refetch }: Props) {
	const [text, setText] = useState(comment.text)
	const { user } = useAuth()
	
	// Проверяем, является ли текущий пользователь автором комментария
	const isCurrentUserComment = user?.id === comment.user?.id

	return (
		<div className='flex gap-4 items-start py-4 border-b border-b-[var(--border-primary)]/10 last:border-none hover:bg-[var(--bg-secondary)]/20 transition-colors rounded-lg px-2 -mx-2'>
			{comment.user?.channel && comment.user.channel.avatarUrl && comment.user.channel.avatarUrl.trim() !== '' ? (
				<Link href={PAGE.CHANNEL(comment?.user?.channel?.slug || '')} className='flex-shrink-0'>
					<Image
						alt={comment.user.name || ''}
						src={comment.user.channel.avatarUrl}
						width={40}
						height={40}
						className='rounded-xl flex-shrink-0 shadow-md hover:shadow-lg transition-shadow'
					/>
				</Link>
			) : (
				<Link href={PAGE.CHANNEL(comment?.user?.channel?.slug || '')} className='flex-shrink-0'>
					<div 
						className='w-10 h-10 text-sm font-semibold text-[var(--text-primary)] flex items-center justify-center rounded-xl flex-shrink-0 shadow-md hover:shadow-lg transition-shadow'
						style={{ backgroundColor: getRandomColor(comment.user.id || comment.user?.name || 'default-user') }}
					>
						{getInitials(comment.user?.name)}
					</div>
				</Link>
			)}
			<div className='flex-1 min-w-0'>
				<div className='flex items-center gap-3 mb-2'>
					<Link href={PAGE.CHANNEL(comment?.user?.channel?.slug || '')} className='hover:opacity-80 transition-opacity'>
						<Heading
							className='mb-0'
							classNameHeading='text-sm font-semibold'
						>
							<span className='flex items-center gap-2'>
								{comment.user.name}
								{comment.user.channel?.isVerified && <VerifiedBadge size={12} />}
							</span>
						</Heading>
					</Link>

					<div className='text-[var(--text-tertiary)] text-xs font-medium'>{transformDate(comment.createdAt)}</div>
				</div>
				<div className='mb-2'>
					{isCurrentUserComment ? (
						<textarea
							className='text-[var(--text-secondary)] text-sm leading-relaxed bg-transparent resize-none outline-none border border-transparent focus:border-[var(--primary)]/30 rounded-lg px-2 py-1 w-full transition-colors'
							value={text}
							onChange={e => setText(e.target.value)}
						/>
					) : (
						<div className='text-[var(--text-secondary)] text-sm leading-relaxed px-2 py-1 w-full'>
							{comment.text}
						</div>
					)}
				</div>
				<DynamicCommentActions
					comment={comment}
					refetch={refetch}
					newText={isCurrentUserComment ? text : comment.text}
				/>
			</div>
		</div>
	)
}
