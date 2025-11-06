'use client'

import cn from 'clsx'
import { type PropsWithChildren, useEffect, useState } from 'react'

import { Content } from './content/Content'
import { Sidebar } from './sidebar/Sidebar'
import { authService } from '@/services/auth.service'

import styles from './Layout.module.scss'

export function Layout({ children }: PropsWithChildren<unknown>) {
	const [isShowedSidebar, setIsShowedSidebar] = useState(true)

	const toggleSidebar = () => {
		setIsShowedSidebar(!isShowedSidebar)
	}

	useEffect(() => {
		authService.initializeAuth()
		
		// Автоматически открываем сайдбар на десктопе
		const handleResize = () => {
			if (window.innerWidth >= 768) {
				setIsShowedSidebar(true)
			} else {
				setIsShowedSidebar(false)
			}
		}
		
		// Проверяем размер экрана при загрузке
		handleResize()
		
		// Добавляем слушатель изменения размера окна
		window.addEventListener('resize', handleResize)
		
		return () => {
			window.removeEventListener('resize', handleResize)
		}
	}, [])

	const handleOverlayClick = () => {
		if (isShowedSidebar && window.innerWidth < 768) {
			toggleSidebar()
		}
	}

	return (
		<main 
			className={cn(
				'flex min-h-screen relative h-full',
				styles.initialSidebar,
				isShowedSidebar ? styles.showedSidebar : styles.hidedSidebar
			)}
			onClick={handleOverlayClick}
		>
			{/* Неоновые светящиеся элементы */}
			<div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
				<div className="absolute top-20 left-20 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse" />
				<div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
				<div className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-pink/5 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
			</div>
			
			
			<Sidebar
				toggleSidebar={toggleSidebar}
				isShowedSidebar={isShowedSidebar}
			/>
			<Content toggleSidebar={toggleSidebar}>{children}</Content>
		</main>
	)
}
