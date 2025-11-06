'use client'

import { Video } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { VideoAccessStatus } from '@/types/video.types'

const DynamicStudioVideoList = dynamic(
	() => import('./StudioVideoList').then(mod => mod.StudioVideoList),
	{
		ssr: false,
		loading: () => (
			<div>
				<SkeletonLoader
					count={3}
					className='h-32 rounded-md mb-8'
				/>
			</div>
		)
	}
)

const TABS = [
	{ key: 'all', label: 'Все видео' },
	{ key: VideoAccessStatus.PUBLIC, label: 'Публичные' },
	{ key: VideoAccessStatus.UNLISTED, label: 'По ссылке' },
	{ key: VideoAccessStatus.PRIVATE, label: 'Приватные' }
]

export function StudioVideoListPage() {
	const [activeTab, setActiveTab] = useState('all')

	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5'>
			<Heading
				Icon={Video}
				isPageHeading
				className='mb-8'
			>
				Контент
			</Heading>
			
			{/* Вкладки */}
			<div className='border-b border-border mb-6'>
				<nav className='flex flex-wrap gap-2 sm:gap-4 lg:space-x-8'>
					{TABS.map(tab => (
						<button
							key={tab.key}
							onClick={() => setActiveTab(tab.key)}
							className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
								activeTab === tab.key
									? 'border-primary text-primary'
									: 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
							}`}
						>
							{tab.label}
						</button>
					))}
				</nav>
			</div>

			<DynamicStudioVideoList 
				accessStatus={activeTab === 'all' ? undefined : activeTab}
			/>
		</section>
	)
}
