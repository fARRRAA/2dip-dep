import { Menu } from 'lucide-react'

import { Logo } from './Logo'

export function SidebarHeader({ 
	toggleSidebar, 
	isShowedSidebar 
}: { 
	toggleSidebar: () => void
	isShowedSidebar: boolean
}) {
	return (
		<div className='flex items-center gap-6 mb-12 relative z-[1]'>
			<button
				className='opacity-85 hover:opacity-100 transition-opacity'
				onClick={toggleSidebar}
				title='Переключить боковую панель'
			>
				<Menu />
			</button>

			{isShowedSidebar && <Logo />}
		</div>
	)
}
