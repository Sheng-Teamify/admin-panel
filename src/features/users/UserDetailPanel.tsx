import { Ban, Briefcase, Lock, Mail, Smartphone } from 'lucide-react'

import { DetailPanel, PanelSection } from '@/components/layout/DetailPanel'
import { InitialAvatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { ConfirmedMark, KeyValueGroup, KeyValueRow } from '@/components/ui/KeyValueRow'
import { AccountStatusPill, StatusPill } from '@/components/ui/StatusPill'
import type { PlatformUser } from '@/types/models'

interface UserDetailPanelProps {
  user: PlatformUser
  onClose: () => void
  onToggleSuspend: (user: PlatformUser) => void
}

export function UserDetailPanel({ user, onClose, onToggleSuspend }: UserDetailPanelProps) {
  const suspended = user.status === 'suspended'

  return (
    <DetailPanel
      label="User"
      onClose={onClose}
      footer={
        <Button variant={suspended ? 'outline' : 'dangerFilled'} size="lg" block onClick={() => onToggleSuspend(user)}>
          <Ban size={16} />
          {suspended ? 'Unsuspend user' : 'Suspend user'}
        </Button>
      }
    >
      <div className="flex flex-col items-center text-center">
        <InitialAvatar name={user.name} size={72} />
        <h2 className="mt-3 type-heading text-xl">{user.name}</h2>
        <p className="mt-0.5 type-caption">
          @{user.username} · joined {user.joined}
        </p>
        <div className="mt-3 flex gap-2">
          <AccountStatusPill suspended={suspended} />
          <StatusPill label={user.type === 'businessOwner' ? 'Business owner' : 'User'} tone="neutral" dot={false} />
        </div>
      </div>

      {suspended && user.suspendReason && (
        <div className="mt-6 flex gap-3 rounded-xl border border-danger/20 bg-danger-tint p-3.5">
          <Ban size={18} className="mt-0.5 shrink-0 text-danger" />
          <div>
            <p className="type-label text-danger">Suspended</p>
            <p className="type-small text-ink/80">{user.suspendReason}</p>
          </div>
        </div>
      )}

      <PanelSection title="Contact">
        <KeyValueGroup>
          <KeyValueRow icon={Mail} label="Email" value={user.email} trailing={<ConfirmedMark />} />
          <KeyValueRow
            icon={Smartphone}
            label="Mobile number"
            value={user.phone ?? 'Not added'}
            trailing={user.phone ? <ConfirmedMark /> : undefined}
          />
        </KeyValueGroup>
      </PanelSection>

      <PanelSection title="Businesses">
        {user.businesses.length === 0 ? (
          <p className="type-small text-muted">Not part of any business</p>
        ) : (
          <KeyValueGroup>
            {user.businesses.map((b) => {
              const [role, ...rest] = b.split(/ (of|at) /)
              return <KeyValueRow key={b} icon={Briefcase} label={role} value={rest[1] ?? b} />
            })}
          </KeyValueGroup>
        )}
      </PanelSection>

      <PanelSection title="Reports against this user">
        <p className="type-small">
          {user.reportCount === 0 ? (
            <span className="text-muted">No reports</span>
          ) : (
            <StatusPill label={`${user.reportCount} reports`} tone="danger" />
          )}
        </p>
      </PanelSection>

      <p className="mt-8 flex items-center justify-center gap-1.5 type-caption">
        <Lock size={13} />
        Chats and messages are never shown here.
      </p>
    </DetailPanel>
  )
}
