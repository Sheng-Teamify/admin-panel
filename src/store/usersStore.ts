import { create } from 'zustand'

import { seedUsers } from '@/data/seed'
import type { AccountStatus, PlatformUser } from '@/types/models'

interface UsersState {
  users: PlatformUser[]
  setStatus: (id: string, status: AccountStatus, reason?: string) => void
  suspendByName: (name: string) => void
}

export const useUsersStore = create<UsersState>()((set) => ({
  users: seedUsers,
  setStatus: (id, status, reason) =>
    set((s) => ({
      users: s.users.map((u) =>
        u.id === id ? { ...u, status, suspendReason: status === 'suspended' ? reason : undefined } : u,
      ),
    })),
  suspendByName: (name) =>
    set((s) => ({ users: s.users.map((u) => (u.name === name ? { ...u, status: 'suspended' } : u)) })),
}))
