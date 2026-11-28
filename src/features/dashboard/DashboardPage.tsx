import { ArrowRight, BadgeCheck, Ban, Flag, MessageCircle, MessagesSquare, Store, UserPlus, Users } from 'lucide-react'
import { useNavigate } from 'react-router'

import { Page } from '@/components/layout/Page'
import { Button } from '@/components/ui/Button'
import { IconTile, SectionCard, StatCard, type CardTone } from '@/components/ui/Card'
import { DataTable } from '@/components/ui/DataTable'
import { openReportColumns } from '@/features/reports/reportColumns'
import { routes } from '@/routes'
import { useAuthStore } from '@/store/authStore'
import { useBusinessesStore } from '@/store/businessesStore'
import { useReportsStore } from '@/store/reportsStore'
import { useUsersStore } from '@/store/usersStore'

interface AttentionItem {
  label: string
  count: number
  icon: typeof Flag
  tone: CardTone
  to: string
}

export function DashboardPage() {
  const navigate = useNavigate()
  const email = useAuthStore((s) => s.email)
  const users = useUsersStore((s) => s.users)
  const businesses = useBusinessesStore((s) => s.businesses)
  const reports = useReportsStore((s) => s.reports)

  const openReports = reports.filter((r) => r.status === 'open').length

  const stats = [
    { label: 'Total users', value: users.length, icon: Users, tone: 'brand' as const },
    { label: 'Business accounts', value: businesses.length, icon: Store, tone: 'gold' as const },
    { label: 'Chats', value: businesses.reduce((sum, b) => sum + b.chats, 0), icon: MessagesSquare, tone: 'info' as const },
    { label: 'Messages today', value: 0, icon: MessageCircle, tone: 'success' as const },
    { label: 'Open reports', value: openReports, icon: Flag, tone: 'danger' as const },
    { label: 'New users this week', value: users.length, icon: UserPlus, tone: 'amber' as const },
  ]

  const attention: AttentionItem[] = [
    { label: 'Open reports to review', count: openReports, icon: Flag, tone: 'danger', to: routes.reports },
    {
      label: 'Businesses not verified',
      count: businesses.filter((b) => !b.verified).length,
      icon: BadgeCheck,
      tone: 'gold',
      to: routes.businesses,
    },
    {
      label: 'Suspended users',
      count: users.filter((u) => u.status === 'suspended').length,
      icon: Ban,
      tone: 'amber',
      to: routes.users,
    },
  ]

  return (
    <Page title="Dashboard" description="An overview of everything happening on Teamify.">
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-brand-light via-brand to-brand-dark p-7 text-white shadow-raised">
        <div className="pointer-events-none absolute -top-20 -right-10 size-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 size-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="min-w-0 flex-1">
            <p className="type-overline text-gold!">Welcome back</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight">{email}</h2>
            <p className="mt-1.5 type-small text-white/80">
              {openReports > 0
                ? `You have ${openReports} open ${openReports === 1 ? 'report' : 'reports'} waiting for review.`
                : 'All reports are reviewed. Nice work.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(routes.reports)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 type-label text-brand shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Review reports
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map((s, i) => (
          <div key={s.label} className="animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
            <StatCard label={s.label} value={s.value} icon={s.icon} tone={s.tone} />
          </div>
        ))}
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-3">
        <SectionCard
          className="xl:col-span-2"
          title="Latest reports"
          description="The newest reports from people on Teamify"
          icon={Flag}
          tone="danger"
          action={
            <Button size="sm" onClick={() => navigate(routes.reports)}>
              View all
            </Button>
          }
        >
          <div className="-mx-5 -mb-5 border-t border-line/70">
            <DataTable
              bare
              columns={openReportColumns}
              items={reports.slice(0, 5)}
              getKey={(r) => r.id}
              onRowClick={() => navigate(routes.reports)}
              emptyText="No reports yet"
            />
          </div>
        </SectionCard>

        <SectionCard title="Needs attention" description="Items waiting on an admin">
          <ul className="flex flex-col gap-2">
            {attention.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => navigate(item.to)}
                  className="group flex w-full items-center gap-3 rounded-xl border border-line/70 p-3 text-left transition-all hover:border-line hover:bg-canvas"
                >
                  <IconTile icon={item.icon} tone={item.tone} size={36} />
                  <span className="flex-1 type-label">{item.label}</span>
                  <span className="type-heading">{item.count}</span>
                  <ArrowRight size={16} className="text-muted transition-transform group-hover:translate-x-0.5" />
                </button>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </Page>
  )
}
