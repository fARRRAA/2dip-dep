'use client'

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { X, CheckCircle, XCircle, Eye, Trash2 } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { reportService } from '@/services/report.service'
import { ReportStatus, REPORT_REASONS, type IReport, type IUpdateReportDto } from '@/types/report.types'

interface Props {
	report: IReport
	onClose: () => void
	onUpdate: () => void
}

export function ReportDetailsModal({ report, onClose, onUpdate }: Props) {
	const [adminNotes, setAdminNotes] = useState(report.adminNotes || '')
	const [resolution, setResolution] = useState(report.resolution || '')
	const [newStatus, setNewStatus] = useState<ReportStatus>(report.status)

	const queryClient = useQueryClient()

	const { mutate: updateReport, isPending } = useMutation({
		mutationFn: (dto: IUpdateReportDto) => reportService.updateReport(report.id, dto),
		onSuccess: () => {
			toast.success('Жалоба обновлена')
			onUpdate()
			onClose()
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при обновлении жалобы')
		}
	})

	const handleUpdate = () => {
		const dto: IUpdateReportDto = {
			status: newStatus,
			adminNotes: adminNotes.trim() || undefined,
			resolution: resolution.trim() || undefined
		}

		updateReport(dto)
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
				return 'bg-gray-500/20 text-text-tertiary border-gray-500/30'
		}
	}

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
			<div className="bg-[var(--bg-tertiary)] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
				{/* Header */}
				<div className="flex items-center justify-between p-6 border-b border-border">
					<h2 className="text-xl font-semibold text-text-primary">Детали жалобы</h2>
					<button
						onClick={onClose}
						className="text-text-tertiary hover:text-text-primary transition-colors"
					>
						<X size={24} />
					</button>
				</div>

				{/* Content */}
				<div className="p-6 space-y-6">
					{/* Основная информация */}
					<div className="grid grid-cols-2 gap-6">
						<div>
							<h3 className="text-lg font-medium text-text-primary mb-4">Информация о жалобе</h3>
							<div className="space-y-3">
								<div>
									<span className="text-text-terтиary text-sm">Тип:</span>
									<p className="text-text-primary">{report.type === 'VIDEO' ? 'Видео' : 'Пользователь'}</p>
								</div>
								<div>
									<span className="text-text-tertiary text-sm">Причина:</span>
									<p className="text-text-primary">{REPORT_REASONS[report.reason]}</p>
								</div>
								<div>
									<span className="text-text-tertiary text-sm">Статус:</span>
									<span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(report.status)}`}>
										{report.status === ReportStatus.PENDING && 'Ожидает'}
										{report.status === ReportStatus.REVIEWED && 'Рассмотрена'}
										{report.status === ReportStatus.RESOLVED && 'Решена'}
										{report.status === ReportStatus.DISMISSED && 'Отклонена'}
									</span>
								</div>
								<div>
									<span className="text-text-tertiary text-sm">Дата создания:</span>
									<p className="text-text-primary">{new Date(report.createdAt).toLocaleString('ru-RU')}</p>
								</div>
							</div>
						</div>

						<div>
							<h3 className="text-lg font-medium text-text-primary mb-4">Жалобщик</h3>
							<div className="space-y-3">
								<div>
									<span className="text-text-tertiary text-sm">Имя:</span>
									<p className="text-text-primary">{report.reporter.name || 'Не указано'}</p>
								</div>
								<div>
									<span className="text-text-tertiary text-sm">Email:</span>
									<p className="text-text-primary">{report.reporter.email}</p>
								</div>
							</div>
						</div>
					</div>

					{/* Объект жалобы */}
					<div>
						<h3 className="text-lg font-medium text-white mb-4">
							{report.type === 'VIDEO' ? 'Видео' : 'Пользователь'}
						</h3>
						{report.type === 'VIDEO' ? (
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
								{report.reportedVideo?.thumbnailUrl && (
									<img
										src={report.reportedVideo.thumbnailUrl}
										alt={report.reportedVideo.title}
										className="w-32 h-20 object-cover rounded-lg mb-3"
									/>
								)}
								<h4 className="text-text-primary font-medium">{report.reportedVideo?.title}</h4>
								<p className="text-text-tertiary text-sm">ID: {report.reportedVideo?.publicId}</p>
							</div>
						) : (
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
								<h4 className="text-text-primary font-medium">
									{report.reportedUser?.name || 'Пользователь'}
								</h4>
								<p className="text-text-tertiary text-sm">{report.reportedUser?.email}</p>
							</div>
						)}
					</div>

					{/* Описание жалобы */}
					{report.description && (
						<div>
							<h3 className="text-lg font-medium text-text-primary mb-4">Описание жалобы</h3>
							<div className="bg-[var(--bg-secondary)] rounded-lg p-4">
								<p className="text-text-secondary whitespace-pre-wrap">{report.description}</p>
							</div>
						</div>
					)}

					{/* Админские заметки */}
					<div>
						<h3 className="text-lg font-medium text-text-primary mb-4">Заметки администратора</h3>
						<textarea
							value={adminNotes}
							onChange={(e) => setAdminNotes(e.target.value)}
							placeholder="Добавьте заметки по жалобе..."
							className="w-full h-24 p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] resize-none focus:outline-none focus:border-[var(--border-secondary)]"
						/>
					</div>

					{/* Решение */}
					<div>
						<h3 className="text-lg font-medium text-text-primary mb-4">Решение</h3>
						<textarea
							value={resolution}
							onChange={(e) => setResolution(e.target.value)}
							placeholder="Опишите принятое решение..."
							className="w-full h-24 p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] resize-none focus:outline-none focus:border-[var(--border-secondary)]"
						/>
					</div>

					{/* Статус */}
					<div>
						<h3 className="text-lg font-medium text-text-primary mb-4">Статус</h3>
						<select
							value={newStatus}
							onChange={(e) => setNewStatus(e.target.value as ReportStatus)}
							className="w-full p-3 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-secondary)]"
						>
							<option value={ReportStatus.PENDING}>Ожидает</option>
							<option value={ReportStatus.REVIEWED}>Рассмотрена</option>
							<option value={ReportStatus.RESOLVED}>Решена</option>
							<option value={ReportStatus.DISMISSED}>Отклонена</option>
						</select>
					</div>
				</div>

				{/* Footer */}
				<div className="flex items-center justify-end gap-3 p-6 border-t border-border">
					<button
						onClick={onClose}
						className="px-4 py-2 border border-[var(--border-primary)] text-[var(--text-secondary)] rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
					>
						Отмена
					</button>
					<button
						onClick={handleUpdate}
						disabled={isPending}
						className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{isPending ? 'Сохранение...' : 'Сохранить'}
					</button>
				</div>
			</div>
		</div>
	)
}
