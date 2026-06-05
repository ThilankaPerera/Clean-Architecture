import { Redirect } from 'expo-router';

import { useAuthStore } from '@/auth/state/authStore';

export default function Index() {
  const token = useAuthStore((s) => s.token);
  if (token) {
    return <Redirect href="/dashboard" />;
  }
  return <Redirect href="/login" />;
}
