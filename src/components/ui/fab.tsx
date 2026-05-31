// ============================================================
// DevSnippets - FAB (Compact)
// ============================================================

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useHaptics } from '@/hooks';
import { PlusIcon } from '@/components/icons';
import { borderRadius } from '@/constants/theme';
import { palette } from '@/constants/theme';

interface FABProps {
  onPress: () => void;
}

export function FAB({ onPress }: FABProps) {
  const haptics = useHaptics();

  const handlePress = () => {
    haptics.medium();
    onPress();
  };

  return (
    <Animated.View entering={FadeIn.delay(200).duration(200)} style={styles.container}>
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [styles.fab, { opacity: pressed ? 0.8 : 1 }]}
      >
        <PlusIcon size={20} color="#FFFFFF" />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 100,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.xl,
    backgroundColor: palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
