import type { PropsWithChildren } from 'react'

import { Header } from './header/Header'

interface ContentProps extends PropsWithChildren<unknown> {
	toggleSidebar: () => void
}

export function Content({ children, toggleSidebar }: ContentProps) {
	return (
		<div
			className='relative backdrop-blur-xl bg-[var(--content-bg)] flex-1'
			style={{
				flex: '1 1 0%'
			}}
		>
			<Header toggleSidebar={toggleSidebar} />
			<section className='p-4 sm:p-layout'>{children}</section>
		</div>
	)
}
