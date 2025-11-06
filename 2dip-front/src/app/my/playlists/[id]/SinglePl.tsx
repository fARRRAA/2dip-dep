'use client'

import dynamic from 'next/dynamic'

import { SkeletonLoader } from '@/ui/SkeletonLoader'

const DynamicSinglePlaylist = dynamic(
	() => import('./SinglePlaylist').then(mod => mod.SinglePlaylist),
	{
		ssr: false,
		loading: () => (
			<div className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
				<SkeletonLoader
					count={3}
					className='h-28 rounded-md mb-6'
				/>
			</div>
		)
	}
)

export function SinglePl({ id }: { id: string }) {
	return <DynamicSinglePlaylist id={id} />
}
