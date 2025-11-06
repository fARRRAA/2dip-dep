'use client'

import { Compass } from 'lucide-react'
import dynamic from 'next/dynamic'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

const DynamicExplore = dynamic(() => import('./Explore').then(mod => mod.Explore), {
	ssr: false,
	loading: () => (
		<section className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
			<SkeletonLoader
				count={6}
				className='h-36 rounded-md'
			/>
		</section>
	)
})
export function ExploreSection() {
	return (
		<section className='pb-5'>
				<Heading Icon={Compass} isPageHeading={true}>Главная</Heading>
			<DynamicExplore />
		</section>
	)
}
