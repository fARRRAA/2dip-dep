export enum UserRole {
	USER = 'USER',
	ADMIN = 'ADMIN',
	MODERATOR = 'MODERATOR'
}

export interface IUser {
	id: string
	name?: string
	email: string
	role: UserRole
	verificationToken?: string
	channel?: any // Временно используем any до создания IChannel
	subscriptions?: any[] // Временно используем any до создания IChannel
	comments?: any[] // Временно используем any до создания IComment
	likes?: any[]
	playlists?: any[]
	watchHistory?: any[]
	createdAt: string
	updatedAt: string
}

export interface IProfileResponse extends IUser {
	subscribedVideos: any[]
}

