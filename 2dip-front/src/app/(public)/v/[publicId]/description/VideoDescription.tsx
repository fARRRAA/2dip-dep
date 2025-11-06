'use client'

import parse from 'html-react-parser'
import Link from 'next/link'
import { useState } from 'react'

import { PAGE } from '@/config/public-page.config'
import { processHtmlContent } from '@/utils/process-html-content'

import styles from './VideoDescription.module.scss'

interface Props {
	description: string
	tags?: {
		id: string
		name: string
	}[]
}

export function VideoDescription({ description, tags = [] }: Props) {
	const [isExpanded, setIsExpanded] = useState(false)

	const { initialContent, isShouldShowToggle } = processHtmlContent(description, 3)

	return (
		<div className='relative mb-6 bg-[var(--bg-secondary)]/50 backdrop-blur-sm  py-4 px-4 rounded-xl shadow-lg'>
			<div className='flex items-center gap-2 mb-3'>
				<h3 className='text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wide'>Описание</h3>
			</div>
			<article className={styles.article}>
				{parse(isExpanded ? description : initialContent)}
			</article>

			{isShouldShowToggle && (
				<button
					onClick={() => setIsExpanded(prev => !prev)}
					className='text-[var(--text-tertiary)] hover:text-[var(--primary)] transition-colors mt-3 text-sm font-medium flex items-center gap-1 group'
					aria-expanded={isExpanded}
				>
					{isExpanded ? 'Скрыть' : 'Показать больше'}
					<span className='text-xs group-hover:translate-x-0.5 transition-transform'>
						{isExpanded ? '↑' : '↓'}
					</span>
				</button>
			)}

			{tags && tags.length > 0 && (
				<div className='mt-4 pt-4 '>
					<div className='flex flex-wrap gap-2'>
						{tags.map(tag => (
							<Link
								key={tag.id}
								href={PAGE.SEARCH(tag.name)}
								className='inline-flex items-center px-3 py-1.5 text-sm bg-[var(--bg-tertiary)] hover:bg-[var(--primary)]/20 text-[var(--text-secondary)] hover:text-[var(--primary)] rounded-full transition-colors border border-[var(--border-primary)] hover:border-[var(--primary)]/50'
							>
								#{tag.name}
							</Link>
						))}
					</div>
				</div>
			)}
		</div>
	)
}
