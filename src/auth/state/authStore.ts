import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AuthUser } from '@/auth/types';
import { zustandPersistStorage } from '@/services/storage/persistStorage';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  setSession: (token: string, user: AuthUser) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setSession: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
    }),
    {
      name: 'auth-session',
      storage: zustandPersistStorage,
      partialize: (s) => ({ token: s.token, user: s.user }),
    }
  )
);
