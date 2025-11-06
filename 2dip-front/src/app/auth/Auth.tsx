'use client'

import dynamic from 'next/dynamic'
import { forwardRef, useState } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { useForm } from 'react-hook-form'

import { Logo } from '@/components/layout/sidebar/header/Logo'

import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { Button } from '@/ui/button/Button'
import { Field } from '@/ui/field/Field'

import { SwitchAuth } from './SwitchAuth'
import type { IAuthForm } from './auth-form.types'
import { useAuthForm } from './useAuthForm'

const DynamicRecaptcha = dynamic(() => import('./Recaptcha').then(mod => mod.Recaptcha))
const ForwardedRefRecaptcha = forwardRef<ReCAPTCHA>((props, ref) => (
	<DynamicRecaptcha
		{...props}
		forwardedRef={ref}
	/>
))
ForwardedRefRecaptcha.displayName = 'ForwardedRefRecaptcha'

export function Auth() {
	const [isLogin, setIsLogin] = useState(true)

	const {
		register,
		handleSubmit,
		formState: { errors },
		watch,
		reset
	} = useForm<IAuthForm>({
		mode: 'onChange'
	})

	const { isLoading, onSubmit, recaptchaRef } = useAuthForm(isLogin ? 'login' : 'register', reset)

	return (
		<div className='w-screen h-screen flex justify-center items-center relative overflow-hidden px-4 sm:px-6 lg:px-8'>
			
			<div className='w-[400px] max-w-sm sm:max-w-md lg:max-w-lg p-4 sm:p-6 lg:p-8 border-[var(--border-primary)] border rounded-lg backdrop-blur-xl bg-[var(--bg-secondary)]/40 relative z-10'>
				
				<div className='text-center mb-1 relative z-10'>
					<Logo />
				</div>

				<SwitchAuth
					isLogin={isLogin}
					setIsLogin={setIsLogin}
				/>

				<form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-4 sm:space-y-6">
					{isLoading ? (
						<SkeletonLoader count={3} />
					) : (
						<>
							<Field
								label='Почта'
								type='email'
								registration={register('email', { required: 'Почта обязательна!' })}
								error={errors.email?.message}
								placeholder='Введите почту:'
							/>
							<Field
								label='Пароль'
								type='password'
								registration={register('password', { required: 'Пароль обязательно!' })}
								error={errors.password?.message}
								placeholder='Введите пароль:'
							/>
							{!isLogin && (
								<Field
									label='Подтверждение пароля'
									type='password'
									registration={register('confirmPassword', {
										required: 'Подтверждение пароля обязательно!',
										validate: value => value === watch('password') || 'Пароли не совпадают!'
									})}
									error={errors.confirmPassword?.message}
									placeholder='Введите пароль еще раз:'
								/>
							)}

							<div className='flex justify-center'>
								<ForwardedRefRecaptcha ref={recaptchaRef} />
							</div>
						</>
					)}

					<div className='text-center mt-6 sm:mt-8'>
						<Button
							type='submit'
							isLoading={isLoading}
							className='w-full relative py-2 px-10 font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group bg-gradient-to-r from-[var(--primary)] to-[var(--primary-glow)] text-white hover:scale-105 active:scale-95'
						>
							{isLogin ? 'Войти' : 'Зарегистрироваться'}
						</Button>
					</div>
				</form>
			</div>
		</div>
	)
}
