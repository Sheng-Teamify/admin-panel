import type { ReactNode } from 'react'
import { BadgeCheck, type LucideIcon } from 'lucide-react'

interface KeyValueRowProps {
  icon: LucideIcon
  label: string
  value: string
  trailing?: ReactNode
}

export function KeyValueRow({ icon: Icon, label, value, trailing }: KeyValueRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-canvas text-muted">
        <Icon size={18} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="type-caption">{label}</p>
        <p className="truncate type-label">{value}</p>
      </div>
      {trailing}
    </div>
  )
}

export function KeyValueGroup({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line/70 rounded-xl border border-line/70 bg-page">{children}</div>
}

export function ConfirmedMark() {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
      <BadgeCheck size={14} />
      Confirmed
    </span>
  )
}
