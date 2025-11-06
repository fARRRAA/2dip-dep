import { Controller, type UseFormReturn } from 'react-hook-form'

import { Field } from '@/ui/field/Field'
import { Textarea } from '@/ui/field/Textarea'
import { TagsField } from '@/ui/tags-field/TagsField'
import { UploadField } from '@/ui/upload-field/UploadField'
import { AccessStatusField } from '@/ui/access-status-field/AccessStatusField'

import { stripHtmlWithBreak } from '@/utils/strip-html'

import { UploadSkeleton } from './UploadSkeleton'
import { VideoFormRightSide } from './VideoFormRightSide'
import type { IVideoFormData } from '@/types/studio-video.types'

interface Props {
	isPending?: boolean
	form: UseFormReturn<IVideoFormData, any, any>
}

export function VideoForm({
	form: {
		formState: { errors },
		control,
		register,
		watch
	},
	isPending
}: Props) {
	return (
		<div className='grid grid-cols-1 lg:grid-cols-[2.5fr_1fr] gap-6 lg:gap-10'>
			{isPending ? (
				<UploadSkeleton />
			) : (
				<>
					{/* Основные поля */}
					<div className='space-y-6'>
						<Field
							label='Название:'
							type='text'
							registration={register('title', { required: 'Название обязательно!' })}
							error={errors.title?.message}
							placeholder='Введите название:'
						/>

						<Controller
							control={control}
							name='description'
							rules={{ required: 'Описание обязательно!' }}
							render={({ field: { onChange, value }, fieldState: { error } }) => (
								<Textarea
									label='Описание:'
									value={stripHtmlWithBreak(value || '')}
									onChange={e => onChange(e.target.value)}
									error={error?.message}
									placeholder='Введите описание:'
									rows={7}
								/>
							)}
						/>

						<Controller
							control={control}
							name='thumbnailUrl'
							render={({ field: { onChange, value }, fieldState: { error } }) => (
								<UploadField
									label='Заставка (необязательно):'
									onChange={onChange}
									value={value}
									error={error}
									folder='thumbnails'
									className='mb-5'
									sizePreview={[151, 82]}
								/>
							)}
						/>

						<Controller
							control={control}
							name='tags'
							render={({ field: { onChange, value }, fieldState: { error } }) => (
								<TagsField
									label='Теги:'
									onTagsChange={onChange}
									tags={value}
									error={error?.message}
								/>
							)}
						/>

						<AccessStatusField
							label='Статус доступа:'
							control={control}
							error={errors.accessStatus}
						/>
					</div>

					{/* Правая панель - превью */}
					<div className='lg:order-last'>
						<VideoFormRightSide watch={watch} />
					</div>
				</>
			)}
		</div>
	)
}
