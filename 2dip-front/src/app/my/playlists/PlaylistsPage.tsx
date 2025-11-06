'use client'

import { ListVideo } from 'lucide-react'

import { Heading } from '@/ui/Heading'
import { SkeletonLoader } from '@/ui/SkeletonLoader'
import { Button } from '@/ui/button/Button'

import { useOutside } from '@/hooks/useOutside'

import { CreatePlaylist } from './CreatePlaylist'
import { PlaylistItem } from './PlaylistItem'
import { useUserPlaylists } from './useUserPlaylists'

export function PlaylistsPage() {
	const { isShow, ref, setIsShow } = useOutside(false)

	const { data, isLoading, refetch } = useUserPlaylists()

	return (
		<section className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10'>
				<Heading
					isPageHeading
					Icon={ListVideo}
					className='mb-0'
				>
					Плейлисты
				</Heading>
				<Button
					variant='secondary'
					onClick={() => setIsShow(true)}
				>
					Создать плейлист
				</Button>
			</div>
			{isLoading ? (
				<div className='flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6'>
					<SkeletonLoader
						count={3}
						className='h-28 rounded-md mb-6'
					/>
				</div>
			) : data?.data?.length ? (
				<section className='grid grid-cols-1 sm:grid-cols-2 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-5'>
					{data?.data?.map(playlist => (
						<PlaylistItem
							key={playlist.id}
							playlist={playlist}
						/>
					))}
				</section>
			) : (
				<div className='flex flex-col items-center justify-center py-20 text-center'>
					<div className='w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mb-6'>
						<ListVideo className='w-12 h-12 text-gray-400' />
					</div>
					<h3 className='text-xl font-semibold text-white mb-2'>У вас нет плейлистов</h3>
					<p className='text-gray-400 mb-6 max-w-md'>
						Создайте свой первый плейлист, чтобы сохранять и организовывать любимые видео
					</p>
					<Button
						variant='primary'
						onClick={() => setIsShow(true)}
						className='px-8 py-3'
					>
						Создать плейлист
					</Button>
				</div>
			)}

			{isShow && (
				<CreatePlaylist
					refetch={refetch}
					onClose={() => setIsShow(false)}
					ref={ref}
				/>
			)}
		</section>
	)
}
