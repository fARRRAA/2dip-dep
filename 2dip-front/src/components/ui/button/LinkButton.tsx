import Link, { type LinkProps } from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type TLink = LinkProps & AnchorHTMLAttributes<HTMLAnchorElement>

interface Props extends TLink {
	isLoading?: boolean
	children: ReactNode
}

export function LinkButton({ children, isLoading, ...props }: Props) {
	return (
		<Link
			className='group relative py-2 px-4 bg-gradient-to-r from-primary to-primary-glow text-white font-semibold rounded-lg hover:shadow-[0_0_25px_rgba(239,68,68,0.6)] transition-all duration-300 disabled:bg-gray-400 flex items-center gap-2 overflow-hidden'
			{...props}
		>
			{/* Неоновое свечение при hover */}
			<div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-purple/0 to-neon-pink/0 group-hover:from-neon-blue/20 group-hover:via-neon-purple/20 group-hover:to-neon-pink/20 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
			
			{/* Блеск при hover */}
			<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
			
			<span className="relative z-10 transition-all duration-300 group-hover:scale-105">
				{isLoading ? 'Загрузка...' : children}
			</span>
		</Link>
	)
}
