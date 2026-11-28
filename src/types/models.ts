export type AccountStatus = 'active' | 'suspended'

export type UserType = 'user' | 'businessOwner'

export interface PlatformUser {
  id: string
  name: string
  username: string
  email: string
  phone?: string
  joined: string
  type: UserType
  status: AccountStatus
  businesses: string[]
  reportCount: number
  suspendReason?: string
}

export interface TeamEntry {
  name: string
  role: string
}

export interface PlatformBusiness {
  id: string
  name: string
  owner: string
  category: string
  created: string
  team: TeamEntry[]
  chats: number
  openReports: number
  verified: boolean
  status: AccountStatus
}

export type ReportType = 'user' | 'chat' | 'message' | 'business'

export type ReportStatus = 'open' | 'closed'

export type ReportAction = 'Dismissed' | 'User suspended' | 'Business suspended'

export interface Report {
  id: string
  date: string
  type: ReportType
  reason: string
  reporter: string
  subject: string
  note?: string
  evidence: string[]
  status: ReportStatus
  action?: ReportAction
  closedBy?: string
}

export interface PlatformSettings {
  categories: string[]
  terms: string
  privacy: string
  supportEmail: string
  admins: string[]
}

export const reportTypeLabel: Record<ReportType, string> = {
  user: 'User',
  chat: 'Chat',
  message: 'Message',
  business: 'Business',
}
