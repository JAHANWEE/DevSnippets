// ============================================================
// DevSnippets - Toast (Subtle, bottom-positioned)
// ============================================================

import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

export function Toast() {
  const message = useAppStore((s) => s.toastMessage);
  const hideToast = useAppStore((s) => s.hideToast);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (message) {
      const timer = setTimeout(hideToast, 2500);
      return () => clearTimeout(timer);
    }
  }, [message, hideToast]);

  if (!message) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(200)}
      exiting={FadeOutDown.duration(200)}
      style={[styles.container, { bottom: insets.bottom + 100 }]}
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: spacing.xxl,
    right: spacing.xxl,
    backgroundColor: '#1D1C1D',
    borderRadius: borderRadius.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    zIndex: 9999,
    borderWidth: 1,
    borderColor: '#3F4044',
  },
  text: {
    color: '#FFFFFF',
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
});
