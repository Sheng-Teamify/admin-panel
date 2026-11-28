import { Ban, Check, Quote, X } from 'lucide-react'

import { InitialAvatar } from '@/components/ui/Avatar'
import { Button, IconButton } from '@/components/ui/Button'
import { Surface } from '@/components/ui/Card'
import { StatusPill } from '@/components/ui/StatusPill'
import { reportTypeLabel, type Report, type ReportAction } from '@/types/models'

import { reportTypeTone } from './reportColumns'

interface ReportDetailProps {
  report: Report
  onAction: (action: ReportAction) => void
  onClose: () => void
}

export function ReportDetail({ report, onAction, onClose }: ReportDetailProps) {
  const isBusiness = report.type === 'business'

  return (
    <Surface className="animate-fade-up overflow-hidden">
      <header className="flex flex-wrap items-start gap-4 border-b border-line/70 p-5">
        <InitialAvatar name={report.subject} size={44} square={isBusiness} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="type-heading">{report.reason}</h2>
            <StatusPill label={reportTypeLabel[report.type]} tone={reportTypeTone[report.type]} dot={false} />
          </div>
          <p className="mt-1 type-small text-muted">
            <span className="font-semibold text-ink">{report.subject}</span> · reported by {report.reporter} on{' '}
            {report.date}
          </p>
        </div>
        <IconButton label="Close report" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </header>

      <div className="grid gap-6 p-5 lg:grid-cols-2">
        <section>
          <h3 className="mb-2.5 type-overline text-[11px]">Reporter note</h3>
          {report.note ? (
            <div className="flex gap-3 rounded-xl bg-canvas p-4">
              <Quote size={18} className="shrink-0 text-brand" />
              <p className="type-small text-ink/85">{report.note}</p>
            </div>
          ) : (
            <p className="type-small text-muted">No note added</p>
          )}
        </section>

        <section>
          <h3 className="mb-2.5 type-overline text-[11px]">Evidence · last 10 messages</h3>
          {report.evidence.length === 0 ? (
            <p className="type-small text-muted">No messages attached</p>
          ) : (
            <div className="flex flex-col gap-2 rounded-xl bg-canvas p-4">
              {report.evidence.map((line, i) => (
                <div key={i} className="flex items-end gap-2">
                  <InitialAvatar name={report.subject} size={24} />
                  <p className="max-w-[85%] rounded-[18px] rounded-bl-md bg-page px-3.5 py-2 type-body shadow-card">
                    {line}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <footer className="flex flex-wrap justify-end gap-2 border-t border-line/70 bg-canvas/50 px-5 py-4">
        <Button onClick={() => onAction('Dismissed')}>
          <Check size={16} />
          Dismiss
        </Button>
        {isBusiness ? (
          <Button variant="dangerFilled" onClick={() => onAction('Business suspended')}>
            <Ban size={16} />
            Suspend business
          </Button>
        ) : (
          <Button variant="dangerFilled" onClick={() => onAction('User suspended')}>
            <Ban size={16} />
            Suspend user
          </Button>
        )}
      </footer>
    </Surface>
  )
}
