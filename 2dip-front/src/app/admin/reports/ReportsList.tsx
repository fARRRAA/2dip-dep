'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Eye, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { reportService } from '@/services/report.service'
import { ReportStatus, REPORT_REASONS, type IReport } from '@/types/report.types'
import { ReportDetailsModal } from './ReportDetailsModal'
import { SkeletonLoader } from '@/ui/SkeletonLoader'

export function ReportsList() {
	const [page, setPage] = useState(1)
	const [status, setStatus] = useState<ReportStatus | ''>('')
	const [selectedReport, setSelectedReport] = useState<IReport | null>(null)

	const { data, isLoading, refetch } = useQuery({
		queryKey: ['admin-reports', page, status],
		queryFn: () => reportService.getAllReports(page, 10, status || undefined),
		select: (response) => response.data // Извлекаем data из ответа axios
	})

	const handleStatusChange = (newStatus: ReportStatus | '') => {
		setStatus(newStatus)
		setPage(1)
	}

	const getStatusIcon = (status: ReportStatus) => {
		switch (status) {
			case ReportStatus.PENDING:
				return <Clock className="w-4 h-4 text-yellow-500" />
			case ReportStatus.REVIEWED:
				return <Eye className="w-4 h-4 text-blue-500" />
			case ReportStatus.RESOLVED:
				return <CheckCircle className="w-4 h-4 text-green-500" />
			case ReportStatus.DISMISSED:
				return <XCircle className="w-4 h-4 text-red-500" />
			default:
				return null
		}
	}

	const getStatusColor = (status: ReportStatus) => {
		switch (status) {
			case ReportStatus.PENDING:
				return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
			case ReportStatus.REVIEWED:
				return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
			case ReportStatus.RESOLVED:
				return 'bg-green-500/20 text-green-400 border-green-500/30'
			case ReportStatus.DISMISSED:
				return 'bg-red-500/20 text-red-400 border-red-500/30'
			default:
				return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
		}
	}

	if (isLoading) {
		return <SkeletonLoader className="h-96 rounded-md" />
	}

	return (
		<div className="space-y-4 sm:space-y-6">
			{/* Фильтры */}
			<div className="flex flex-wrap gap-2 sm:gap-4">
				<button
					onClick={() => handleStatusChange('')}
					className={`px-3 sm:px-4 py-2 rounded-lg border transition-colors text-sm sm:text-base whitespace-nowrap ${
						status === '' 
							? 'bg-blue-600 text-white border-blue-600'
							: 'bg-gray-700 text-gray-300 border-gray-600 hover:border-gray-500'
					}`}
				>
					Все
				</button>
				{Object.values(ReportStatus).map((statusValue) => (
					<button
						key={statusValue}
						onClick={() => handleStatusChange(statusValue)}
						className={`px-3 sm:px-4 py-2 rounded-lg border transition-colors text-sm sm:text-base whitespace-nowrap ${
							status === statusValue 
								? 'bg-blue-600 text-white border-blue-600' 
								: 'bg-gray-700 text-gray-300 border-gray-600 hover:border-gray-500'
						}`}
					>
						{statusValue === ReportStatus.PENDING && 'Ожидают'}
						{statusValue === ReportStatus.REVIEWED && 'Рассмотрены'}
						{statusValue === ReportStatus.RESOLVED && 'Решены'}
						{statusValue === ReportStatus.DISMISSED && 'Отклонены'}
					</button>
				))}
			</div>

			{/* Список жалоб */}
			<div className="bg-[var(--bg-tertiary)] rounded-lg overflow-hidden">
				{!data?.reports || data.reports.length === 0 ? (
					<div className="p-8 text-center text-[var(--text-secondary)]">
						Жалоб не найдено
					</div>
				) : (
					<div className="divide-y divide-[var(--border-primary)]">
						{data.reports.map((report) => (
							<div key={report.id} className="p-4 sm:p-6  transition-colors cursor-pointer hover:bg-[var(--bg-secondary)]" 
							onClick={() => setSelectedReport(report)}>
								<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
									<div className="flex-1">
										<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2">
											<span className={`px-2 py-1 rounded-full flex items-center gap-1 text-xs border w-fit ${getStatusColor(report.status)}`}>
												{getStatusIcon(report.status)}
												<span>
													{report.status === ReportStatus.PENDING && 'Ожидает'}
													{report.status === ReportStatus.REVIEWED && 'Рассмотрена'}
													{report.status === ReportStatus.RESOLVED && 'Решена'}
													{report.status === ReportStatus.DISMISSED && 'Отклонена'}
												</span>
											</span>
											<span className="text-xs sm:text-sm text-text-secondary">
												{report.type === 'VIDEO' ? 'Видео' : 'Пользователь'}
											</span>
										</div>

										<h3 className="text-text-primary font-medium mb-1 text-sm sm:text-base line-clamp-2">
											{report.type === 'VIDEO' 
												? report.reportedVideo?.title 
												: report.reportedUser?.name || report.reportedUser?.email
											}
										</h3>

										<p className="text-text-secondary text-xs sm:text-sm mb-2">
											{REPORT_REASONS[report.reason]}
										</p>

										{report.description && (
											<p className="text-text-secondary text-xs sm:text-sm line-clamp-2">
												{report.description}
											</p>
										)}

										<div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mt-3 text-xs text-text-tertiary">
											<span className="hidden sm:inline">От: {report.reporter.name || report.reporter.email}</span>
											<span className="sm:hidden">{report.reporter.name || report.reporter.email}</span>
											<span>{new Date(report.createdAt).toLocaleDateString('ru-RU')}</span>
										</div>
									</div>

									<div className="flex items-center gap-1 sm:gap-2 self-start sm:self-center">
										<button
											onClick={() => setSelectedReport(report)}
											className="p-1.5 sm:p-2 text-text-secondary hover:text-text-primary transition-colors"
											title="Просмотреть детали"
										>
											<Eye size={14} className="sm:w-4 sm:h-4" />
										</button>
									</div>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Пагинация */}
			{data && data.totalPages > 1 && (
				<div className="flex justify-center gap-2">
					<button
						onClick={() => setPage(page - 1)}
						disabled={page === 1}
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Назад
					</button>
					
					<span className="px-3 py-2 text-text-secondary">
						{page} из {data.totalPages}
					</span>
					
					<button
						onClick={() => setPage(page + 1)}
						disabled={page === data.totalPages}
						className="px-3 py-2 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Вперед
					</button>
				</div>
			)}

			{/* Модальное окно с деталями жалобы */}
			{selectedReport && (
				<ReportDetailsModal
					report={selectedReport}
					onClose={() => setSelectedReport(null)}
					onUpdate={refetch}
				/>
			)}
		</div>
	)
}
