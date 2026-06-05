import React from 'react';
import { Text, type TextProps } from 'react-native';

import { useTheme } from '@/theme';

type Variant = 'title' | 'subtitle' | 'body' | 'caption';

type Props = TextProps & {
  variant?: Variant;
  muted?: boolean;
};

export function AppText({ variant = 'body', muted, style, ...rest }: Props) {
  const { colors, typography } = useTheme();
  const typo = typography[variant];
  return (
    <Text
      style={[
        typo,
        { color: muted ? colors.textMuted : colors.text },
        style,
      ]}
      {...rest}
    />
  );
}
