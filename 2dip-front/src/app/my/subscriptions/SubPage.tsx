'use client'

import dynamic from 'next/dynamic'

import { SkeletonLoader } from '@/ui/SkeletonLoader'

const DynamicSubscriptionsPage = dynamic(
	() => import('./SubscriptionsPage').then(mod => mod.SubscriptionsPage),
	{
		ssr: false,
		loading: () => (
			<div className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
				<SkeletonLoader
					count={3}
					className='h-36 rounded-md'
				/>
			</div>
		)
	}
)

export function SubPage() {
	return <DynamicSubscriptionsPage />
}
