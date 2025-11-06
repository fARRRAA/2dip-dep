'use client'

import * as m from 'framer-motion/m'
import { X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useHotkeys } from 'react-hotkeys-hook'

import { Heading } from '@/ui/Heading'

import { STUDIO_PAGE } from '@/config/studio-page'

import { CreateVideoForm } from './CreateVideoForm'
import { DragNDropVideo } from './DragNDropVideo'
import { ProgressVideoProcessing } from './ProgressVideoProcessing'
import type { IVideoFormData } from '@/types/studio-video.types'
import { VideoAccessStatus } from '@/types/video.types'

export function UploadVideoMain() {
	const router = useRouter()
	const form = useForm<IVideoFormData>({
		mode: 'onChange',
		defaultValues: {
			title: '',
			description: '',
			thumbnailUrl: '',
			videoFileName: '',
			tags: [],
			maxResolution: undefined,
			accessStatus: VideoAccessStatus.PUBLIC
		}
	})

	const [isReadyToPublish, setIsReadyToPublish] = useState(false)

	const fileName = form.watch('videoFileName')

	const handleClose = () => {
		form.reset()
		router.push(STUDIO_PAGE.HOME)
	}

	const handleThumbnailGenerated = useCallback((thumbnailUrl: string) => {
		// Автоматически устанавливаем сгенерированный thumbnail в форму
		form.setValue('thumbnailUrl', thumbnailUrl)
	}, [form])

	useHotkeys('esc', e => {
		e.preventDefault()
		handleClose()
	})

	return (
		<div 
			className='absolute inset-0 flex items-center justify-center bg-[var(--bg-primary)]/50 z-50 p-4'
			onClick={handleClose}
		>
			<m.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				exit={{ opacity: 0, scale: 0.9 }}
				transition={{ duration: 0.3 }}
				className='relative w-full max-w-4xl max-h-[90vh] overflow-y-auto'
				onClick={e => e.stopPropagation()}
			>
				<div className='bg-[var(--bg-secondary)] rounded-lg p-4 sm:p-6'>
					<div className='flex justify-between items-center border-b border-[var(--border-primary)] pb-4 sm:pb-5'>
						<Heading classNameHeading='text-lg sm:text-xl'>
							Загрузить видео
						</Heading>
						<button
							onClick={handleClose}
							className='text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors'
							title='Закрыть форму'
						>
							<X size={20} className='sm:w-6 sm:h-6' />
						</button>
					</div>

					<div className='mt-6'>
						{!fileName && <DragNDropVideo reset={form.reset} />}

						<ProgressVideoProcessing
							isReadyToPublish={isReadyToPublish}
							setIsReadyToPublish={setIsReadyToPublish}
							fileName={fileName}
							onThumbnailGenerated={handleThumbnailGenerated}
						/>

						{!!fileName && (
							<CreateVideoForm
								form={form}
								isReadyToPublish={isReadyToPublish}
							/>
						)}
					</div>
				</div>
			</m.div>
		</div>
	)
}
