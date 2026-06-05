import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/theme';

type Props = PressableProps & {
  title: string;
  variant?: 'primary' | 'ghost';
};

export function Button({ title, variant = 'primary', style, disabled, ...rest }: Props) {
  const { colors, spacing } = useTheme();
  const isPrimary = variant === 'primary';

  const resolveStyle = (state: PressableStateCallbackType): StyleProp<ViewStyle> => {
    const dynamic: ViewStyle = {
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      backgroundColor: isPrimary ? colors.primary : 'transparent',
      borderWidth: isPrimary ? 0 : 1,
      borderColor: colors.border,
      opacity: disabled ? 0.5 : state.pressed ? 0.85 : 1,
    };
    const extra = typeof style === 'function' ? style(state) : style;
    return [styles.base, dynamic, extra];
  };

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      style={resolveStyle}
      {...rest}
    >
      <Text
        style={{
          color: isPrimary ? colors.primaryText : colors.text,
          fontWeight: '600',
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
