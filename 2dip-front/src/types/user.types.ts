import type { IChannel } from './channel.types'
import type { IWatchHistory } from './history.types'
import type { IFullVideo, IVideo } from './video.types'
import { UserRole } from './admin.types'

export interface IUser {
	id: string
	name?: string
	email: string
}

export interface IFullUser extends IUser {
	role: UserRole
	channel?: IChannel
	subscriptions: IChannel[]
	watchHistory: IWatchHistory[]
	verificationToken?: string | null
}

export interface IVideoLike {
	id: string
	video: IFullVideo
	videoId: string
	userId: string
}

export interface IProfileResponse extends IFullUser {
	likes: IVideoLike[]
	subscribedVideos?: IVideo[]
}
