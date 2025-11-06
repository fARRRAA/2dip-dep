'use client'

import cn from 'clsx'
import { AnimatePresence, m } from 'framer-motion'
import { Controller, type Control, type FieldError } from 'react-hook-form'

import { useOutside } from '@/hooks/useOutside'

import { VideoAccessStatus } from '@/types/video.types'
import type { IVideoFormData } from '@/types/studio-video.types'

interface Props {
	label: string
	control: Control<IVideoFormData>
	error?: FieldError
}

const ACCESS_STATUS_OPTIONS = [
	{
		value: VideoAccessStatus.PUBLIC,
		label: 'Публичный',
		description: 'Видео доступно всем пользователям'
	},
	{
		value: VideoAccessStatus.UNLISTED,
		label: 'По ссылке',
		description: 'Видео доступно только по прямой ссылке'
	},
	{
		value: VideoAccessStatus.PRIVATE,
		label: 'Приватный',
		description: 'Видео доступно только вам'
	}
]

export function AccessStatusField({ label, control, error }: Props) {
	const { isShow, ref, setIsShow } = useOutside(false)

	return (
		<div className='mb-6 relative z-10'>
			<label>
				<span className='block text-gray-400 font-semibold mb-2'>{label}</span>
				<Controller
					control={control}
					name='accessStatus'
					defaultValue={VideoAccessStatus.PUBLIC} // ← можно так, но лучше через defaultValues
					render={({ field: { onChange, value } }) => {
						const selectedOption = ACCESS_STATUS_OPTIONS.find(option => option.value === value) || ACCESS_STATUS_OPTIONS[0]

						return (
							<div className='relative' ref={ref}>
								<button
									type='button'
									onClick={() => setIsShow(!isShow)}
									className={cn(
										'w-full px-3 py-3 border rounded shadow-sm transition-colors focus:outline-none focus:ring-0 focus:border-gray-500 bg-transparent text-left',
										error ? 'border-red-500' : 'border-border',
										'hover:border-gray-500'
									)}
								>
									<div>
										<div className='font-medium'>{selectedOption.label}</div>
										<div className='text-sm text-gray-400'>{selectedOption.description}</div>
									</div>
								</button>

								<AnimatePresence>
									{isShow && (
										<m.div
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: 10 }}
											transition={{ duration: 0.3 }}
											className='absolute top-full left-0 right-0 z-50 mt-1 bg-gray-800 border border-border rounded shadow-lg'
										>
											{ACCESS_STATUS_OPTIONS.map(option => (
												<button
													key={option.value}
													type='button'
													onClick={() => {
														onChange(option.value)
														setIsShow(false)
													}}
													className={cn(
														'w-full px-4 py-4 text-left transition-colors hover:bg-gray-700',
														{
															'bg-gray-700': option.value === value,
														}
													)}
												>
													<div className='font-medium'>{option.label}</div>
													<div className='text-sm text-gray-400'>{option.description}</div>
												</button>
											))}
										</m.div>
									)}
								</AnimatePresence>
							</div>
						)
					}}
				/>
			</label>
			{error && <p className='text-red-500 text-sm mt-1'>{error.message}</p>}
		</div>
	)
}

