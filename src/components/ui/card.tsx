// ============================================================
// DevSnippets - Card Component (Minimal, border-based)
// ============================================================

import React from 'react';
import { View, StyleSheet, Pressable, ViewStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '@/hooks';
import { borderRadius, spacing } from '@/constants/theme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  index?: number;
  variant?: 'default' | 'bordered' | 'flat';
}

export function Card({ children, onPress, style, index = 0, variant = 'default' }: CardProps) {
  const { theme } = useTheme();

  const cardStyle = [
    styles.card,
    variant === 'bordered' && { borderColor: theme.border, borderWidth: 1 },
    variant === 'flat' && { backgroundColor: 'transparent', padding: 0 },
    variant === 'default' && { backgroundColor: theme.surface, borderColor: theme.border, borderWidth: 1 },
    style,
  ];

  const content = (
    <Animated.View entering={FadeIn.delay(index * 30).duration(200)} style={cardStyle}>
      {children}
    </Animated.View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
});
