import { Suspense } from 'react'
import { VideosList } from './VideosList'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export default function AdminVideosPage() {
	return (
		<div className="w-full">
			<div className="mb-6">
				<h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-2">Управление видео</h1>
				<p className="text-[var(--text-tertiary)] text-sm sm:text-base">
					Просматривайте, редактируйте и управляйте видео в системе
				</p>
			</div>

			<Suspense fallback={<SkeletonLoader className="h-96 rounded-md" />}>
				<VideosList />
			</Suspense>
		</div>
	)
}
