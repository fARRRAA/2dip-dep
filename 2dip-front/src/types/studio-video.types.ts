import type { IVideo, VideoAccessStatus } from './video.types'

export interface IVideoFormData
	extends Omit<IVideo, 'id' | 'publicId' | 'viewsCount' | 'channel' | 'createdAt' | 'isPublic'> {
	tags: string[]
	accessStatus: VideoAccessStatus
}
