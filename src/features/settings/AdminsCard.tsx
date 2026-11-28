import { Plus, ShieldCheck, Trash2 } from 'lucide-react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { InitialAvatar } from '@/components/ui/Avatar'
import { Button, IconButton } from '@/components/ui/Button'
import { SectionCard } from '@/components/ui/Card'
import { ListRow } from '@/components/ui/ListRow'
import { StatusPill } from '@/components/ui/StatusPill'
import { useAuthStore } from '@/store/authStore'
import { useSettingsStore } from '@/store/settingsStore'
import { showToast } from '@/store/toastStore'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AdminsCard() {
  const admins = useSettingsStore((s) => s.admins)
  const me = useAuthStore((s) => s.email)
  const { addAdmin, removeAdmin } = useSettingsStore.getState()
  const { prompt, confirm } = useDialogs()

  const add = async () => {
    const email = await prompt({
      title: 'Add admin',
      label: 'Email',
      placeholder: 'name@teamify.app',
      note: 'They get an email to set a password.',
      confirmLabel: 'Add',
    })
    if (!email) return
    if (!emailPattern.test(email)) return showToast('Enter a valid email')
    addAdmin(email)
  }

  const remove = async (email: string) => {
    const ok = await confirm({ title: `Remove ${email}?`, confirmLabel: 'Remove', danger: true })
    if (ok) removeAdmin(email)
  }

  return (
    <SectionCard title="Admin accounts" description="People who can use this panel" icon={ShieldCheck} tone="success">
      <div className="flex flex-col">
        {admins.map((a) => (
          <ListRow
            key={a}
            leading={<InitialAvatar name={a} size={32} />}
            actions={
              a === me ? (
                <StatusPill label="You" tone="success" dot={false} />
              ) : (
                <IconButton label={`Remove ${a}`} tone="danger" onClick={() => remove(a)}>
                  <Trash2 size={15} />
                </IconButton>
              )
            }
          >
            {a}
          </ListRow>
        ))}
      </div>
      <Button variant="outline" className="mt-4 self-start" onClick={add}>
        <Plus size={16} />
        Add admin
      </Button>
    </SectionCard>
  )
}
