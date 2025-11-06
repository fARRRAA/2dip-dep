import type { Metadata } from 'next'

import { ChannelPage } from './ChannelPage'
import { ChannelVideos } from './ChannelVideos'
import { channelService } from '@/services/channel.service'
import type { TPageSlugProp } from '@/types/page.types'

export const revalidate = 100

export async function generateMetadata({ params }: TPageSlugProp): Promise<Metadata> {
	const slug = (await params).slug
	const data = await channelService.bySlug(slug)
	const channel = data.data

	return {
		title: channel.user.name,
		description: channel.description,
		openGraph: {
			type: 'profile',
			images: [channel.bannerUrl]
		}
	}
}

export async function generateStaticParams() {
	const { data } = await channelService.getAll()

	return data.map(channel => ({
		slug: channel.slug
	}))
}

export default async function Page({ params }: TPageSlugProp) {
	const slug = (await params).slug
	const data = await channelService.bySlug(slug)
	const channel = data.data

	return (
		<div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<ChannelPage channel={channel} />
			{!!channel.videos.length && <ChannelVideos videos={channel.videos} />}
		</div>
	)
}
