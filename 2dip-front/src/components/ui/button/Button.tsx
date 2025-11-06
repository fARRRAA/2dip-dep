import cn from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
	isLoading?: boolean
	children: ReactNode
	variant?: 'primary' | 'secondary' | 'simple'
}

export function Button({ children, isLoading, variant = 'primary', ...props }: Props) {
	return (
		<button
			className={cn(
				'relative py-2 px-10 font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group',
				{
					'bg-gradient-to-r from-primary to-primary-glow text-white hover:scale-105 active:scale-95': variant === 'primary',
					'bg-gradient-to-r from-neon-blue/95 to-neon-blue/80 text-white border border-neon-blue/60 hover:border-neon-blue hover:bg-neon-blue/50': variant === 'secondary',
					'bg-neon-blue/20 backdrop-blur-sm border border-neon-blue/30 rounded-lg font-medium hover:bg-neon-blue/30 hover:border-neon-blue': variant === 'simple'
				}
			)}
			disabled={isLoading || props.disabled}
			{...props}
		>
			<span className="relative z-10">{isLoading ? 'Загрузка...' : children}</span>
		</button>
	)
}
