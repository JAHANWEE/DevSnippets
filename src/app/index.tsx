// ============================================================
// DevSnippets - Splash Screen (Animated)
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { palette } from '@/constants/theme';
import { CodeIcon } from '@/components/icons';
import { isOnboardingComplete } from '@/services/storage';

export default function SplashScreen() {
  const router = useRouter();
  const [destination, setDestination] = useState<string | null>(null);

  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(10);
  const subtitleOpacity = useSharedValue(0);
  const containerOpacity = useSharedValue(1);

  // Step 1: Determine destination
  useEffect(() => {
    isOnboardingComplete().then((complete) => {
      setDestination(complete ? '/(tabs)' : '/onboarding');
    });
  }, []);

  // Step 2: Once destination is known, run animations and navigate
  useEffect(() => {
    if (!destination) return;

    const doNavigate = () => {
      router.replace(destination as any);
    };

    // Logo appears
    logoOpacity.value = withTiming(1, { duration: 400, easing: Easing.out(Easing.cubic) });
    logoScale.value = withTiming(1, { duration: 500, easing: Easing.out(Easing.back(1.5)) });

    // Title slides up
    titleOpacity.value = withDelay(300, withTiming(1, { duration: 400 }));
    titleTranslateY.value = withDelay(300, withTiming(0, { duration: 400, easing: Easing.out(Easing.cubic) }));

    // Subtitle fades in
    subtitleOpacity.value = withDelay(550, withTiming(1, { duration: 350 }));

    // Fade out and navigate
    containerOpacity.value = withDelay(
      1600,
      withTiming(0, { duration: 300 }, (finished) => {
        if (finished) {
          runOnJS(doNavigate)();
        }
      })
    );
  }, [destination]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, containerAnimatedStyle]}>
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <View style={styles.logoMark}>
          <View style={[styles.logoDot, styles.dotTopLeft, { backgroundColor: palette.accent }]} />
          <View style={[styles.logoDot, styles.dotTopRight, { backgroundColor: palette.green }]} />
          <View style={[styles.logoDot, styles.dotBottomLeft, { backgroundColor: palette.yellow }]} />
          <View style={[styles.logoDot, styles.dotBottomRight, { backgroundColor: palette.red }]} />
          <View style={styles.logoCenter}>
            <CodeIcon size={18} color="#FFFFFF" />
          </View>
        </View>
      </Animated.View>

      <Animated.View style={titleAnimatedStyle}>
        <Text style={styles.title}>DevSnippets</Text>
      </Animated.View>

      <Animated.View style={subtitleAnimatedStyle}>
        <Text style={styles.subtitle}>Code snippets, organized.</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1D21',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoMark: {
    width: 64,
    height: 64,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoDot: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 4,
  },
  dotTopLeft: {
    top: 0,
    left: 6,
  },
  dotTopRight: {
    top: 0,
    right: 6,
  },
  dotBottomLeft: {
    bottom: 0,
    left: 6,
  },
  dotBottomRight: {
    bottom: 0,
    right: 6,
  },
  logoCenter: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#611F69',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#ABABAD',
    marginTop: 6,
    fontWeight: '400',
  },
});
