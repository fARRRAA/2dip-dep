import { useRouter } from 'next/navigation'
import { type KeyboardEvent, useState } from 'react'
import { ArrowLeft } from 'lucide-react'

import { PAGE } from '@/config/public-page.config'

interface Props {
	onClose?: () => void
}

export function SearchField({ onClose }: Props) {
	const [searchTerm, setSearchTerm] = useState('')
	const router = useRouter()

	const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key !== 'Enter') return
		e.preventDefault()
		if (searchTerm.trim() !== '') {
			router.push(PAGE.SEARCH(searchTerm))
		}
	}

	return (
		<div className='w-full relative group'>
			<div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-blue)]/0 via-[var(--neon-blue)]/20 to-[var(--neon-purple)]/20 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 blur-xl -z-10" />
			
			<div className="relative flex items-center">
				{/* Стрелка назад - только на мобильных */}
				{onClose && (
					<button
						onClick={onClose}
						className="md:hidden p-2 mr-2 bg-[var(--bg-secondary)]/80 backdrop-blur-sm border border-[var(--neon-blue)]/30 rounded-lg hover:bg-[var(--neon-blue)]/10 transition-colors flex-shrink-0"
					>
						<ArrowLeft className="w-4 h-4 text-[var(--text-primary)]" />
					</button>
				)}
				
				<input
					type='search'
					placeholder='Введите для поиска'
					className='py-2 px-4 w-full bg-[var(--bg-tertiary)]/60 backdrop-blur-sm outline-none border border-[var(--border-primary)] rounded-lg transition-all duration-300 focus:border-[var(--neon-blue)]/50 focus:bg-[var(--bg-tertiary)]/80 focus:shadow-[0_0_20px_rgba(0,212,255,0.15)] placeholder:text-[var(--text-tertiary)] text-[var(--text-primary)] text-sm md:text-base'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
					onKeyDown={handleKeyDown}
				/>
				{/* Анимированная граница */}
				<div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[var(--neon-blue)]/0 via-[var(--neon-blue)]/50 to-[var(--neon-purple)]/50 opacity-0 group-focus-within:opacity-20 transition-opacity duration-300 pointer-events-none" 
				     style={{ padding: '1px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }} />
			</div>
		</div>
	)
}
