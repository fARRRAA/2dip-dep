"use client"

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { useState } from 'react'

export function ThemeToggle() {
	const { theme, toggle } = useTheme()
	const [isAnimating, setIsAnimating] = useState(false)

	const handleToggle = () => {
		if (theme === 'dark') {
			setIsAnimating(true)
			// Сбрасываем анимацию через 3.6 секунды (1.2s * 3 оборота)
			setTimeout(() => setIsAnimating(false), 3600)
		}
		toggle()
	}

	return (
		<button
			onClick={handleToggle}
			aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
			className="p-2 rounded-lg border border-[var(--border-secondary)] bg-[var(--bg-secondary)]/70 hover:bg-[var(--bg-tertiary)] transition-all duration-300 group hover:scale-105 hover:shadow-[0_0_15px_rgba(0,212,255,0.2)]"
		>
			{theme === 'dark' ? (
				<Sun 
					size={18} 
					className={`text-[var(--text-primary)] transition-all duration-300 ${
						isAnimating ? 'sun-spin-animation' : 'group-hover:scale-110 group-hover:rotate-12'
					}`}
				/>
			) : (
				<Moon 
					size={18} 
					className="text-[var(--text-primary)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 moon-glow-animation" 
				/>
			)}
		</button>
	)
}
