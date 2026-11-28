import type { ReactNode } from 'react'
import { Flag, ShieldCheck, Store } from 'lucide-react'

import { Logo } from '@/components/ui/Logo'

const highlights = [
  { icon: ShieldCheck, text: 'Keep the community safe with fast moderation' },
  { icon: Store, text: 'Verify and manage business accounts' },
  { icon: Flag, text: 'Review reports and act in one place' },
]

interface AuthCardProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="flex min-h-full">
      <aside className="relative hidden w-[44%] max-w-160 overflow-hidden bg-linear-to-br from-brand-light via-brand to-brand-dark p-12 text-white split:flex split:flex-col">
        <div className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-gold/20 blur-3xl" />

        <div className="relative">
          <Logo height={40} inverse />
        </div>
        <div className="relative mt-auto mb-auto max-w-md">
          <p className="type-overline text-gold!">Admin panel</p>
          <h2 className="mt-3 text-4xl leading-tight font-extrabold tracking-tight">
            Everything that keeps Teamify running, in one place.
          </h2>
          <ul className="mt-10 flex flex-col gap-4">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 type-body text-white/90">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon size={18} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative type-caption text-white/60!">Admins never see anyone's chats or messages.</p>
      </aside>

      <main className="flex flex-1 items-center justify-center bg-page p-6">
        <div className="w-full max-w-100 animate-fade-up">
          <div className="mb-8 split:hidden">
            <Logo height={36} />
          </div>
          <h1 className="type-title tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1.5 type-small text-muted">{subtitle}</p>}
          <div className="mt-8 flex flex-col gap-4">{children}</div>
        </div>
      </main>
    </div>
  )
}
