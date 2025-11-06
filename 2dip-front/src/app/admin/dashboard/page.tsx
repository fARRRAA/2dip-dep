import { Suspense } from 'react'
import { AdminDashboard } from './AdminDashboard'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export default function AdminDashboardPage() {
	return (
		<div className="w-full">
			<div className="mb-6">
				<h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">Панель управления</h1>
				<p className="text-[var(--text-tertiary)] text-sm sm:text-base">
					Обзор системы и ключевые метрики
				</p>
			</div>

			<Suspense fallback={<SkeletonLoader className="h-96 rounded-md" />}>
				<AdminDashboard />
			</Suspense>
		</div>
	)
}
