import { createBrowserRouter, Navigate } from 'react-router'

import { AdminLayout } from '@/components/layout/AdminLayout'
import { GuestOnly, RequireAuth } from '@/components/layout/RouteGuards'
import { ForgotPasswordPage } from '@/features/auth/ForgotPasswordPage'
import { LoginPage } from '@/features/auth/LoginPage'
import { BusinessesPage } from '@/features/businesses/BusinessesPage'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { ReportsPage } from '@/features/reports/ReportsPage'
import { SettingsPage } from '@/features/settings/SettingsPage'
import { UsersPage } from '@/features/users/UsersPage'
import { routes } from '@/routes'

export const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [
      { path: routes.login, element: <LoginPage /> },
      { path: routes.forgotPassword, element: <ForgotPasswordPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: routes.dashboard, element: <DashboardPage /> },
          { path: routes.users, element: <UsersPage /> },
          { path: routes.businesses, element: <BusinessesPage /> },
          { path: routes.reports, element: <ReportsPage /> },
          { path: routes.settings, element: <SettingsPage /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to={routes.dashboard} replace /> },
])
