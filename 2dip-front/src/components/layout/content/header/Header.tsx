'use client'

import dynamic from 'next/dynamic'
import { useState, useEffect, useRef } from 'react'
import { Search } from 'lucide-react'
import { ThemeToggle } from '@/ui/theme-toggle/ThemeToggle'

import { SkeletonLoader } from '@/ui/SkeletonLoader'

import { HeaderLinks } from './HeaderLinks'
import { SearchField } from './SearchField'

const DynamicHeaderProfile = dynamic(
	() => import('./profile/HeaderProfile').then(mod => mod.HeaderProfile),
	{ ssr: false, loading: () => <SkeletonLoader className='w-10 mb-0 rounded-md' /> }
)

interface HeaderProps {
	toggleSidebar: () => void
}

export function Header({ toggleSidebar }: HeaderProps) {
	const [isSearchOpen, setIsSearchOpen] = useState(false)
	const searchRef = useRef<HTMLDivElement>(null)

	// Закрываем поле поиска при клике вне его
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
				setIsSearchOpen(false)
			}
		}

		if (isSearchOpen) {
			document.addEventListener('mousedown', handleClickOutside)
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isSearchOpen])

	return (
		<header className='p-4 sm:p-layout border-b border-[var(--border-primary)] flex items-center justify-between relative z-[10] gap-4'>
			{/* Неоновое свечение снизу */}
			<div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--neon-blue)]/30 to-transparent" />
			
			{/* Левая часть - бургер-меню и поле поиска */}
			<div className="flex items-center gap-3 flex-1">
				{/* Бургер-меню - только на мобильных */}
				<button
					onClick={toggleSidebar}
					className="md:hidden p-2 bg-[var(--bg-secondary)]/80 backdrop-blur-sm border border-[var(--neon-blue)]/30 rounded-lg hover:bg-[var(--neon-blue)]/10 transition-colors flex-shrink-0"
				>
					<svg className="w-5 h-5 text-[var(--text-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
					</svg>
				</button>

				{/* Кнопка поиска - только на мобильных */}
				{!isSearchOpen && (
					<button
						onClick={() => setIsSearchOpen(!isSearchOpen)}
						className="md:hidden p-2 bg-[var(--bg-secondary)]/80 backdrop-blur-sm border border-[var(--neon-blue)]/30 rounded-lg hover:bg-[var(--neon-blue)]/10 transition-colors flex-shrink-0"
					>
						<Search className="w-5 h-5 text-[var(--text-primary)]" />
					</button>
				)}

				{/* Поле поиска - всегда видно на десктопе, показывается при клике на мобильных */}
				<div 
					ref={searchRef}
					className={`${isSearchOpen ? 'block' : 'hidden'} md:block flex-1 max-w-md`}
				>
					<SearchField onClose={() => setIsSearchOpen(false)} />
				</div>
			</div>

			{/* Ссылки и профиль */}
			<div className='flex items-center gap-2 sm:gap-4 flex-shrink-0'>
				<ThemeToggle />
				<HeaderLinks />
				<DynamicHeaderProfile />
			</div>
		</header>
	)
}
