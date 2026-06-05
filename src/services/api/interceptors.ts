/* eslint-disable @typescript-eslint/no-require-imports */
import type { AxiosInstance } from 'axios';

import { toAppError } from '@/utils/errors';

/**
 * Lazy-load auth store to avoid circular imports (client → interceptors → store → services → client).
 */
function getAuthStore() {
  return require('@/auth/state/authStore') as typeof import('@/auth/state/authStore');
}

export function attachInterceptors(api: AxiosInstance) {
  api.interceptors.request.use((config) => {
    const token = getAuthStore().useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      const status = error?.response?.status;
      if (status === 401) {
        getAuthStore().useAuthStore.getState().logout();
      }
      return Promise.reject(toAppError(error));
    }
  );
}
