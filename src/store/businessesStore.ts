import { create } from 'zustand'

import { seedBusinesses } from '@/data/seed'
import type { AccountStatus, PlatformBusiness } from '@/types/models'

interface BusinessesState {
  businesses: PlatformBusiness[]
  setVerified: (id: string, verified: boolean) => void
  setStatus: (id: string, status: AccountStatus) => void
  suspendByName: (name: string) => void
}

export const useBusinessesStore = create<BusinessesState>()((set) => ({
  businesses: seedBusinesses,
  setVerified: (id, verified) =>
    set((s) => ({ businesses: s.businesses.map((b) => (b.id === id ? { ...b, verified } : b)) })),
  setStatus: (id, status) =>
    set((s) => ({ businesses: s.businesses.map((b) => (b.id === id ? { ...b, status } : b)) })),
  suspendByName: (name) =>
    set((s) => ({
      businesses: s.businesses.map((b) => (b.name === name ? { ...b, status: 'suspended' } : b)),
    })),
}))
