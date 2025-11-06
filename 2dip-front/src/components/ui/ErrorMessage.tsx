'use client'

import cn from 'clsx'

interface Props {
	title: string
	message: string
	className?: string
}

export function ErrorMessage({ title, message, className }: Props) {
	return (
		<div className={cn('text-center py-12', className)}>
			<div className='max-w-md mx-auto'>
				<div className='text-red-500 text-6xl mb-4'>⚠️</div>
				<h2 className='text-xl font-semibold text-text-primary mb-2'>{title}</h2>
				<p className='text-text-tertiary'>{message}</p>
			</div>
		</div>
	)
}
