import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { truncateTitle } from '@/dashboard/utils';
import type { DashboardPost } from '@/dashboard/types';
import { useTheme } from '@/theme';

type Props = {
  posts: DashboardPost[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
};

export function PostList({ posts, loading, error, onRetry }: Props) {
  const { colors, spacing } = useTheme();

  if (loading) {
    return <ActivityIndicator color={colors.primary} />;
  }

  if (error) {
    return (
      <View style={{ gap: spacing.sm }}>
        <AppText variant="body" style={{ color: colors.danger }}>
          {error}
        </AppText>
        <Button title="Retry" variant="ghost" onPress={onRetry} />
      </View>
    );
  }

  return (
    <View style={{ gap: spacing.sm }}>
      {posts.map((p) => (
        <View
          key={p.id}
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              padding: spacing.sm,
            },
          ]}
        >
          <AppText variant="caption" muted>
            #{p.id}
          </AppText>
          <AppText variant="subtitle">{truncateTitle(p.title)}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
  },
});
