import React from 'react';
import { Pressable, View } from 'react-native';

import { useProfilePreferences } from '@/profile/hooks/useProfilePreferences';
import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/theme';

export function PreferenceToggle() {
  const { colors, spacing } = useTheme();
  const { preferences, setPreferences } = useProfilePreferences();
  const on = preferences.notifications;

  return (
    <Pressable
      onPress={() => setPreferences({ notifications: !on })}
      style={({ pressed }) => ({
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: 12,
        opacity: pressed ? 0.9 : 1,
      })}
    >
      <View style={{ gap: spacing.xs }}>
        <AppText variant="subtitle">Notifications</AppText>
        <AppText variant="caption" muted>
          Persisted with Zustand middleware (demo).
        </AppText>
        <AppText variant="body">{on ? 'Enabled' : 'Disabled'}</AppText>
      </View>
    </Pressable>
  );
}
