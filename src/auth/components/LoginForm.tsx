import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { StyleSheet, TextInput, View } from 'react-native';

import { useLogin } from '@/auth/hooks/useLogin';
import { isValidEmail } from '@/auth/utils';
import { Button } from '@/components/ui/Button';
import { AppText } from '@/components/ui/AppText';
import { useTheme } from '@/theme';

export function LoginForm() {
  const router = useRouter();
  const { colors, spacing } = useTheme();
  const { login, loading, error } = useLogin();
  const [email, setEmail] = useState('demo@enterprise.app');
  const [password, setPassword] = useState('password');

  async function onSubmit() {
    if (!isValidEmail(email)) return;
    try {
      await login({ email, password });
      router.replace('/dashboard');
    } catch {
      /* surfaced via `error` */
    }
  }

  return (
    <View style={{ gap: spacing.md }}>
      <AppText variant="title">Sign in</AppText>
      <AppText variant="caption" muted>
        Feature-based architecture demo — uses a typed API client + persisted session.
      </AppText>

      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="Email"
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          {
            borderColor: colors.border,
            color: colors.text,
            backgroundColor: colors.surface,
            padding: spacing.sm,
          },
        ]}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="Password"
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          {
            borderColor: colors.border,
            color: colors.text,
            backgroundColor: colors.surface,
            padding: spacing.sm,
          },
        ]}
      />

      {error ? (
        <AppText variant="caption" style={{ color: colors.danger }}>
          {error}
        </AppText>
      ) : null}

      <Button title={loading ? 'Signing in…' : 'Continue'} onPress={onSubmit} disabled={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 10,
  },
});
