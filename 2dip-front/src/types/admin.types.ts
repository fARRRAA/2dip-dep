export enum UserRole {
  USER = 'USER',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN'
}

export enum VideoAccessStatus {
  PUBLIC = 'PUBLIC',
  UNLISTED = 'UNLISTED',
  PRIVATE = 'PRIVATE'
}

export interface IAdminUser {
  id: string
  name?: string
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
  channel?: {
    id: string
    slug: string
    name: string
    avatarUrl?: string
    bannerUrl?: string
    isVerified: boolean
    subscribers: Array<{
      id: string
      userId: string
    }>
    user: {
      id: string
      name?: string
      email: string
    }
  }
  _count: {
    comments: number
    likes: number
    reportsAsReporter: number
    reportsAsReported: number
  }
}

export interface IAdminVideo {
  id: string
  publicId: string
  title: string
  description: string
  thumbnailUrl?: string
  videoFileName: string
  maxResolution: string
  viewsCount: number
  isPublic: boolean
  accessStatus: VideoAccessStatus
  createdAt: string
  updatedAt: string
  channel: {
    id: string
    slug: string
    name: string
    avatarUrl?: string
    user: {
      id: string
      name?: string
      email: string
    }
  }
  tags: Array<{
    id: string
    name: string
  }>
  _count: {
    likes: number
    comments: number
    reports: number
  }
}

export interface IUsersResponse {
  users: IAdminUser[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface IVideosResponse {
  videos: IAdminVideo[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface IUpdateUserDto {
  name?: string
  email?: string
  role?: UserRole
}

export interface IUpdateVideoDto {
  title?: string
  description?: string
  accessStatus?: VideoAccessStatus
  isPublic?: boolean
}

export const USER_ROLES = {
  [UserRole.USER]: 'Пользователь',
  [UserRole.MODERATOR]: 'Модератор',
  [UserRole.ADMIN]: 'Администратор'
}

export const VIDEO_ACCESS_STATUSES = {
  [VideoAccessStatus.PUBLIC]: 'Публичное',
  [VideoAccessStatus.UNLISTED]: 'По ссылке',
  [VideoAccessStatus.PRIVATE]: 'Приватное'
}
