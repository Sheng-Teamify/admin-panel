import { create } from 'zustand'

import { seedSettings } from '@/data/seed'
import type { PlatformSettings } from '@/types/models'

interface SettingsState extends PlatformSettings {
  addCategory: (name: string) => void
  renameCategory: (from: string, to: string) => void
  removeCategory: (name: string) => void
  setTerms: (value: string) => void
  setPrivacy: (value: string) => void
  setSupportEmail: (value: string) => void
  addAdmin: (email: string) => void
  removeAdmin: (email: string) => void
}

export const useSettingsStore = create<SettingsState>()((set) => ({
  ...seedSettings,
  addCategory: (name) =>
    set((s) => (s.categories.includes(name) ? s : { categories: [...s.categories, name] })),
  renameCategory: (from, to) => set((s) => ({ categories: s.categories.map((c) => (c === from ? to : c)) })),
  removeCategory: (name) => set((s) => ({ categories: s.categories.filter((c) => c !== name) })),
  setTerms: (terms) => set({ terms }),
  setPrivacy: (privacy) => set({ privacy }),
  setSupportEmail: (supportEmail) => set({ supportEmail }),
  addAdmin: (email) =>
    set((s) => {
      const value = email.trim().toLowerCase()
      return s.admins.includes(value) ? s : { admins: [...s.admins, value] }
    }),
  removeAdmin: (email) => set((s) => ({ admins: s.admins.filter((a) => a !== email) })),
}))
