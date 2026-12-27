import { create } from 'zustand'
import { createMockToken, type LoginCredentials } from '../services/auth'

interface AuthState {
  token: string | null
  userEmail: string | null
  login: (credentials: LoginCredentials) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  userEmail: null,
  login: ({ email }) => set({
    token: createMockToken(),
    userEmail: email.trim().toLowerCase(),
  }),
  logout: () => set({ token: null, userEmail: null }),
}))
