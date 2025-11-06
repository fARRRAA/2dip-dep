'use client'

import { useMutation } from '@tanstack/react-query'
import * as m from 'framer-motion/m'
import { X } from 'lucide-react'
import type { RefObject } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'
import { useHotkeys } from 'react-hotkeys-hook'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { Button } from '@/ui/button/Button'
import { Field } from '@/ui/field/Field'

import { playlistService } from '@/services/playlist.service'
import type { IPlaylistData } from '@/types/playlist.types'

interface Props {
	refetch: () => void
	onClose: () => void
	ref: RefObject<any | null>
}

export function CreatePlaylist({ refetch, onClose, ref }: Props) {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset
	} = useForm<IPlaylistData>({
		mode: 'onChange'
	})

	useHotkeys('esc', e => {
		e.preventDefault()
		onClose()
	})

	const { mutate, isPending } = useMutation({
		mutationKey: ['create a playlist'],
		mutationFn: (data: IPlaylistData) => playlistService.createPlaylist(data),
		async onSuccess() {
			refetch()
			reset()
			onClose()
			const { toast } = await import('react-hot-toast')
			toast.success('Плейлист успешно создан!')
		},
		async onError() {
			const { toast } = await import('react-hot-toast')
			toast.error('Плейлист имеет ошибку!')
		}
	})

	const onSubmit: SubmitHandler<IPlaylistData> = data => {
		mutate(data)
	}

	return (
		<div className="fixed inset-0 flex items-center justify-center z-50" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
			<m.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }} style={{ position: 'relative', width: '26rem' }}>
				<div className='bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded-lg p-6' ref={ref}>
					<button onClick={onClose} className='absolute top-2 right-2 text-[var(--text-primary)] hover:text-[var(--neon-blue)] transition-colors' title='Close a modal'>
						<X />
					</button>
					<Heading classNameHeading='text-xl text-[var(--text-primary)]'>Создать плейлист</Heading>
					<form onSubmit={handleSubmit(onSubmit)}>
						{isPending ? (
							<SkeletonLoader count={2} />
						) : (
							<>
								<Field label='Название' type='text' registration={register('title', { required: 'Название обязательно!' })} error={errors.title?.message} placeholder='Введите название:' />
								<Field label='ID видео (из url)' type='text' registration={register('videoPublicId', { minLength: { value: 10, message: 'ID видео должно быть ровно 10 символов!' }, maxLength: { value: 10, message: 'ID видео должно быть ровно 10 символов!' } })} error={errors.videoPublicId?.message} placeholder='Введите ID видео (необязательно):' />
							</>
						)}
						<div className='text-center mt-4'>
							<Button type='submit' isLoading={isPending}>Создать</Button>
						</div>
					</form>
				</div>
			</m.div>
		</div>
	)
}
