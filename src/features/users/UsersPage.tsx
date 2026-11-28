import { useMemo, useState } from 'react'
import { Lock } from 'lucide-react'

import { useDialogs } from '@/components/feedback/dialogContext'
import { Page } from '@/components/layout/Page'
import { InitialAvatar } from '@/components/ui/Avatar'
import { CellIdentity, CellText, DataTable, type Column } from '@/components/ui/DataTable'
import { FilterChips } from '@/components/ui/FilterChips'
import { SearchField } from '@/components/ui/SearchField'
import { AccountStatusPill } from '@/components/ui/StatusPill'
import { showToast } from '@/store/toastStore'
import { useUsersStore } from '@/store/usersStore'
import type { PlatformUser } from '@/types/models'

import { UserDetailPanel } from './UserDetailPanel'

const filters = ['all', 'owners', 'suspended'] as const
type UserFilter = (typeof filters)[number]

const filterLabels: Record<UserFilter, string> = {
  all: 'All',
  owners: 'Business owners',
  suspended: 'Suspended',
}

const columns: Column<PlatformUser>[] = [
  {
    header: 'User',
    flex: 4,
    render: (u) => <CellIdentity avatar={<InitialAvatar name={u.name} size={36} />} title={u.name} subtitle={u.email} />,
  },
  { header: 'Phone', flex: 2, render: (u) => <CellText muted={!u.phone}>{u.phone ?? 'Not added'}</CellText> },
  { header: 'Joined', flex: 2, render: (u) => <CellText muted>{u.joined}</CellText> },
  {
    header: 'Type',
    flex: 2,
    render: (u) => <CellText>{u.type === 'businessOwner' ? 'Business owner' : 'User'}</CellText>,
  },
  { header: 'Status', flex: 2, render: (u) => <AccountStatusPill suspended={u.status === 'suspended'} /> },
]

const matchesQuery = (user: PlatformUser, query: string) => {
  if (!query) return true
  const q = query.toLowerCase()
  const digits = q.replace(/\s/g, '')
  return (
    user.name.toLowerCase().includes(q) ||
    user.email.toLowerCase().includes(q) ||
    (user.phone ?? '').replace(/\s/g, '').includes(digits)
  )
}

const matchesFilter = (user: PlatformUser, filter: UserFilter) => {
  if (filter === 'owners') return user.type === 'businessOwner'
  if (filter === 'suspended') return user.status === 'suspended'
  return true
}

export function UsersPage() {
  const users = useUsersStore((s) => s.users)
  const setStatus = useUsersStore((s) => s.setStatus)
  const { confirm, prompt } = useDialogs()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<UserFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const visible = useMemo(
    () => users.filter((u) => matchesQuery(u, query.trim()) && matchesFilter(u, filter)),
    [users, query, filter],
  )
  const selected = users.find((u) => u.id === selectedId)

  const toggleSuspend = async (user: PlatformUser) => {
    if (user.status === 'suspended') {
      const ok = await confirm({ title: `Unsuspend ${user.name}?`, confirmLabel: 'Unsuspend' })
      if (ok) setStatus(user.id, 'active')
      return
    }
    const reason = await prompt({
      title: `Suspend ${user.name}?`,
      label: 'Reason (only admins see this)',
      placeholder: 'Spam reports',
      note: "They'll be logged out everywhere and can't use Teamify until you unsuspend them.",
      confirmLabel: 'Suspend',
      danger: true,
    })
    if (reason) {
      setStatus(user.id, 'suspended', reason)
      showToast(`${user.name} suspended`)
    }
  }

  const closePanel = () => setSelectedId(null)

  return (
    <Page
      title="Users"
      description={`${users.length} people have a Teamify account.`}
      onPanelClose={closePanel}
      panel={selected && <UserDetailPanel user={selected} onClose={closePanel} onToggleSuspend={toggleSuspend} />}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchField value={query} onChange={setQuery} placeholder="Search name, email or phone" />
        <FilterChips
          options={filters}
          selected={filter}
          onSelect={setFilter}
          labelOf={(f) => filterLabels[f]}
          countOf={(f) => users.filter((u) => matchesFilter(u, f)).length}
        />
      </div>
      <DataTable
        columns={columns}
        items={visible}
        getKey={(u) => u.id}
        selectedKey={selectedId}
        onRowClick={(u) => setSelectedId(u.id)}
        emptyText="No users match"
      />
      <p className="flex items-center gap-1.5 type-caption">
        <Lock size={13} />
        Admins cannot read anyone's chats.
      </p>
    </Page>
  )
}
