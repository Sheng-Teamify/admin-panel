import type { LucideIcon } from 'lucide-react'

export function EmptyState({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-canvas text-muted">
        <Icon size={22} />
      </span>
      <p className="type-label text-muted">{text}</p>
    </div>
  )
}
