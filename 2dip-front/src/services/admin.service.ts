import { instance } from '@/api/axios'
import type { 
  IUsersResponse, 
  IVideosResponse, 
  IAdminUser, 
  IAdminVideo, 
  IUpdateUserDto, 
  IUpdateVideoDto 
} from '@/types/admin.types'

class AdminService {
	private _ADMIN = '/admin'

	// Проверка доступа
	checkAccess() {
		return instance.get(`${this._ADMIN}/check-access`)
	}

	// Управление пользователями
	getAllUsers(page?: number, limit?: number, search?: string) {
		const params = new URLSearchParams()
		if (page) params.append('page', page.toString())
		if (limit) params.append('limit', limit.toString())
		if (search) params.append('search', search)

		return instance.get<IUsersResponse>(`${this._ADMIN}/users?${params.toString()}`)
	}

	getUserById(id: string) {
		return instance.get<IAdminUser>(`${this._ADMIN}/users/${id}`)
	}

	updateUser(id: string, dto: IUpdateUserDto) {
		return instance.put<IAdminUser>(`${this._ADMIN}/users/${id}`, dto)
	}

	deleteUser(id: string) {
		return instance.delete(`${this._ADMIN}/users/${id}`)
	}

	// Управление видео
	getAllVideos(page?: number, limit?: number, search?: string, status?: string) {
		const params = new URLSearchParams()
		if (page) params.append('page', page.toString())
		if (limit) params.append('limit', limit.toString())
		if (search) params.append('search', search)
		if (status) params.append('status', status)

		return instance.get<IVideosResponse>(`${this._ADMIN}/videos?${params.toString()}`)
	}

	getVideoById(id: string) {
		return instance.get<IAdminVideo>(`${this._ADMIN}/videos/${id}`)
	}

	updateVideo(id: string, dto: IUpdateVideoDto) {
		return instance.put<IAdminVideo>(`${this._ADMIN}/videos/${id}`, dto)
	}

	deleteVideo(id: string) {
		return instance.delete(`${this._ADMIN}/videos/${id}`)
	}
}

export const adminService = new AdminService()

