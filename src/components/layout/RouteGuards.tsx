import { Navigate, Outlet } from 'react-router'

import { routes } from '@/routes'
import { useAuthStore } from '@/store/authStore'

export function RequireAuth() {
  const email = useAuthStore((s) => s.email)
  return email ? <Outlet /> : <Navigate to={routes.login} replace />
}

export function GuestOnly() {
  const email = useAuthStore((s) => s.email)
  return email ? <Navigate to={routes.dashboard} replace /> : <Outlet />
}
