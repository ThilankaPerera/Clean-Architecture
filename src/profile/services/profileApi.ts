import { api } from '@/services/api/client';

/** Example typed GET — not required for minimal profile UI. */
export const profileApi = {
  async ping(): Promise<boolean> {
    await api.get('/posts', { params: { _limit: 1 } });
    return true;
  },
};
