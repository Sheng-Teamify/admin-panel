import { useState } from 'react'
import { Flag, LayoutDashboard, LogOut, Menu, Settings, Store, Users, X, type LucideIcon } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router'

import { InitialAvatar } from '@/components/ui/Avatar'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/cn'
import { routes } from '@/routes'
import { useAuthStore } from '@/store/authStore'
import { useReportsStore } from '@/store/reportsStore'

interface MenuItem {
  to: string
  label: string
  icon: LucideIcon
}

const menu: MenuItem[] = [
  { to: routes.dashboard, label: 'Dashboard', icon: LayoutDashboard },
  { to: routes.users, label: 'Users', icon: Users },
  { to: routes.businesses, label: 'Businesses', icon: Store },
  { to: routes.reports, label: 'Reports', icon: Flag },
  { to: routes.settings, label: 'Settings', icon: Settings },
]

function SideMenu({ onNavigate, onClose }: { onNavigate?: () => void; onClose?: () => void }) {
  const email = useAuthStore((s) => s.email) ?? ''
  const logOut = useAuthStore((s) => s.logOut)
  const openReports = useReportsStore((s) => s.reports.filter((r) => r.status === 'open').length)

  return (
    <nav className="flex h-full w-66 flex-col border-r border-line/70 bg-page">
      <div className="flex h-18 items-center justify-between px-6">
        <Logo height={32} />
        {onClose && (
          <button type="button" aria-label="Close menu" onClick={onClose} className="rounded-full p-2 text-muted hover:bg-panel">
            <X size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-2">
        <p className="mb-2 px-3 type-overline text-[11px]">Admin panel</p>
        <ul className="flex flex-col gap-1">
          {menu.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 type-label transition-all duration-200',
                    isActive ? 'bg-brand-tint text-brand' : 'text-ink/80 hover:bg-canvas hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="absolute inset-y-2 -left-4 w-1 rounded-r-full bg-brand" />}
                    <Icon
                      size={19}
                      strokeWidth={isActive ? 2.4 : 2}
                      className={cn('transition-colors', isActive ? 'text-brand' : 'text-muted group-hover:text-ink')}
                    />
                    <span className="flex-1">{label}</span>
                    {to === routes.reports && openReports > 0 && (
                      <span className="min-w-5 rounded-full bg-brand px-1.5 text-center text-[11px] leading-5 font-bold text-white">
                        {openReports}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-3 rounded-2xl border border-line/70 bg-canvas p-3">
          <InitialAvatar name={email} size={36} />
          <div className="min-w-0 flex-1">
            <p className="truncate type-label">{email}</p>
            <p className="type-caption">Administrator</p>
          </div>
          <button
            type="button"
            aria-label="Log out"
            title="Log out"
            onClick={logOut}
            className="rounded-full p-2 text-muted transition-colors hover:bg-danger-tint hover:text-danger"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  )
}

export function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className="flex h-full">
      <aside className="hidden shrink-0 nav:block">
        <SideMenu />
      </aside>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 nav:hidden">
          <div className="absolute inset-0 animate-fade-in bg-ink/40 backdrop-blur-[2px]" onClick={() => setDrawerOpen(false)} />
          <div className="relative h-full w-fit animate-slide-in-left shadow-raised">
            <SideMenu onNavigate={() => setDrawerOpen(false)} onClose={() => setDrawerOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line/70 bg-page px-4 nav:hidden">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setDrawerOpen(true)}
            className="rounded-full p-2 transition-colors hover:bg-panel"
          >
            <Menu size={22} />
          </button>
          <Logo height={28} />
        </header>
        <main key={pathname} className="min-h-0 flex-1 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
