import { Settings } from 'lucide-react'
import type { Metadata } from 'next'

import { Heading } from '@/ui/Heading'

import { NO_INDEX_PAGE } from '@/constants/seo.constants'

import { SettingsForm } from './SettingsForm'

export const metadata: Metadata = {
	title: 'Settings',
	...NO_INDEX_PAGE
}

export default function SettingsPage() {
	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<Heading
				Icon={Settings}
				isPageHeading
				className='mb-7'
			>
				Настройки
			</Heading>

			<SettingsForm />
		</section>
	)
}
