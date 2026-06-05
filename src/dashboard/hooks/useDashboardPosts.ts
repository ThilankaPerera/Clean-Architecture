import { useCallback, useEffect, useState } from 'react';

import { dashboardApi } from '@/dashboard/services/dashboardApi';
import { useDashboardStore } from '@/dashboard/state/dashboardStore';
import type { DashboardPost } from '@/dashboard/types';
import { AppError } from '@/utils/errors';

export function useDashboardPosts() {
  const touchRefresh = useDashboardStore((s) => s.touchRefresh);
  const [posts, setPosts] = useState<DashboardPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardApi.listPosts();
      setPosts(data);
      touchRefresh();
    } catch (e) {
      setError(e instanceof AppError ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [touchRefresh]);

  useEffect(() => {
    void load();
  }, [load]);

  return { posts, loading, error, reload: load };
}
