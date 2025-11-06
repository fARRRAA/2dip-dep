import * as m from 'framer-motion/m'
import { Upload } from 'lucide-react'
import { type ChangeEvent, type DragEvent, useState } from 'react'
import type { UseFormReset } from 'react-hook-form'
import { twMerge } from 'tailwind-merge'

import { useUpload } from '@/ui/upload-field/useUpload'

import type { IVideoFormData } from '@/types/studio-video.types'

interface Props {
	reset: UseFormReset<IVideoFormData>
}

export function DragNDropVideo({ reset }: Props) {
	const { uploadFile, isLoading: isUploading } = useUpload({
		// 3gb
		maxFileSize: 3 * 1024 * 1024 * 1024,
		folder: 'videos',
		async onSuccess(data) {
			const file = data[0]
			if (!file) return

			reset({
				videoFileName: file.name,
				maxResolution: file.maxResolution,
				title: file.name,
				description: '',
				thumbnailUrl: '',
				tags: []
			})

			const { toast } = await import('react-hot-toast')
			toast.success('Файл успешно загружен!')
		},
		async onError() {
			const { toast } = await import('react-hot-toast')
			toast.error('Ошибка при загрузке видео!')
		}	
	})

	const [isDragging, setIsDragging] = useState(false)

	const handleDragOver = (e: DragEvent) => {
		e.preventDefault()
		setIsDragging(true)
	}

	const handleDragLeave = () => setIsDragging(false)

	const handleDrop = (e: DragEvent) => {
		e.preventDefault()
		setIsDragging(false)
		const file = e.dataTransfer.files?.[0]
		if (file) uploadFile({ target: { files: [file] } } as unknown as ChangeEvent<HTMLInputElement>)
	}

	return isUploading ? (
		<m.div
			initial={{ opacity: 0, scale: 0.9 }}
			animate={{ opacity: 1, scale: 1 }}
			className="flex flex-col items-center justify-center py-12 sm:py-16"
		>
			<div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-[var(--neon-blue)]/30 border-t-[var(--neon-blue)] rounded-full animate-spin mb-4 sm:mb-6"></div>
			<p className="text-[var(--text-primary)] text-base sm:text-lg font-medium">Загрузка видео...</p>
			<p className="text-[var(--text-secondary)] text-sm mt-2">Пожалуйста, подождите</p>
		</m.div>
	) : (
		<label
			className={twMerge(
				'flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-12 h-64 sm:h-80 border-2 border-dashed border-[var(--border-primary)]/50 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 bg-[var(--bg-tertiary)]/40 backdrop-blur-sm',
				isDragging 
					? 'border-[var(--neon-blue)] bg-[var(--neon-blue)]/10 scale-105' 
					: 'hover:border-[var(--neon-purple)] hover:bg-[var(--neon-purple)]/5 hover:scale-102'
			)}
			onDragOver={handleDragOver}
			onDragLeave={handleDragLeave}
			onDrop={handleDrop}
		>
			{/* Иконка загрузки */}
			<div className={twMerge(
				"mb-4 sm:mb-6 transition-all duration-300",
				isDragging ? "text-[var(--neon-blue)] scale-110" : "text-[var(--text-secondary)] group-hover:text-[var(--neon-purple)]"
			)}>
				<Upload size={48} className='sm:w-16 sm:h-16' />
			</div>
			
			{/* Текст */}
			<div className="text-center space-y-2">
				<p className={twMerge(
					"text-base sm:text-lg font-medium transition-colors duration-300",
					isDragging ? "text-[var(--neon-blue)]" : "text-[var(--text-primary)]"
				)}>
					{isDragging ? 'Отпустите файл здесь' : 'Перетащите видео сюда'}
				</p>
				<p className="text-[var(--text-secondary)] text-sm">
					или <span className="text-[var(--neon-blue)] font-medium">нажмите для выбора</span>
				</p>
				<div className="text-[var(--text-tertiary)] text-xs mt-4 space-y-1">
					<p>Поддерживаемые форматы: MP4, AVI, MOV, WMV</p>
					<p>Максимальный размер: 3GB</p>
				</div>
			</div>
			
			<input
				type='file'
				accept='video/*'
				className='hidden'
				onChange={uploadFile}
			/>
		</label>
	)
}
