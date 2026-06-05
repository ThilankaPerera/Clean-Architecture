import { useCallback, useState } from 'react';

import { authApi } from '@/auth/services/authApi';
import { useAuthStore } from '@/auth/state/authStore';
import type { LoginRequest } from '@/auth/types';
import { AppError } from '@/utils/errors';

export function useLogin() {
  const setSession = useAuthStore((s) => s.setSession);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(
    async (payload: LoginRequest) => {
      setLoading(true);
      setError(null);
      try {
        const res = await authApi.login(payload);
        setSession(res.token, res.user);
      } catch (e) {
        const msg = e instanceof AppError ? e.message : 'Login failed';
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [setSession]
  );

  return { login, loading, error, clearError: () => setError(null) };
}
