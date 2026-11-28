import { beforeEach, describe, expect, it } from 'vitest'

import { seedBusinesses, seedReports, seedSettings, seedUsers } from '@/data/seed'

import { useAuthStore } from './authStore'
import { useBusinessesStore } from './businessesStore'
import { useReportsStore } from './reportsStore'
import { useSettingsStore } from './settingsStore'
import { useUsersStore } from './usersStore'

beforeEach(() => {
  useAuthStore.setState({ email: null, failures: 0, lockedUntil: null })
  useSettingsStore.setState(seedSettings)
  useUsersStore.setState({ users: seedUsers })
  useBusinessesStore.setState({ businesses: seedBusinesses })
  useReportsStore.setState({ reports: seedReports })
})

describe('auth', () => {
  it('only lets known admin emails log in', () => {
    const { logIn } = useAuthStore.getState()
    expect(logIn('someone@mail.com', 'password123')).not.toBeNull()
    expect(logIn('admin@teamify.app', 'short')).not.toBeNull()
    expect(logIn('Admin@Teamify.app', 'password123')).toBeNull()
    expect(useAuthStore.getState().email).toBe('admin@teamify.app')
  })

  it('locks after five wrong tries', () => {
    const { logIn } = useAuthStore.getState()
    for (let i = 0; i < 5; i++) logIn('admin@teamify.app', 'wrong')
    expect(logIn('admin@teamify.app', 'password123')).toMatch(/Too many tries/)
  })
})

describe('reports', () => {
  it('closing a report logs the action and the admin', () => {
    useAuthStore.getState().logIn('admin@teamify.app', 'password123')
    useReportsStore.getState().close('r1', 'Dismissed')
    const report = useReportsStore.getState().reports.find((r) => r.id === 'r1')
    expect(report?.status).toBe('closed')
    expect(report?.action).toBe('Dismissed')
    expect(report?.closedBy).toBe('admin@teamify.app')
  })
})

describe('moderation', () => {
  it('suspends and restores a user with a reason', () => {
    const { setStatus } = useUsersStore.getState()
    setStatus('u2', 'suspended', 'Spam')
    expect(useUsersStore.getState().users.find((u) => u.id === 'u2')?.suspendReason).toBe('Spam')
    setStatus('u2', 'active')
    expect(useUsersStore.getState().users.find((u) => u.id === 'u2')?.suspendReason).toBeUndefined()
  })

  it('verifies a business', () => {
    useBusinessesStore.getState().setVerified('b2', true)
    expect(useBusinessesStore.getState().businesses.find((b) => b.id === 'b2')?.verified).toBe(true)
  })
})

describe('settings', () => {
  it('does not add duplicate categories or admins', () => {
    const { addCategory, addAdmin } = useSettingsStore.getState()
    addCategory('Florist')
    addAdmin('ADMIN@teamify.app')
    expect(useSettingsStore.getState().categories.filter((c) => c === 'Florist')).toHaveLength(1)
    expect(useSettingsStore.getState().admins).toHaveLength(1)
  })
})
