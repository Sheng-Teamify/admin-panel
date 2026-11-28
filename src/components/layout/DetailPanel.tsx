import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface DetailPanelProps {
  label: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

export function DetailPanel({ label, onClose, children, footer }: DetailPanelProps) {
  return (
    <div className="flex h-full flex-col border-l border-line/70 bg-page">
      <div className="flex h-16 shrink-0 items-center border-b border-line/70 pr-3 pl-6">
        <p className="flex-1 type-overline text-[11px]">{label} details</p>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="rounded-full p-2 text-muted transition-colors hover:bg-panel hover:text-ink"
        >
          <X size={19} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">{children}</div>
      {footer && <div className="shrink-0 border-t border-line/70 bg-page p-5">{footer}</div>}
    </div>
  )
}

export function PanelSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="mb-2.5 type-overline text-[11px]">{title}</h3>
      {children}
    </section>
  )
}
