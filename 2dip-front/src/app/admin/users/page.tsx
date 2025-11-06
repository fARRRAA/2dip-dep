import { Suspense } from 'react'
import { UsersList } from './UsersList'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export default function AdminUsersPage() {
	return (
		<div className="w-full">
			<div className="mb-6">
				<h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">Управление пользователями</h1>
				<p className="text-[var(--text-tertiary)] text-sm sm:text-base">
					Просматривайте, редактируйте и управляйте пользователями системы
				</p>
			</div>

			<Suspense fallback={<SkeletonLoader className="h-96 rounded-md" />}>
				<UsersList />
			</Suspense>
		</div>
	)
}
