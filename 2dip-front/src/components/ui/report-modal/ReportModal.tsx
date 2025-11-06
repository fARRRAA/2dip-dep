'use client'

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { X, AlertTriangle } from 'lucide-react'
import { toast } from 'react-hot-toast'

import { reportService } from '@/services/report.service'
import { ReportType, ReportReason, REPORT_REASONS, type ICreateReportDto } from '@/types/report.types'

interface Props {
	isOpen: boolean
	onClose: () => void
	type: ReportType
	reportedId: string
	reportedTitle?: string
}

export function ReportModal({ isOpen, onClose, type, reportedId, reportedTitle }: Props) {
	const [step, setStep] = useState(1)
	const [selectedReason, setSelectedReason] = useState<ReportReason | null>(null)
	const [description, setDescription] = useState('')

	const { mutate: createReport, isPending } = useMutation({
		mutationFn: (dto: ICreateReportDto) => reportService.createReport(dto),
		onSuccess: () => {
			toast.success('Жалоба отправлена')
			onClose()
			resetForm()
		},
		onError: (error: any) => {
			toast.error(error?.response?.data?.message || 'Ошибка при отправке жалобы')
		}
	})

	const resetForm = () => {
		setStep(1)
		setSelectedReason(null)
		setDescription('')
	}

	const handleClose = () => {
		onClose()
		resetForm()
	}

	const handleReasonSelect = (reason: ReportReason) => {
		setSelectedReason(reason)
		setStep(2)
	}

	const handleSubmit = () => {
		if (!selectedReason) return

		const dto: ICreateReportDto = {
			type,
			reason: selectedReason,
			description: description.trim() || undefined,
			...(type === ReportType.VIDEO 
				? { reportedVideoId: reportedId }
				: { reportedUserId: reportedId }
			)
		}

		createReport(dto)
	}

	if (!isOpen) return null

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
			<div className="bg-bg-tertiary rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
				{/* Header */}
				<div className="flex items-center justify-between p-6 border-b border-border">
					<h2 className="text-xl font-semibold text-text-primary">Пожаловаться</h2>
					<button
						onClick={handleClose}
						className="text-text-tertiary hover:text-text-primary transition-colors"
					>
						<X size={24} />
					</button>
				</div>

				{/* Content */}
				<div className="p-6">
					{step === 1 && (
						<div>
							<div className="mb-6">
								<h3 className="text-lg font-medium text-text-primary mb-2">
									Выберите причину жалобы
								</h3>
								<p className="text-text-tertiary text-sm">
									{type === ReportType.VIDEO 
										? `Помогите нам понять, в чем проблема с видео "${reportedTitle}"`
										: `Помогите нам понять, в чем проблема с пользователем`
									}
								</p>
							</div>

							<div className="space-y-2">
								{Object.entries(REPORT_REASONS).map(([key, label]) => (
									<button
										key={key}
										onClick={() => handleReasonSelect(key as ReportReason)}
										className="w-full text-left p-3 rounded-lg border border-border hover:border-border-secondary hover:bg-bg-secondary transition-colors"
									>
										<span className="text-text-primary">{label}</span>
									</button>
								))}
							</div>
						</div>
					)}

					{step === 2 && (
						<div>
							<div className="mb-6">
								<h3 className="text-lg font-medium text-text-primary mb-2">
									Хотите что-то добавить?
								</h3>
								<p className="text-text-tertiary text-sm">
									Добавьте информацию, которая поможет нам разобраться в проблеме. 
									Не включайте в жалобу личную информацию и вопросы.
								</p>
							</div>

							<textarea
								value={description}
								onChange={(e) => setDescription(e.target.value)}
								placeholder="Добавьте сюда дополнительную информацию..."
								className="w-full h-32 p-3 bg-bg-secondary border border-border rounded-lg text-text-primary placeholder-text-tertiary resize-none focus:outline-none focus:border-border-secondary"
								maxLength={1000}
							/>
							<div className="text-right text-sm text-text-tertiary mt-1">
								{description.length}/1000
							</div>

							<div className="flex gap-3 mt-6">
								<button
									onClick={() => setStep(1)}
									className="flex-1 px-4 py-2 border border-border text-text-secondary rounded-lg hover:bg-bg-secondary transition-colors"
								>
									Назад
								</button>
								<button
									onClick={handleSubmit}
									disabled={isPending}
									className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
								>
									{isPending ? 'Отправка...' : 'Пожаловаться'}
								</button>
							</div>
						</div>
					)}

					{step === 3 && (
						<div className="text-center">
							<div className="mb-6">
								<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
									<AlertTriangle className="w-8 h-8 text-green-600" />
								</div>
								<h3 className="text-xl font-semibold text-text-primary mb-2">
									Спасибо за помощь сообществу
								</h3>
								<p className="text-text-tertiary">
									Жалобы помогают нам защищать пользователей от опасного контента.
								</p>
							</div>

							<div className="text-left mb-6">
								<p className="text-sm text-gray-400 mb-4">
									Если вам или другим угрожают, обратитесь в местные правоохранительные органы.
								</p>

								<div>
									<h4 className="font-medium text-text-primary mb-3">Что дальше</h4>
									<div className="space-y-3">
										<div className="flex items-start gap-3">
											<div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
												<span className="text-blue-600 text-xs">!</span>
											</div>
											<p className="text-sm text-text-tertiary">
												Мы сообщим вам, если удалим контент или ограничим доступ к нему.
											</p>
										</div>
										<div className="flex items-start gap-3">
											<div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
												<span className="text-red-600 text-xs">×</span>
											</div>
											<p className="text-sm text-text-tertiary">
												Если на канале уже были серьезные или неоднократные нарушения, мы можем удалить его.
											</p>
										</div>
									</div>
								</div>
							</div>

							<button
								onClick={handleClose}
								className="w-full px-4 py-2 bg-bg-secondary text-text-primary rounded-lg hover:bg-bg-tertiary transition-colors"
							>
								OK
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
