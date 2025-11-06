'use client'

import { useState } from 'react'
import { Flag } from 'lucide-react'
import { ReportModal } from '../report-modal/ReportModal'
import { ReportType } from '@/types/report.types'

interface Props {
	type: ReportType
	reportedId: string
	reportedTitle?: string
	className?: string
}

export function ReportButton({ type, reportedId, reportedTitle, className = '' }: Props) {
	const [isModalOpen, setIsModalOpen] = useState(false)

	return (
		<>
			<button
				onClick={() => setIsModalOpen(true)}
				className={`flex items-center gap-2 px-3 py-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors ${className}`}
			>
				<Flag size={16} />
				<span className="text-sm">Пожаловаться</span>
			</button>

			<ReportModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				type={type}
				reportedId={reportedId}
				reportedTitle={reportedTitle}
			/>
		</>
	)
}

