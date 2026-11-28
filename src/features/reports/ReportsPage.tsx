import { useState } from 'react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { Page } from '@/components/layout/Page'
import { DataTable } from '@/components/ui/DataTable'
import { FilterChips } from '@/components/ui/FilterChips'
import { useBusinessesStore } from '@/store/businessesStore'
import { useReportsStore } from '@/store/reportsStore'
import { showToast } from '@/store/toastStore'
import { useUsersStore } from '@/store/usersStore'
import type { Report, ReportAction, ReportStatus } from '@/types/models'

import { closedReportColumns, openReportColumns } from './reportColumns'
import { ReportDetail } from './ReportDetail'

const statuses = ['open', 'closed'] as const satisfies readonly ReportStatus[]

export function ReportsPage() {
  const reports = useReportsStore((s) => s.reports)
  const closeReport = useReportsStore((s) => s.close)
  const suspendUser = useUsersStore((s) => s.suspendByName)
  const suspendBusiness = useBusinessesStore((s) => s.suspendByName)
  const { confirm } = useDialogs()
  const [status, setStatus] = useState<ReportStatus>('open')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const visible = reports.filter((r) => r.status === status)
  const selected = visible.find((r) => r.id === selectedId)
  const closed = status === 'closed'

  const act = async (report: Report, action: ReportAction) => {
    const dismiss = action === 'Dismissed'
    const ok = await confirm({
      title: dismiss ? 'Dismiss this report?' : `Suspend ${report.subject}?`,
      message: dismiss ? 'The report closes with no action.' : 'The report closes with this action logged.',
      confirmLabel: dismiss ? 'Dismiss' : 'Suspend',
      danger: !dismiss,
    })
    if (!ok) return
    if (action === 'User suspended') suspendUser(report.subject)
    if (action === 'Business suspended') suspendBusiness(report.subject)
    closeReport(report.id, action)
    setSelectedId(null)
    showToast('Report closed')
  }

  return (
    <Page title="Reports" description="Review what people reported and take action.">
      <FilterChips
        options={statuses}
        selected={status}
        onSelect={(s) => {
          setStatus(s)
          setSelectedId(null)
        }}
        labelOf={(s) => (s === 'open' ? 'Open' : 'Closed')}
        countOf={(s) => reports.filter((r) => r.status === s).length}
      />
      <DataTable
        columns={closed ? closedReportColumns : openReportColumns}
        items={visible}
        getKey={(r) => r.id}
        selectedKey={selectedId}
        onRowClick={closed ? undefined : (r) => setSelectedId(r.id)}
        emptyText={closed ? 'No closed reports' : 'No open reports'}
      />
      {selected && (
        <ReportDetail
          key={selected.id}
          report={selected}
          onAction={(action) => act(selected, action)}
          onClose={() => setSelectedId(null)}
        />
      )}
    </Page>
  )
}
