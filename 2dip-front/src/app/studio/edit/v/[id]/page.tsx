import type { Metadata } from 'next'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { EditVideoForm } from './EditVideoForm'

export const metadata: Metadata = {
	title: 'Edit video',
	...NO_INDEX_PAGE
}

export default function EditVideoPage() {
	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<EditVideoForm />
		</section>
	)
}
