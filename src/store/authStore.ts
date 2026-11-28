import { create } from 'zustand'

import { useSettingsStore } from './settingsStore'

const maxAttempts = 5
const lockMinutes = 15

interface AuthState {
  email: string | null
  failures: number
  lockedUntil: number | null
  logIn: (email: string, password: string) => string | null
  logOut: () => void
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  email: null,
  failures: 0,
  lockedUntil: null,
  logIn: (email, password) => {
    const { lockedUntil, failures } = get()
    if (lockedUntil !== null && Date.now() < lockedUntil) {
      return `Too many tries. Try again in ${lockMinutes} minutes.`
    }
    const value = email.trim().toLowerCase()
    const known = useSettingsStore.getState().admins.includes(value)
    if (!known || password.length < 8) {
      const next = failures + 1
      set({
        failures: next,
        lockedUntil: next >= maxAttempts ? Date.now() + lockMinutes * 60_000 : null,
      })
      return 'Email or password is wrong'
    }
    set({ email: value, failures: 0, lockedUntil: null })
    return null
  },
  logOut: () => set({ email: null }),
}))
