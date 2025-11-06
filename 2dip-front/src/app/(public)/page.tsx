

import type { Metadata } from 'next'

import { ExploreSection } from './explore/ExploreSection'
import { TrendingSection } from './trending/TrendingSection'
import { videoService } from '@/services/video.service'

export const revalidate = 100

export const metadata: Metadata = {
	title: 'Home',
	description: 'Best video platform',
	alternates: {
		canonical: '/'
	},
	openGraph: {
		type: 'website',
		url: '/',
		title: 'RED Video'
	}
}

export default async function Home() {
	const data = await videoService.getTrendingVideos()
	const trendingVideos = data.data.slice(0, 4)

	return (
		<section>
			<TrendingSection trendingVideos={trendingVideos} />
			<ExploreSection />
		</section>
	)
}
