import type { Dispatch, SetStateAction } from 'react'

interface Props {
	isLogin: boolean
	setIsLogin: Dispatch<SetStateAction<boolean>>
}

export function SwitchAuth({ isLogin, setIsLogin }: Props) {
	return (
		<div className='flex justify-center mb-4 sm:mb-6 relative'>
			{/* Неоновое свечение для активной кнопки */}
			<div className={`absolute bottom-0 left-12 h-[2px] bg-gradient-to-r from-[var(--neon-blue)]/60 to-[var(--neon-purple)]/60 transition-all duration-300 ${
				isLogin ? 'w-1/4 translate-x-0' : 'w-1/3 translate-x-full'
			}`} />
			
			<button
				type='button'
				className={`px-3 sm:px-4 py-2 font-semibold transition-all duration-300 relative z-10 text-sm sm:text-base ${
					isLogin 
						? 'text-[var(--neon-blue)]/90 drop-shadow-[0_0_4px_rgba(0,212,255,0.3)]' 
						: 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
				}`}
				onClick={() => setIsLogin(true)}
			>
				Вход
			</button>
			<button
				type='button'
				className={`px-3 sm:px-4 py-2 font-semibold transition-all duration-300 relative z-10 text-sm sm:text-base ${
					!isLogin 
						? 'text-[var(--neon-purple)]/80 drop-shadow-[0_0_4px_rgba(183,68,255,0.3)]' 
						: 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
				}`}
				onClick={() => setIsLogin(false)}
			>
				Регистрация
			</button>
		</div>
	)
}
