// ============================================================
// DevSnippets - Root Layout
// ============================================================

import 'react-native-get-random-values';
import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import { useAppStore } from '@/store';
import { useSnippetsStore } from '@/store';
import { seedDatabase } from '@/database/seed';
import { ensureDirectories } from '@/services/file-system';
import { isOnboardingComplete } from '@/services/storage';
import { Toast } from '@/components/ui/toast';
import { OfflineBanner } from '@/components/ui/offline-banner';

export default function RootLayout() {
  const initialize = useAppStore((s) => s.initialize);
  const themeMode = useAppStore((s) => s.themeMode);
  const loadSnippets = useSnippetsStore((s) => s.loadSnippets);
  const loadStatistics = useSnippetsStore((s) => s.loadStatistics);

  useEffect(() => {
    async function boot() {
      await initialize();
      await ensureDirectories();
      await seedDatabase();
      await loadSnippets();
      await loadStatistics();
      // Clear onboarding flag on first install (no snippets before seed)
    }
    boot();
  }, []);

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
      <OfflineBanner />
      <Toast />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: themeMode === 'dark' ? '#1A1D21' : '#FFFFFF' },
        }}
      >
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" options={{ animation: 'fade' }} />
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen
          name="create"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="snippet/[id]" />
        <Stack.Screen
          name="ai-explain"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen
          name="import"
          options={{ presentation: 'modal', animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="stats" />
        <Stack.Screen name="file-viewer" />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
