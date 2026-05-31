// ============================================================
// DevSnippets - Onboarding Screen
// ============================================================

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { useHaptics } from '@/hooks';
import { setOnboardingComplete } from '@/services/storage';
import { CodeIcon, StarIcon, BoltIcon, FolderIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { palette, borderRadius, fontSize, spacing } from '@/constants/theme';

const { width } = Dimensions.get('window');

interface OnboardingStep {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const STEPS: OnboardingStep[] = [
  {
    icon: <CodeIcon size={32} color={palette.accent} />,
    title: 'Save code snippets',
    description: 'Store and organize your most-used code patterns, functions, and templates locally on your device.',
  },
  {
    icon: <StarIcon size={32} color={palette.yellow} />,
    title: 'Organize with tags',
    description: 'Use languages, tags, favorites, and pins to keep your snippets structured and easy to find.',
  },
  {
    icon: <BoltIcon size={32} color={palette.accent} />,
    title: 'AI-powered explanations',
    description: 'Get instant code explanations, improvement suggestions, and bug detection from OpenAI, Gemini, or Claude.',
  },
  {
    icon: <FolderIcon size={32} color={palette.green} />,
    title: 'Works offline',
    description: 'Everything is stored locally with SQLite. No account needed. Your data stays on your device.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const haptics = useHaptics();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    haptics.light();
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = async () => {
    await setOnboardingComplete();
    haptics.success();
    router.replace('/(tabs)');
  };

  const step = STEPS[currentStep];

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
      {/* Skip */}
      <View style={styles.topRow}>
        <View />
        {currentStep < STEPS.length - 1 && (
          <Pressable onPress={handleSkip} hitSlop={8}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        )}
      </View>

      {/* Content */}
      <Animated.View key={currentStep} entering={FadeIn.duration(300)} style={styles.content}>
        <View style={styles.iconContainer}>{step.icon}</View>
        <Text style={styles.title}>{step.title}</Text>
        <Text style={styles.description}>{step.description}</Text>
      </Animated.View>

      {/* Dots */}
      <View style={styles.dotsRow}>
        {STEPS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentStep && styles.dotActive,
            ]}
          />
        ))}
      </View>

      {/* Action */}
      <View style={styles.actionRow}>
        <Button
          title={currentStep === STEPS.length - 1 ? 'Get started' : 'Continue'}
          onPress={handleNext}
          fullWidth
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1D21',
    paddingHorizontal: 24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  skipText: {
    color: '#ABABAD',
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.xl,
    backgroundColor: '#222529',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: fontSize.body,
    color: '#ABABAD',
    textAlign: 'center',
    lineHeight: 22,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 32,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3F4044',
  },
  dotActive: {
    backgroundColor: palette.accent,
    width: 20,
  },
  actionRow: {
    paddingHorizontal: 8,
  },
});
