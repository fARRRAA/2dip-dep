'use client'

import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { STUDIO_PAGE } from '@/config/studio-page'

import { SidebarHeader } from './header/SidebarHeader'
import { SidebarMenu } from './menus/SidebarMenu'
import { SidebarSubscriptions } from './menus/subscriptions/SidebarSubscriptions'
import { MORE_SIDEBAR_DATA, SIDEBAR_DATA, STUDIO_SIDEBAR_DATA, ADMIN_SIDEBAR_DATA } from './sidebar.data'
import { useProfile } from '@/hooks/useProfile'
import { FeedbackModal } from '@/components/ui/feedback-modal/FeedbackModal'

const DynamicLogout = dynamic(() => import('./Logout').then(mod => mod.Logout), { ssr: false })


export function Sidebar({
	toggleSidebar,
	isShowedSidebar
}: {
	toggleSidebar: () => void
	isShowedSidebar: boolean
}) {
	const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false)
	const closeSidebar = () => {
		if (isShowedSidebar) {
			toggleSidebar()
		}
	}
	const pathname = usePathname()
	const { profile } = useProfile()

	// Создаём копию MORE_SIDEBAR_DATA с обработчиком клика для отзыва
	const feedbackMenuData = MORE_SIDEBAR_DATA.map(item => 
		item.label === 'Отправить отзыв' 
			? { ...item, onClick: () => setIsFeedbackModalOpen(true) }
			: item
	)



	return (
<aside
    className='p-4 sm:p-layout border-r border-border whitespace-nowrap relative z-[10] bg-[var(--content-bg)] flex flex-col min-h-screen'
    onClick={(e) => e.stopPropagation()}
>
			<div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-neon-blue/30 to-transparent opacity-50" />
			
			{/* Header - фиксированный */}
			<SidebarHeader toggleSidebar={toggleSidebar} isShowedSidebar={isShowedSidebar} />
			
			{/* Content без скролла */}
			<div className="flex-1 flex flex-col">
				<SidebarMenu
					menu={SIDEBAR_DATA}
					isShowedSidebar={isShowedSidebar}
					onCloseSidebar={closeSidebar}
				/>
				<SidebarSubscriptions />
				{profile?.channel?.id && (
					<>
						<SidebarMenu
							title='Студия'
							menu={STUDIO_SIDEBAR_DATA}
							isShowedSidebar={isShowedSidebar}
							onCloseSidebar={closeSidebar}
						/>
						<span className='h-[1px] bg-gradient-to-r from-transparent via-border-glow to-transparent my-5 w-full block' />
					</>
				)}
				{(profile?.role === 'ADMIN' || profile?.role === 'MODERATOR') && (
					<>
						<SidebarMenu
							title='Админ панель'
							menu={ADMIN_SIDEBAR_DATA}
							isShowedSidebar={isShowedSidebar}
							onCloseSidebar={closeSidebar}
						/>
						<span className='h-[1px] bg-gradient-to-r from-transparent via-neon-purple/30 to-transparent my-5 w-full block' />
					</>
				)}
				

				
				{/* Footer section */}
				<div className="mt-4 flex-shrink-0">
					<SidebarMenu
						title='Поддержка'
						menu={feedbackMenuData}
						isShowedSidebar={isShowedSidebar}
						onCloseSidebar={closeSidebar}
					/>

					<div className="px-3 mt-2">
						<DynamicLogout />
					</div>
				</div>
			</div>

			{/* Feedback Modal */}
			<FeedbackModal 
				isOpen={isFeedbackModalOpen} 
				onClose={() => setIsFeedbackModalOpen(false)} 
			/>
		</aside>
	)
}