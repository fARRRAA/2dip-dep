import { Bell, LayoutGrid, PlusSquare } from 'lucide-react'
import Link from 'next/link'

import { STUDIO_PAGE } from '@/config/studio-page'

export function HeaderLinks() {
	return (
		<div className='flex items-center gap-1'>
			<Link
				href={STUDIO_PAGE.UPLOAD_VIDEO}
				className='group relative p-2 rounded-lg transition-all duration-300 hover:bg-[var(--bg-tertiary)]/60'
				aria-label='Upload video'>
				<div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-green)]/0 to-[var(--neon-blue)]/0 group-hover:from-[var(--neon-green)]/20 group-hover:to-[var(--neon-blue)]/20 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
				<PlusSquare 
					size={20} 
					className="relative z-10 transition-all duration-300 group-hover:rotate-90 group-hover:scale-110 group-hover:text-[var(--neon-green)] drop-shadow-[0_0_8px_rgba(68,255,136,0.5)]" />
			</Link>
			<Link
				href={STUDIO_PAGE.HOME}
				className='group relative p-2 rounded-lg transition-all duration-300 hover:bg-[var(--bg-tertiary)]/60'
				aria-label='Studio page'	>
				<div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-purple)]/0 to-[var(--neon-pink)]/0 group-hover:from-[var(--neon-purple)]/20 group-hover:to-[var(--neon-pink)]/20 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
				<LayoutGrid size={20} className="relative z-10 transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:text-[var(--neon-purple)] drop-shadow-[0_0_8px_rgba(183,68,255,0.5)]" />
			</Link>

		</div>
	)
}
