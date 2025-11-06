import cn from 'clsx'
import type { InputHTMLAttributes } from 'react'
import type { UseFormRegisterReturn } from 'react-hook-form'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
	label: string
	error?: string
	registration: UseFormRegisterReturn
}

export function Field({ label, error, registration, ...props }: Props) {
	return (
		<div className='mb-4 group'>
			<label>
				<span className='block text-[var(--text-tertiary)] font-semibold mb-2 transition-colors duration-300 group-focus-within:text-[var(--neon-blue)]/80'>{label}</span>
				<div className="relative">
					<input
						className={cn(
							'w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-300 focus:outline-none focus:ring-0 bg-[var(--bg-tertiary)] backdrop-blur-sm text-[var(--text-primary)]',
							error 
								? 'border-red-500 focus:border-red-400 focus:shadow-[0_0_8px_rgba(239,68,68,0.2)]' 
								: 'border-[var(--border-primary)] focus:border-[var(--neon-blue)]/30 focus:shadow-[0_0_8px_rgba(0,212,255,0.15)]'
						)}
						{...registration}
						{...props}
					/>
					{/* Неоновое свечение при фокусе */}
					<div className="absolute inset-0 bg-gradient-to-r from-[var(--neon-blue)]/0 via-[var(--neon-purple)]/0 to-[var(--neon-pink)]/0 group-focus-within:from-[var(--neon-blue)]/5 group-focus-within:via-[var(--neon-purple)]/5 group-focus-within:to-[var(--neon-pink)]/5 rounded-lg blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -z-10" />
				</div>
			</label>
			{error && <p className='text-red-400 text-sm mt-1 drop-shadow-[0_0_3px_rgba(239,68,68,0.3)]'>{error}</p>}
		</div>
	)
}
