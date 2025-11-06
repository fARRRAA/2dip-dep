import Image from 'next/image'
import type { UseFormWatch } from 'react-hook-form'

import type { IVideoFormData } from '@/types/studio-video.types'

interface Props {
	watch: UseFormWatch<IVideoFormData>
}

export function VideoFormRightSide({ watch }: Props) {
	return (
		<div className='w-full max-w-sm mx-auto lg:max-w-none'>
			<div className='bg-[var(--bg-secondary)] rounded-md overflow-hidden'>
				{watch('thumbnailUrl') ? (
					<Image
						alt='Uploaded thumbnail'
						src={watch('thumbnailUrl')!}
						width={249}
						height={140}
						className='w-full h-auto'
					/>
				) : (
					<div className='w-full h-[140px] bg-[var(--bg-tertiary)] font-medium text-sm flex items-center justify-center text-center px-2 text-[var(--text-primary)]'>
						{watch('videoFileName') ? 'Генерируется заставка из видео...' : 'Добавьте заставку или загрузите видео'}
					</div>
				)}
				<div className='text-sm p-3'>
					<span className='text-[var(--text-secondary)] text-[0.9rem] block mb-1'>Имя файла:</span>
					<span className='text-[var(--text-primary)] break-all'>{watch('videoFileName')}</span>
				</div>
			</div>
		</div>
	)
}
