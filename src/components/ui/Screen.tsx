import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View, type ViewProps } from 'react-native';

import { useTheme } from '@/theme';

type Props = ViewProps & {
  scroll?: boolean;
  children: React.ReactNode;
};

export function Screen({ scroll, children, style, ...rest }: Props) {
  const { colors, spacing } = useTheme();

  const content = (
    <View style={[styles.inner, { padding: spacing.md }]} {...rest}>
      {children}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[styles.scroll, { padding: spacing.md }]}>
          {children}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  inner: { flex: 1 },
  scroll: { flexGrow: 1 },
});
