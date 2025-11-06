'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import dynamic from 'next/dynamic'

import { CommentItem } from './CommentItem'
import { commentService } from '@/services/comment.service'
import type { ISingleVideoResponse } from '@/types/video.types'

const DynamicAddCommentsForm = dynamic(
	() => import('./AddCommentsForm').then(mod => mod.AddCommentsForm),
	{ ssr: false }
)

interface Props {
	video: ISingleVideoResponse
}

export function Comments({ video }: Props) {
	const [showAllComments, setShowAllComments] = useState(false)
	
	const { data, refetch } = useQuery({
		queryKey: ['comments', video.id],
		queryFn: () => commentService.byVideoPublicId(video.publicId),
		initialData: video.comments
	})

	const comments = data || []
	const displayedComments = showAllComments ? comments : comments.slice(0, 2)
	const hasMoreComments = comments.length > 2

	return (
		<div className='border-t border-t-[var(--border-primary)]/30 pt-8 mt-8'>
			<DynamicAddCommentsForm
				videoId={video.id}
				refetch={refetch}
			/>

			<div className='space-y-1'>
				{displayedComments.map(comment => (
					<CommentItem
						key={comment.id}
						comment={comment}
						refetch={refetch}
					/>
				))}
			</div>

			{hasMoreComments && !showAllComments && (
				<div className='mt-4 text-center'>
					<button
						onClick={() => setShowAllComments(true)}
						className='px-4 py-2 bg-[var(--primary)]/10 hover:bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/30 rounded-lg transition-colors duration-200 text-sm font-medium'
					>
						Показать все комментарии ({comments.length})
					</button>
				</div>
			)}

			{hasMoreComments && showAllComments && (
				<div className='mt-4 text-center'>
					<button
						onClick={() => setShowAllComments(false)}
						className='px-4 py-2 bg-[var(--bg-tertiary)]/50 hover:bg-[var(--bg-tertiary)]/70 text-[var(--text-tertiary)] border border-[var(--border-primary)]/30 rounded-lg transition-colors duration-200 text-sm font-medium'
					>
						Скрыть комментарии
					</button>
				</div>
			)}
		</div>
	)
}
