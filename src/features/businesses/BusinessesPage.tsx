import { useMemo, useState } from 'react'
import { BadgeCheck } from 'lucide-react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { Page } from '@/components/layout/Page'
import { InitialAvatar } from '@/components/ui/Avatar'
import { CellIdentity, CellText, DataTable, type Column } from '@/components/ui/DataTable'
import { SearchField } from '@/components/ui/SearchField'
import { AccountStatusPill } from '@/components/ui/StatusPill'
import { useBusinessesStore } from '@/store/businessesStore'
import type { PlatformBusiness } from '@/types/models'

import { BusinessDetailPanel } from './BusinessDetailPanel'

const columns: Column<PlatformBusiness>[] = [
  {
    header: 'Business',
    flex: 4,
    render: (b) => (
      <CellIdentity avatar={<InitialAvatar name={b.name} size={36} square />} title={b.name} subtitle={b.category} />
    ),
  },
  { header: 'Owner', flex: 2, render: (b) => <CellText>{b.owner}</CellText> },
  { header: 'Team', render: (b) => <CellText>{b.team.length}</CellText> },
  { header: 'Chats', render: (b) => <CellText>{b.chats}</CellText> },
  {
    header: 'Verified',
    flex: 2,
    render: (b) =>
      b.verified ? (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand">
          <BadgeCheck size={16} aria-hidden />
          Verified
        </span>
      ) : (
        <CellText muted>No</CellText>
      ),
  },
  { header: 'Status', flex: 2, render: (b) => <AccountStatusPill suspended={b.status === 'suspended'} /> },
]

export function BusinessesPage() {
  const businesses = useBusinessesStore((s) => s.businesses)
  const setVerified = useBusinessesStore((s) => s.setVerified)
  const setStatus = useBusinessesStore((s) => s.setStatus)
  const { confirm } = useDialogs()
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return businesses.filter((b) => !q || b.name.toLowerCase().includes(q) || b.owner.toLowerCase().includes(q))
  }, [businesses, query])
  const selected = businesses.find((b) => b.id === selectedId)

  const toggleSuspend = async (business: PlatformBusiness) => {
    const suspended = business.status === 'suspended'
    const ok = await confirm({
      title: suspended ? `Unsuspend ${business.name}?` : `Suspend ${business.name}?`,
      message: suspended ? undefined : 'It will be hidden from search and its business chats become read only.',
      confirmLabel: suspended ? 'Unsuspend' : 'Suspend',
      danger: !suspended,
    })
    if (ok) setStatus(business.id, suspended ? 'active' : 'suspended')
  }

  const closePanel = () => setSelectedId(null)

  return (
    <Page
      title="Businesses"
      description={`${businesses.length} business accounts on Teamify.`}
      onPanelClose={closePanel}
      panel={
        selected && (
          <BusinessDetailPanel
            business={selected}
            onClose={closePanel}
            onToggleVerified={() => setVerified(selected.id, !selected.verified)}
            onToggleSuspend={() => toggleSuspend(selected)}
          />
        )
      }
    >
      <SearchField value={query} onChange={setQuery} placeholder="Search business or owner" />
      <DataTable
        columns={columns}
        items={visible}
        getKey={(b) => b.id}
        selectedKey={selectedId}
        onRowClick={(b) => setSelectedId(b.id)}
        emptyText="No businesses match"
      />
    </Page>
  )
}
