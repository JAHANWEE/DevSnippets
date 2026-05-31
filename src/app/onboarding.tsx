// ============================================================
// DevSnippets - Onboarding Screen (Swipeable full-screen)
// ============================================================

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Image,
  FlatList,
  ViewToken,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useHaptics } from '@/hooks';
import { setOnboardingComplete } from '@/services/storage';
import { Button } from '@/components/ui/button';
import { borderRadius, fontSize } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

interface OnboardingStep {
  id: string;
  image: any;
  title: string;
  description: string;
}

const STEPS: OnboardingStep[] = [
  {
    id: '1',
    image: require('@/assets/car_dev1.jpeg'),
    title: 'Save code snippets',
    description: 'Store and organize your most-used code patterns, functions, and templates locally on your device.',
  },
  {
    id: '2',
    image: require('@/assets/cat_dev2.jpeg'),
    title: 'Organize with tags',
    description: 'Use languages, tags, favorites, and pins to keep your snippets structured and easy to find.',
  },
  {
    id: '3',
    image: require('@/assets/cat_dev3.jpeg'),
    title: 'AI-powered explanations',
    description: 'Get instant code explanations, improvement suggestions, and bug detection from OpenAI, Gemini, or Claude.',
  },
  {
    id: '4',
    image: require('@/assets/cat_dev4.jpeg'),
    title: 'Works offline',
    description: 'Everything is stored locally with SQLite. No account needed. Your data stays on your device.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const haptics = useHaptics();
  const [currentStep, setCurrentStep] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleSkip = () => {
    handleComplete();
  };

  const handleComplete = async () => {
    await setOnboardingComplete();
    haptics.success();
    router.replace('/(tabs)');
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setCurrentStep(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const isLastStep = currentStep === STEPS.length - 1;

  const renderItem = ({ item }: { item: OnboardingStep }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.backgroundImage} resizeMode="cover" />
      <LinearGradient
        colors={['#000000', 'rgba(0,0,0,0.8)', 'rgba(0,0,0,0.2)', 'transparent']}
        locations={[0, 0.35, 0.6, 1]}
        style={styles.gradient}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Swipeable images */}
      <FlatList
        ref={flatListRef}
        data={STEPS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        style={StyleSheet.absoluteFill}
      />

      {/* Skip button */}
      {!isLastStep && (
        <Pressable
          onPress={handleSkip}
          hitSlop={12}
          style={[styles.skipBtn, { top: insets.top + 16 }]}
        >
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      )}

      {/* Top content */}
      <View style={[styles.topContent, { paddingTop: insets.top + 60 }]} pointerEvents="box-none">
        <Text style={styles.title}>{STEPS[currentStep].title}</Text>
        <Text style={styles.description}>{STEPS[currentStep].description}</Text>

        {/* Dots */}
        <View style={styles.dotsRow}>
          {STEPS.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentStep && styles.dotActive]}
            />
          ))}
        </View>
      </View>

      {/* Bottom area */}
      <View style={[styles.bottomContent, { paddingBottom: insets.bottom + 20 }]} pointerEvents="box-none">
        {/* Get started button on last slide */}
        {isLastStep && (
          <Button
            title="Get started"
            onPress={handleComplete}
            fullWidth
            size="lg"
          />
        )}

        {!isLastStep && (
          <Text style={styles.swipeHint}>Swipe to continue</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  slide: {
    width,
    height,
  },
  backgroundImage: {
    width,
    height,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  skipBtn: {
    position: 'absolute',
    right: 20,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
  },
  skipText: {
    color: '#FFFFFF',
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  topContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    zIndex: 5,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  description: {
    fontSize: fontSize.body,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 22,
    marginBottom: 24,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dotActive: {
    backgroundColor: '#FFFFFF',
    width: 20,
  },
  swipeHint: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: fontSize.caption,
    textAlign: 'center',
    marginBottom: 8,
  },
});
