'use client'

import dynamic from 'next/dynamic'

import { Button } from '@/ui/button/Button'
import { Field } from '@/ui/field/Field'
import { Textarea } from '@/ui/field/Textarea'

import { useSettings } from './useSettings'

const DynamicSettingsMediaFields = dynamic(() =>
	import('./SettingsMediaFields').then(mod => mod.SettingsMediaFields)
)

const DynamicSettingsMediaFieldsMobile = dynamic(() =>
	import('./SettingsMediaFieldsMobile').then(mod => mod.SettingsMediaFieldsMobile)
)

export function SettingsForm() {
	const {
		formObject: {
			handleSubmit,
			register,
			formState: { errors },
			control
		},
		isLoading,
		isProfileLoading,
		onSubmit
	} = useSettings()

	if (isProfileLoading) return <div className="text-[var(--text-primary)]">Загрузка...</div>

	return (
		<div className='w-full max-w-4xl'>
			<form onSubmit={handleSubmit(onSubmit)}>
				{/* Десктопная версия - две колонки */}
				<div className='hidden lg:grid grid-cols-2 gap-10'>
					<div>
						<Field
							label='Почта:'
							type='email'
							registration={register('email', { required: 'Email is required!' })}
							error={errors.email?.message}
							placeholder='Введите email:'
						/>
						<Field
							label='Пароль'
							type='password'
							registration={register('password')}
							error={errors.password?.message}
							placeholder='Введите пароль:'
						/>
						<Field
							label='Имя'
							type='text'
							registration={register('name')}
							error={errors.name?.message}
							placeholder='Введите имя:'
						/>
						<Field
							label='Slug (алиас)'
							type='text'
							registration={register('channel.slug')}
							error={errors.channel?.slug?.message}
							placeholder='Введите slug:'
						/>
						<Textarea
							label='Описание'
							registration={register('channel.description')}
							error={errors.channel?.description?.message}
							placeholder='Введите описание:'
							rows={4}
						/>
					</div>

					<DynamicSettingsMediaFields control={control} />
				</div>

				{/* Мобильная и планшетная версия - одна колонка */}
				<div className='lg:hidden'>
					{/* Основные поля */}
					<div className='space-y-6 mb-8'>
						<Field
							label='Почта:'
							type='email'
							registration={register('email', { required: 'Email is required!' })}
							error={errors.email?.message}
							placeholder='Введите email:'
						/>
						<Field
							label='Пароль'
							type='password'
							registration={register('password')}
							error={errors.password?.message}
							placeholder='Введите пароль:'
						/>
						<Field
							label='Имя'
							type='text'
							registration={register('name')}
							error={errors.name?.message}
							placeholder='Введите имя:'
						/>
						<Field
							label='Slug (алиас)'
							type='text'
							registration={register('channel.slug')}
							error={errors.channel?.slug?.message}
							placeholder='Введите slug:'
						/>
						<Textarea
							label='Описание'
							registration={register('channel.description')}
							error={errors.channel?.description?.message}
							placeholder='Введите описание:'
							rows={4}
						/>
					</div>

					{/* Медиа поля */}
					<div className='border-t border-[var(--border-primary)] pt-8 mb-8'>
						<h3 className='text-lg font-semibold text-[var(--text-primary)] mb-6'>Медиа файлы</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
							<DynamicSettingsMediaFieldsMobile control={control} />
						</div>
					</div>
				</div>

				<div className='text-center mt-10'>
					<Button
						type='submit'
						isLoading={isLoading}
					>
						Обновить
					</Button>
				</div>
			</form>
		</div>
	)
}
