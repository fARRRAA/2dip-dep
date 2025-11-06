'use client'

import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'

import { PAGE } from '@/config/public-page.config'

import { useProfile } from '@/hooks/useProfile'

import { Button } from './ui/button/Button'
import { channelService } from '@/services/channel.service'

export function SubscribeButton({ slug }: { slug: string }) {
	const { profile, refetch } = useProfile()
	const router = useRouter()

	const { mutate, isPending } = useMutation({
		mutationKey: ['subscribe'],
		mutationFn: () => channelService.toggleSubscribe(slug),
		onSuccess: () => {
			refetch()
		}
	})

	const clickHandler = () => {
		if (profile) {
			mutate()
		} else {
			router.push(PAGE.AUTH)
		}
	}

	const isSubscribed = profile?.subscriptions.some(sub => sub.slug === slug)
	const isOwnChannel = profile?.channel?.slug === slug

	// Не показываем кнопку подписки для собственного канала
	if (isOwnChannel) {
		return null
	}

	return (
		<Button
			onClick={clickHandler}
			variant={isSubscribed ? 'secondary' : 'primary'}
		>
			{isPending ? 'Подписка...' : isSubscribed ? 'Подписан' : 'Подписаться'}
		</Button>
	)
}
