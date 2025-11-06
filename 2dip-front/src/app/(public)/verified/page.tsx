import { Check } from 'lucide-react'

export default function VerifiedPage() {
	return (
		<div className='mx-auto w-1/2 mt-24 text-center'>
			<h1 className='font-semibold text-5xl mb-5 inline-flex gap-2 items-center'>
				<Check
					size={60}
					className='text-[var(--neon-green)]'
				/>
				<span className='text-[var(--text-primary)]'>Почта успешно подтверждена!</span>
			</h1>
		</div>
	)
}
