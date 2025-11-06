export enum ReportType {
  VIDEO = 'VIDEO',
  USER = 'USER'
}

export enum ReportReason {
  SEXUAL_CONTENT = 'SEXUAL_CONTENT',
  VIOLENT_OR_GRAPHIC_SCENES = 'VIOLENT_OR_GRAPHIC_SCENES',
  HARASSMENT_OR_BULLYING = 'HARASSMENT_OR_BULLYING',
  HARMFUL_OR_DANGEROUS_ACTIONS = 'HARMFUL_OR_DANGEROUS_ACTIONS',
  SUICIDE_OR_SELF_HARM = 'SUICIDE_OR_SELF_HARM',
  MISINFORMATION = 'MISINFORMATION',
  CHILD_ABUSE = 'CHILD_ABUSE',
  TERRORISM_PROMOTION = 'TERRORISM_PROMOTION',
  SPAM_OR_MISLEADING = 'SPAM_OR_MISLEADING',
  ILLEGAL_CONTENT = 'ILLEGAL_CONTENT',
  HATE_SPEECH = 'HATE_SPEECH'
}

export enum ReportStatus {
  PENDING = 'PENDING',
  REVIEWED = 'REVIEWED',
  RESOLVED = 'RESOLVED',
  DISMISSED = 'DISMISSED'
}

export interface IReport {
  id: string
  type: ReportType
  reason: ReportReason
  description?: string
  status: ReportStatus
  reporterId: string
  reportedUserId?: string
  reportedVideoId?: string
  reviewedById?: string
  adminNotes?: string
  resolution?: string
  createdAt: string
  updatedAt: string
  reviewedAt?: string
  reporter: {
    id: string
    name?: string
    email: string
  }
  reportedUser?: {
    id: string
    name?: string
    email: string
  }
  reportedVideo?: {
    id: string
    publicId: string
    title: string
    thumbnailUrl?: string
  }
  reviewedBy?: {
    id: string
    name?: string
    email: string
  }
}

export interface ICreateReportDto {
  type: ReportType
  reason: ReportReason
  description?: string
  reportedUserId?: string
  reportedVideoId?: string
}

export interface IUpdateReportDto {
  status?: ReportStatus
  adminNotes?: string
  resolution?: string
}

export interface IReportsResponse {
  reports: IReport[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export const REPORT_REASONS = {
  [ReportReason.SEXUAL_CONTENT]: 'Контент сексуального характера',
  [ReportReason.VIOLENT_OR_GRAPHIC_SCENES]: 'Жестокие или отталкивающие сцены',
  [ReportReason.HARASSMENT_OR_BULLYING]: 'Оскорбления или проявления нетерпимости',
  [ReportReason.HARMFUL_OR_DANGEROUS_ACTIONS]: 'Вредные или опасные действия',
  [ReportReason.SUICIDE_OR_SELF_HARM]: 'Самоубийство, причинение себе вреда и расстройства пищевого поведения',
  [ReportReason.MISINFORMATION]: 'Ложная информация',
  [ReportReason.CHILD_ABUSE]: 'Жестокое обращение с детьми',
  [ReportReason.TERRORISM_PROMOTION]: 'Пропаганда терроризма',
  [ReportReason.SPAM_OR_MISLEADING]: 'Спам или ложная информация',
  [ReportReason.ILLEGAL_CONTENT]: 'Нарушение законодательства',
  [ReportReason.HATE_SPEECH]: 'Домогательства или издевательства'
}






