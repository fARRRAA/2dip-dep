import { SquarePlay } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { COLORS } from '@/constants/colors.constants'

import { PAGE } from '@/config/public-page.config'
import { STUDIO_PAGE } from '@/config/studio-page'

export function Logo() {
	const pathname = usePathname()

	return (
		<Link
			href={PAGE.HOME}
			className='group inline-flex items-center gap-1.5 relative overflow-hidden'
		>
			{/* Неоновое свечение при hover */}
			<div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-purple/0 to-neon-pink/0 group-hover:from-neon-blue/20 group-hover:via-neon-purple/20 group-hover:to-neon-pink/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
			
			{/* Анимированная иконка */}
			<div className="relative">
				<SquarePlay
					color={COLORS.primary}
					size={29}
					className="transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)] group-hover:drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]"
				/>
				{/* Пульсирующий эффект */}
				<div className="absolute inset-0 bg-primary/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
			</div>
			
			{/* Анимированный текст */}
			<span className='font-medium text-xl relative overflow-hidden'>
				{/* Блеск при hover */}
				<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
				<span className="relative z-10 transition-all duration-300 group-hover:text-neon-blue">
					{!!pathname.includes(STUDIO_PAGE.HOME) ? 'Студия' : 'ВидеоФай'}
				</span>
			</span>
		</Link>
	)
}
