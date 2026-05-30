// ============================================================
// DevSnippets - Badge/Chip Component (Compact tags)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'accent';
  onPress?: () => void;
  selected?: boolean;
  size?: 'sm' | 'md';
}

export function Badge({ label, variant = 'default', onPress, selected, size = 'md' }: BadgeProps) {
  const { theme } = useTheme();

  const getColors = () => {
    if (selected) return { bg: theme.primary + '25', text: '#FFFFFF', border: theme.primary };
    switch (variant) {
      case 'primary':
        return { bg: theme.primary + '18', text: theme.primary, border: 'transparent' };
      case 'accent':
        return { bg: '#36C5F0' + '18', text: '#36C5F0', border: 'transparent' };
      case 'success':
        return { bg: theme.success + '18', text: theme.success, border: 'transparent' };
      case 'warning':
        return { bg: theme.warning + '18', text: theme.warning, border: 'transparent' };
      case 'error':
        return { bg: theme.error + '18', text: theme.error, border: 'transparent' };
      default:
        return { bg: theme.border + '40', text: theme.textSecondary, border: 'transparent' };
    }
  };

  const colors = getColors();

  const content = (
    <View
      style={[
        styles.badge,
        size === 'sm' && styles.badgeSm,
        { backgroundColor: colors.bg, borderColor: colors.border, borderWidth: selected ? 1 : 0 },
      ]}
    >
      <Text style={[styles.text, size === 'sm' && styles.textSm, { color: colors.text }]}>
        {label}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.sm,
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  text: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  textSm: {
    fontSize: 10,
  },
});
