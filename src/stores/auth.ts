import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AuthUser = {
  phoneE164: string
}

type AuthState = {
  user: AuthUser | null
  otpCode: string | null
  setOtp(code: string | null): void
  signIn(user: AuthUser): void
  signOut(): void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      otpCode: null,
      setOtp: (code) => set({ otpCode: code }),
      signIn: (user) => set({ user, otpCode: null }),
      signOut: () => set({ user: null, otpCode: null })
    }),
    { name: 'auth-store' }
  )
)


