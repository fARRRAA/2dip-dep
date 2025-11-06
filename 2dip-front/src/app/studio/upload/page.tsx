import type { Metadata } from 'next'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { UploadVideoMain } from './UploadVideoMain'

export const metadata: Metadata = {
	title: 'UploadVideo',
	...NO_INDEX_PAGE
}

export default function UploadVideoPage() {
	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<UploadVideoMain />
		</section>
	)
}
