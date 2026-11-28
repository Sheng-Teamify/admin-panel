import { create } from 'zustand'

import { seedReports } from '@/data/seed'
import type { Report, ReportAction } from '@/types/models'

import { useAuthStore } from './authStore'

interface ReportsState {
  reports: Report[]
  close: (id: string, action: ReportAction) => void
}

export const useReportsStore = create<ReportsState>()((set) => ({
  reports: seedReports,
  close: (id, action) => {
    const closedBy = useAuthStore.getState().email ?? 'admin'
    set((s) => ({
      reports: s.reports.map((r) => (r.id === id ? { ...r, status: 'closed', action, closedBy } : r)),
    }))
  },
}))
