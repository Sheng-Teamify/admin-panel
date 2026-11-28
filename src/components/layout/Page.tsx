import type { ReactNode } from 'react'

interface PageProps {
  title: string
  description?: string
  actions?: ReactNode
  panel?: ReactNode
  onPanelClose?: () => void
  children: ReactNode
}

export function Page({ title, description, actions, panel, onPanelClose, children }: PageProps) {
  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-7xl px-5 py-7 nav:px-10 nav:py-9">
          <header className="mb-7 flex flex-wrap items-end gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="type-title tracking-tight">{title}</h1>
              {description && <p className="mt-1 type-small text-muted">{description}</p>}
            </div>
            {actions}
          </header>
          <div className="flex flex-col gap-6">{children}</div>
        </div>
      </div>

      {panel && (
        <>
          <div className="fixed inset-0 z-30 animate-fade-in bg-ink/40 backdrop-blur-[2px] split:hidden" onClick={onPanelClose} />
          <aside className="fixed inset-y-0 right-0 z-30 w-105 max-w-full animate-slide-in-right shadow-raised split:static split:z-auto split:shrink-0 split:shadow-none">
            {panel}
          </aside>
        </>
      )}
    </div>
  )
}
