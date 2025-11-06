'use client'

import { Heart } from 'lucide-react'

import { Heading } from '@/ui/Heading'

import { SubscriptionsTabs } from './SubscriptionsTabs'

export function SubscriptionsPage() {
	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<Heading isPageHeading
					Icon={Heart}
					className='mb-7'>Подписки</Heading>
			<SubscriptionsTabs />
		</section>
	)
}
