import { BadgeCheck, Ban, Flag, MessagesSquare, Tag, User, Users } from 'lucide-react'

import { DetailPanel, PanelSection } from '@/components/layout/DetailPanel'
import { InitialAvatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { KeyValueGroup, KeyValueRow } from '@/components/ui/KeyValueRow'
import { AccountStatusPill, StatusPill } from '@/components/ui/StatusPill'
import type { PlatformBusiness } from '@/types/models'

interface BusinessDetailPanelProps {
  business: PlatformBusiness
  onClose: () => void
  onToggleVerified: () => void
  onToggleSuspend: () => void
}

function MiniStat({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: number }) {
  return (
    <div className="rounded-xl border border-line/70 bg-canvas/60 p-3 text-center">
      <Icon size={16} className="mx-auto text-muted" />
      <p className="mt-1.5 type-heading">{value}</p>
      <p className="type-caption">{label}</p>
    </div>
  )
}

export function BusinessDetailPanel({ business, onClose, onToggleVerified, onToggleSuspend }: BusinessDetailPanelProps) {
  const suspended = business.status === 'suspended'

  return (
    <DetailPanel
      label="Business"
      onClose={onClose}
      footer={
        <div className="flex gap-2">
          <Button
            variant={business.verified ? 'outline' : 'primary'}
            size="lg"
            className="flex-1"
            onClick={onToggleVerified}
          >
            <BadgeCheck size={16} />
            {business.verified ? 'Remove verification' : 'Verify'}
          </Button>
          <Button variant={suspended ? 'outline' : 'danger'} size="lg" className="flex-1" onClick={onToggleSuspend}>
            <Ban size={16} />
            {suspended ? 'Unsuspend' : 'Suspend'}
          </Button>
        </div>
      }
    >
      <div className="relative -mx-6 -mt-6 mb-12 h-28 bg-linear-to-br from-brand-light via-brand to-brand-dark">
        <div className="pointer-events-none absolute -top-10 right-0 size-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-9 left-6 rounded-2xl bg-page p-1 shadow-card">
          <InitialAvatar name={business.name} size={68} square />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <h2 className="type-heading text-xl">{business.name}</h2>
        {business.verified && <BadgeCheck size={20} className="text-brand" aria-label="Verified" />}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <AccountStatusPill suspended={suspended} />
        <StatusPill label="Business" tone="brand" dot={false} />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <MiniStat icon={Users} label="Team" value={business.team.length} />
        <MiniStat icon={MessagesSquare} label="Chats" value={business.chats} />
        <MiniStat icon={Flag} label="Open reports" value={business.openReports} />
      </div>

      <PanelSection title="About">
        <KeyValueGroup>
          <KeyValueRow icon={Tag} label="Category" value={business.category} />
          <KeyValueRow icon={User} label="Owner" value={business.owner} />
          <KeyValueRow icon={BadgeCheck} label="Created" value={business.created} />
        </KeyValueGroup>
      </PanelSection>

      <PanelSection title={`Team · ${business.team.length}`}>
        <div className="flex flex-col gap-1">
          {business.team.map((member) => (
            <div key={member.name} className="flex items-center gap-3 rounded-xl px-1 py-2">
              <InitialAvatar name={member.name} size={34} />
              <span className="flex-1 truncate type-label">{member.name}</span>
              <span className="type-caption">{member.role}</span>
            </div>
          ))}
        </div>
      </PanelSection>
    </DetailPanel>
  )
}
