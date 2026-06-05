import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { ProfilePreferences } from '@/profile/types';
import { zustandPersistStorage } from '@/services/storage/persistStorage';

type ProfileState = {
  preferences: ProfilePreferences;
  setPreferences: (patch: Partial<ProfilePreferences>) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      preferences: { notifications: true },
      setPreferences: (patch) =>
        set((s) => ({ preferences: { ...s.preferences, ...patch } })),
    }),
    {
      name: 'profile-prefs',
      storage: zustandPersistStorage,
      partialize: (s) => ({ preferences: s.preferences }),
    }
  )
);
