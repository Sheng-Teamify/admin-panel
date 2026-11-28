import { FileText, LifeBuoy, Pencil, Shield, type LucideIcon } from 'lucide-react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { IconButton } from '@/components/ui/Button'
import { SectionCard } from '@/components/ui/Card'
import { useSettingsStore } from '@/store/settingsStore'
import { showToast } from '@/store/toastStore'

interface EditableBlockProps {
  icon: LucideIcon
  label: string
  value: string
  onEdit: () => void
}

function EditableBlock({ icon: Icon, label, value, onEdit }: EditableBlockProps) {
  return (
    <div className="group flex gap-3 rounded-xl border border-line/70 p-3.5 transition-colors hover:bg-canvas">
      <Icon size={18} className="mt-0.5 shrink-0 text-muted" />
      <div className="min-w-0 flex-1">
        <p className="type-label">{label}</p>
        <p className="mt-0.5 line-clamp-2 type-small text-muted">{value}</p>
      </div>
      <IconButton label={`Edit ${label}`} onClick={onEdit} className="-mt-1 -mr-1">
        <Pencil size={15} />
      </IconButton>
    </div>
  )
}

export function PagesCard() {
  const terms = useSettingsStore((s) => s.terms)
  const privacy = useSettingsStore((s) => s.privacy)
  const supportEmail = useSettingsStore((s) => s.supportEmail)
  const { setTerms, setPrivacy, setSupportEmail } = useSettingsStore.getState()
  const { prompt } = useDialogs()

  const edit = async (title: string, value: string, save: (next: string) => void, multiline = true) => {
    const next = await prompt({ title, label: title, initialValue: value, multiline })
    if (next) {
      save(next)
      showToast('Saved')
    }
  }

  return (
    <SectionCard title="Pages and support" description="Shown to people in the app" icon={FileText} tone="info">
      <div className="flex flex-col gap-2.5">
        <EditableBlock icon={FileText} label="Terms of use" value={terms} onEdit={() => edit('Terms of use', terms, setTerms)} />
        <EditableBlock
          icon={Shield}
          label="Privacy policy"
          value={privacy}
          onEdit={() => edit('Privacy policy', privacy, setPrivacy)}
        />
        <EditableBlock
          icon={LifeBuoy}
          label="Support email"
          value={supportEmail}
          onEdit={() => edit('Support email', supportEmail, setSupportEmail, false)}
        />
      </div>
    </SectionCard>
  )
}
