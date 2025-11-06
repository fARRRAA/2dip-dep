'use client'

import { Lightbulb, LightbulbOff, Maximize, Pause, Play, RectangleHorizontal } from 'lucide-react'

import { STATIC_URL } from '@/constants/constants'

import { PlayerProgressBar } from './progress-bar/PlayerProgressBar'
import { SelectQuality } from './quality/SelectQuality'
import { useVideoPlayer } from './use-video-player/useVideoPlayer'
import { EnumVideoPlayerQuality } from './video-player.types'
import { getTime } from './video-player.util'
import { VolumeControl } from './volume/VolumeControl'

interface Props {
	fileName: string
	toggleTheaterMode: () => void
	maxResolution: EnumVideoPlayerQuality
}
export function VideoPlayer({ fileName, toggleTheaterMode, maxResolution }: Props) {
	const { fn, playerRef, bgRef, state } = useVideoPlayer({ fileName, toggleTheaterMode, maxResolution })
	const getInitialResolution = () => {
		return maxResolution || EnumVideoPlayerQuality['720p']
	}
	return (
		<div className='relative rounded-2xl mb-5'>
			{state.isLightingMode && (
				<video
					ref={bgRef}
					className='absolute top-0 left-0 w-full h-full object-cover filter blur-3xl scale-[1.02] brightness-90 contrast-125 saturate-150 mix-blend-lighten'
					src={`${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['720p']}/${fileName}`}
					muted
				/>
			)}
			<video
				ref={playerRef}
				className='aspect-video w-full relative z-[1] rounded-xl'
				controls={false}
				preload='metadata'
				onError={(e) => {
					console.error('Video loading error:', e)
					const video = e.currentTarget as HTMLVideoElement
					if (video.src.includes('1080p')) {
						video.src = `${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['720p']}/${fileName}`
					} else if (video.src.includes('720p')) {
						video.src = `${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['480p']}/${fileName}`
					}
				}}
			>
				<source src={`${STATIC_URL}/uploads/videos/${getInitialResolution()}/${fileName}`} type="video/mp4" />
				<source src={`${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['720p']}/${fileName}`} type="video/mp4" />
				<source src={`${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['480p']}/${fileName}`} type="video/mp4" />
				<source src={`${STATIC_URL}/uploads/videos/${EnumVideoPlayerQuality['360p']}/${fileName}`} type="video/mp4" />
				Your browser does not support the video tag.
			</video>

			<div className='grid grid-cols-[7fr_1fr] gap-7 absolute bottom-5 left-5 right-5 z-[1]'>
				<div className='flex items-center gap-6'>
					<button
						onClick={fn.togglePlayPause}
						className='transition-colors hover:text-primary'
					>
						{state.isPlaying ? <Pause /> : <Play />}
					</button>
					<PlayerProgressBar
						currentTime={state.currentTime}
						duration={state.videoTime}
						progress={state.progress}
						onSeek={fn.onSeek}
					/>

					<div>
						<span>{getTime(state.videoTime)}</span>
					</div>
				</div>
				<div className='flex items-center gap-5'>
					<VolumeControl
						changeVolume={fn.changeVolume}
						toggleMute={fn.toggleMute}
						value={state.volume}
						isMuted={state.isMuted}
					/>
					<SelectQuality
						currentValue={state.quality}
						onChange={fn.changeQuality}
						maxResolution={maxResolution}
					/>

					<button
						className='transition-colors hover:text-primary'
						onClick={fn.toggleLightingMode}
						title={state.isLightingMode ? 'Off lightning' : 'On lightning'}
					>
						{state.isLightingMode ? <Lightbulb /> : <LightbulbOff />}
					</button>
					<button
						className='transition-colors hover:text-primary'
						onClick={toggleTheaterMode}
					>
						<RectangleHorizontal />
					</button>
					<button
						onClick={fn.toggleFullScreen}
						className='transition-colors hover:text-primary'
					>
						<Maximize />
					</button>
				</div>
			</div>
		</div>
	)
}
