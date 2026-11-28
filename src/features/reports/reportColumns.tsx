import { CellText, type Column } from '@/components/ui/DataTable'
import { StatusPill, type PillTone } from '@/components/ui/StatusPill'
import { reportTypeLabel, type Report, type ReportType } from '@/types/models'

export const reportTypeTone: Record<ReportType, PillTone> = {
  user: 'info',
  chat: 'amber',
  message: 'neutral',
  business: 'brand',
}

const typeCell = (r: Report) => <StatusPill label={reportTypeLabel[r.type]} tone={reportTypeTone[r.type]} dot={false} />

export const openReportColumns: Column<Report>[] = [
  { header: 'Date', render: (r) => <CellText muted>{r.date}</CellText> },
  { header: 'Type', render: typeCell },
  { header: 'Reason', flex: 2, render: (r) => <CellText strong>{r.reason}</CellText> },
  { header: 'Reporter', flex: 2, render: (r) => <CellText>{r.reporter}</CellText> },
  {
    header: 'Status',
    render: (r) => (r.status === 'open' ? <StatusPill label="Open" tone="brand" /> : <StatusPill label="Closed" />),
  },
]

export const closedReportColumns: Column<Report>[] = [
  { header: 'Date', render: (r) => <CellText muted>{r.date}</CellText> },
  { header: 'Type', render: typeCell },
  { header: 'Reason', flex: 2, render: (r) => <CellText strong>{r.reason}</CellText> },
  { header: 'Reporter', flex: 2, render: (r) => <CellText>{r.reporter}</CellText> },
  {
    header: 'Action',
    flex: 2,
    render: (r) => (
      <StatusPill label={r.action ?? ''} tone={r.action === 'Dismissed' ? 'neutral' : 'danger'} dot={false} />
    ),
  },
  { header: 'Closed by', flex: 2, render: (r) => <CellText muted>{r.closedBy}</CellText> },
]
