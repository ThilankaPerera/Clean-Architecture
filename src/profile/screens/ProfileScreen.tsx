import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';

import { PreferenceToggle } from '@/profile/components/PreferenceToggle';
import { formatUserLabel } from '@/profile/utils';
import { useAuthStore } from '@/auth/state/authStore';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { Screen } from '@/components/ui/Screen';
import { useTheme } from '@/theme';

export function ProfileScreen() {
  const { spacing } = useTheme();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <Screen scroll>
      <View style={{ gap: spacing.md }}>
        <AppText variant="title">Profile</AppText>
        {user ? (
          <AppText variant="body">{formatUserLabel(user.name, user.email)}</AppText>
        ) : (
          <AppText variant="caption" muted>
            No user
          </AppText>
        )}

        <PreferenceToggle />

        <Button
          title="Log out"
          variant="ghost"
          onPress={() => {
            logout();
            router.replace('/login');
          }}
        />
      </View>
    </Screen>
  );
}
