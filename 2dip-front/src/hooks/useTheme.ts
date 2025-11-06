"use client"

import { useCallback, useEffect, useState } from 'react'

export type ThemeMode = 'dark' | 'light'

const STORAGE_KEY = 'theme'

function getSystemTheme(): ThemeMode {
	if (typeof window === 'undefined') return 'dark'
	return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
		? 'light'
		: 'dark'
}

function applyTheme(theme: ThemeMode) {
	if (typeof document === 'undefined') return
	document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark')
}

export function useTheme() {
	const [theme, setTheme] = useState<ThemeMode>('dark')

	useEffect(() => {
		const saved = (typeof window !== 'undefined' && (localStorage.getItem(STORAGE_KEY) as ThemeMode)) || null
		const next = saved ?? getSystemTheme()
		setTheme(next)
		applyTheme(next)
	}, [])

	const toggle = useCallback(() => {
		setTheme(prev => {
			const next: ThemeMode = prev === 'dark' ? 'light' : 'dark'
			if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, next)
			applyTheme(next)
			return next
		})
	}, [])

	return { theme, toggle, setTheme }
}
