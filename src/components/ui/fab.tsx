// ============================================================
// DevSnippets - FAB (Compact, professional)
// ============================================================

import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useHaptics } from '@/hooks';
import { borderRadius } from '@/constants/theme';
import { palette } from '@/constants/theme';

interface FABProps {
  onPress: () => void;
  icon?: string;
}

export function FAB({ onPress, icon = '+' }: FABProps) {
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
        <Text style={styles.icon}>{icon}</Text>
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
  icon: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: '300',
    marginTop: -1,
  },
});
