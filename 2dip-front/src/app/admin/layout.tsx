'use client'

import { useProfile } from '@/hooks/useProfile'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AdminNav } from '@/components/ui/admin-nav/AdminNav'
import { Layout } from '@/components/layout/Layout'
import { adminService } from '@/services/admin.service'

export default function AdminLayout({
	children
}: {
	children: React.ReactNode
}) {
	const { profile, isLoading } = useProfile()
	const router = useRouter()
	const [accessChecked, setAccessChecked] = useState(false)
	const [hasAccess, setHasAccess] = useState(false)

	useEffect(() => {
		const checkAccess = async () => {
			console.log('Admin layout - проверка доступа:', { isLoading, profile: profile?.email, role: profile?.role })
			
			if (!isLoading && profile) {
				try {
					const response = await adminService.checkAccess()
					console.log('Admin layout - ответ checkAccess:', response.data)
					setHasAccess(response.data.hasAccess)
				} catch (error) {
					console.error('Ошибка проверки доступа:', error)
					setHasAccess(false)
				} finally {
					setAccessChecked(true)
				}
			} else if (!isLoading && !profile) {
				console.log('Admin layout - нет профиля')
				setAccessChecked(true)
				setHasAccess(false)
			}
		}

		checkAccess()
	}, [profile, isLoading])

	useEffect(() => {
		if (accessChecked && !hasAccess) {
			router.push('/')
		}
	}, [accessChecked, hasAccess, router])

	if (isLoading || !accessChecked) {
		return (
			<Layout>
				<div className="flex items-center justify-center min-h-screen">
					<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
				</div>
			</Layout>
		)
	}

	if (!hasAccess) {
		return null
	}

	return (
		<Layout>
			<div className="min-h-screen bg-background">
				<AdminNav />
				<main className="p-4 sm:p-6">
					<div className="w-full max-w-7xl mx-auto">
						{children}
					</div>
				</main>
			</div>
		</Layout>
	)
}