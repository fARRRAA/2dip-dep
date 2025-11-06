import { axiosClassic, instance } from '@/api/axios'
import type { ICreateReportDto, IUpdateReportDto, IReportsResponse, IReport } from '@/types/report.types'

class ReportService {
	private _REPORTS = '/reports'

	createReport(dto: ICreateReportDto) {
		return instance.post<IReport>(this._REPORTS, dto)
	}

	getAllReports(page?: number, limit?: number, status?: string) {
		const params = new URLSearchParams()
		if (page) params.append('page', page.toString())
		if (limit) params.append('limit', limit.toString())
		if (status) params.append('status', status)

		return instance.get<IReportsResponse>(`${this._REPORTS}?${params.toString()}`)
	}

	getMyReports() {
		return instance.get<IReport[]>(`${this._REPORTS}/my`)
	}

	getReportById(id: string) {
		return instance.get<IReport>(`${this._REPORTS}/${id}`)
	}

	updateReport(id: string, dto: IUpdateReportDto) {
		return instance.put<IReport>(`${this._REPORTS}/${id}`, dto)
	}

	deleteReport(id: string) {
		return instance.delete(`${this._REPORTS}/${id}`)
	}
}

export const reportService = new ReportService()






