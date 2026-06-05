import React from 'react';
import { View } from 'react-native';

import { PostList } from '@/dashboard/components/PostList';
import { useDashboardPosts } from '@/dashboard/hooks/useDashboardPosts';
import { useDashboardStore } from '@/dashboard/state/dashboardStore';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme } from '@/theme';

export function DashboardScreen() {
  const { spacing } = useTheme();
  const { posts, loading, error, reload } = useDashboardPosts();
  const lastRefreshedAt = useDashboardStore((s) => s.lastRefreshedAt);

  return (
    <Screen scroll>
      <View style={{ gap: spacing.md }}>
        <AppText variant="title">Dashboard</AppText>
        <AppText variant="caption" muted>
          Data layer: typed Axios client + feature service + hook.
          {lastRefreshedAt ? ` Last refresh: ${new Date(lastRefreshedAt).toLocaleTimeString()}` : ''}
        </AppText>
        <PostList posts={posts} loading={loading} error={error} onRetry={reload} />
      </View>
    </Screen>
  );
}
