import { api } from '@/services/api/client';

import type { DashboardPost } from '@/dashboard/types';

export const dashboardApi = {
  async listPosts(limit = 5): Promise<DashboardPost[]> {
    const { data } = await api.get<DashboardPost[]>('/posts', {
      params: { _limit: limit },
    });
    return data;
  },
};
