import { useProfileStore } from '@/profile/state/profileStore';

export function useProfilePreferences() {
  const preferences = useProfileStore((s) => s.preferences);
  const setPreferences = useProfileStore((s) => s.setPreferences);
  return { preferences, setPreferences };
}
