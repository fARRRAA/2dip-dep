import cn from 'clsx'
import Link from 'next/link'

import type { IMenuItemProps } from './menu.types'

export function MenuItem({ item, isActive, isShowedSidebar, onCloseSidebar }: IMenuItemProps) {
	const handleClick = (e: React.MouseEvent) => {
		// Если есть onClick, вызываем его вместо перехода по ссылке
		if (item.onClick) {
			e.preventDefault()
			item.onClick()
			// Закрываем сайдбар на мобильных устройствах
			if (onCloseSidebar && window.innerWidth < 768) {
				onCloseSidebar()
			}
			return
		}

		// Закрываем сайдбар на мобильных устройствах при клике на ссылку
		if (onCloseSidebar && window.innerWidth < 768) {
			onCloseSidebar()
		}
	}

	return (
		<li className="relative group">
			{/* Неоновый эффект при hover */}
			<div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-blue/5 to-neon-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
			
			<Link
				href={item.link}
				onClick={handleClick}
				className={cn(
					'relative py-3 px-3 flex items-center rounded-lg transition-all duration-300',
					{
						'bg-gradient-to-r from-primary/10 to-transparent': isActive,
						'hover:translate-x-1': !isActive,
						'justify-center': !isShowedSidebar,
						'gap-5': isShowedSidebar
					}
				)}
				title={item.label}
			>
				<item.icon
					className={cn('min-w-6 transition-all duration-300', {
						'group-hover:text-neon-blue group-hover:rotate-6 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(0,212,255,0.5)]': !isActive,
						'text-primary drop-shadow-[0_0_12px_rgba(239,68,68,0.6)]': isActive && !isShowedSidebar,
						'text-primary': isActive
					})}
				/>
				<span
					className={cn('border-b transition-all duration-300', {
						'border-primary group-hover:border-neon-blue': isActive,
						'border-transparent group-hover:border-neon-blue/50': !isActive,
						'hidden': !isShowedSidebar
					})}
				>
					{item.label}
				</span>
			</Link>
			{item.isBottomBorder && <span className='h-[1px] bg-gradient-to-r from-transparent via-border-glow to-transparent my-5 w-full block' />}
		</li>
	)
}
