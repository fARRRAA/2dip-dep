import { type RefObject, useState } from 'react'

import type { HTMLCustomVideoElement } from '../video-player.types'

export function usePlayPause(
	playerRef: RefObject<HTMLCustomVideoElement | null>,
	bgRef: RefObject<HTMLCustomVideoElement | null>
) {
	const [isPlaying, setIsPlaying] = useState(false)

	const togglePlayPause = async () => {
		try {
			if (isPlaying) {
				playerRef?.current?.pause()
				bgRef?.current?.pause()
				setIsPlaying(false)
			} else {
				if (playerRef?.current) {
					await playerRef.current.play()
				}
				if (bgRef?.current) {
					await bgRef.current.play()
				}
				setIsPlaying(true)
			}
		} catch (error) {
			console.error('Error playing video:', error)
			// Don't change the playing state if there's an error
			if (error instanceof Error && error.message.includes('no supported sources')) {
				console.warn('Video has no supported sources')
			}
		}
	}

	return {
		isPlaying,
		togglePlayPause,
		setIsPlaying
	}
}
