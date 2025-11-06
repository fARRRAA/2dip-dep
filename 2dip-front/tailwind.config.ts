import type { Config } from 'tailwindcss'

import { CSS_VARIABLES, COLORS } from './src/constants/colors.constants'

const config: Config = {
	content: ['./src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			colors: {
				...CSS_VARIABLES,
				...COLORS // Keep legacy colors for backward compatibility
			},
			screens: {
				'xs': '475px',
				'sm': '640px',
				'md': '768px',
				'lg': '1024px',
				'xl': '1280px',
				'2xl': '1536px',
			},
			padding: {
				layout: '1.4rem'
			},
			transitionTimingFunction: {
				DEFAULT: 'ease-in-out'
			},
			transitionDuration: {
				DEFAULT: '333ms'
			},
			
		}
	},

}
export default config
