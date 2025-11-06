"use client"

import { useEffect } from 'react'
import type { ThemeMode } from '@/hooks/useTheme'

const STORAGE_KEY = 'theme'

export function ThemeInit() {
	useEffect(() => {
		const saved = (localStorage.getItem(STORAGE_KEY) as ThemeMode | null)
		let theme: ThemeMode = 'dark'
		if (saved) {
			theme = saved
		} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
			theme = 'light'
		}
		document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark')
	}, [])
	return null
}
