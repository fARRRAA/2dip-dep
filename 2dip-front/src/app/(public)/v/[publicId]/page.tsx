import type { Metadata } from 'next'

import { stripHtml } from '@/utils/strip-html'

import { VideoPageClient } from './VideoPageClient'
import { videoService } from '@/services/video.service'
import type { TPagePublicIdProp } from '@/types/page.types'

export const revalidate = 100

export async function generateMetadata({ params }: TPagePublicIdProp): Promise<Metadata> {
	const publicId = (await params).publicId
	
	try {
		const data = await videoService.byPublicId(publicId)
		const video = data.data

		return {
			title: video.title,
			description: stripHtml(video.description).slice(0, 150),
			openGraph: {
				type: 'video.other',
				images: [video.thumbnailUrl]
			}
		}
	} catch (error) {
		return {
			title: 'Видео недоступно',
			description: 'Это видео недоступно для просмотра'
		}
	}
}

export async function generateStaticParams() {
	try {
		const data = await videoService.getAll()
		return data.data.videos.map(video => ({
			publicId: video.publicId
		}))
	} catch (error) {
		return []
	}
}

export default async function VideoPage({ params }: TPagePublicIdProp) {
	const publicId = (await params).publicId

	return <VideoPageClient publicId={publicId} />
}
