import { SkeletonLoader } from '@/ui/SkeletonLoader'

export function UploadSkeleton() {
	return (
		<>
			<div>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-secondary)] h-[74]'
				/>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-secondary)] h-[224]'
				/>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-secondary)]'
				/>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-tertiary)] h-[85]'
				/>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-tertiary)] h-[114]'
				/>
			</div>
			<div>
				<SkeletonLoader
					count={1}
					className='bg-[var(--bg-secondary)] w-[249] h-[140]'
				/>
				<SkeletonLoader
					count={2}
					className='bg-[var(--bg-secondary)]'
				/>
			</div>
		</>
	)
}
