'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Users, Video, Flag, BarChart3, Settings } from 'lucide-react'
import cn from 'clsx'

const navItems = [
	{
		href: '/admin/dashboard',
		label: 'Панель управления',
		icon: BarChart3
	},
	{
		href: '/admin/users',
		label: 'Пользователи',
		icon: Users
	},
	{
		href: '/admin/videos',
		label: 'Видео',
		icon: Video
	},
	{
		href: '/admin/reports',
		label: 'Жалобы',
		icon: Flag
	}
]

export function AdminNav() {
	const pathname = usePathname()

	return (
		<nav className="bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex flex-wrap gap-2 sm:gap-4 lg:space-x-8">
					{navItems.map((item) => {
						const Icon = item.icon
						const isActive = pathname === item.href

						return (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									'flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-3 sm:py-4 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap',
									isActive
										? 'border-blue-500 text-blue-400'
										: 'border-transparent text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:border-[var(--border-secondary)]'
								)}
							>
								<Icon size={14} className='sm:w-4 sm:h-4' />
								<span className='hidden sm:inline'>{item.label}</span>
								<span className='sm:hidden'>{item.label.split(' ')[0]}</span>
							</Link>
						)
					})}
				</div>
			</div>
		</nav>
	)
}
