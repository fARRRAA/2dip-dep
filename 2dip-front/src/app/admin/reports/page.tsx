import { Suspense } from 'react'
import { ReportsList } from './ReportsList'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export default function AdminReportsPage() {
	return (
		<div className="w-full">
			<div className="mb-6">
				<h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">Управление жалобами</h1>
				<p className="text-[var(--text-secondary)] text-sm sm:text-base">
					Просматривайте и обрабатывайте жалобы пользователей на контент и других пользователей
				</p>
			</div>

			<Suspense fallback={<SkeletonLoader className="h-96 rounded-md" />}>
				<ReportsList />
			</Suspense>
		</div>
	)
}
