// ============================================================
// DevSnippets AI - AsyncStorage Service
// ============================================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/constants';
import { ThemeMode } from '@/types';

export async function getThemeMode(): Promise<ThemeMode> {
  const mode = await AsyncStorage.getItem(STORAGE_KEYS.THEME_MODE);
  return (mode as ThemeMode) || 'dark';
}

export async function setThemeMode(mode: ThemeMode): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.THEME_MODE, mode);
}

export async function isOnboardingComplete(): Promise<boolean> {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
  return value === 'true';
}

export async function setOnboardingComplete(): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
}

export async function getRecentSnippetIds(): Promise<string[]> {
  const value = await AsyncStorage.getItem(STORAGE_KEYS.RECENT_SNIPPETS);
  return value ? JSON.parse(value) : [];
}

export async function addRecentSnippetId(id: string): Promise<void> {
  const recent = await getRecentSnippetIds();
  const updated = [id, ...recent.filter((r) => r !== id)].slice(0, 20);
  await AsyncStorage.setItem(STORAGE_KEYS.RECENT_SNIPPETS, JSON.stringify(updated));
}

export async function getDefaultLanguage(): Promise<string> {
  const lang = await AsyncStorage.getItem(STORAGE_KEYS.DEFAULT_LANGUAGE);
  return lang || 'JavaScript';
}

export async function setDefaultLanguage(language: string): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.DEFAULT_LANGUAGE, language);
}

export async function getAIProvider(): Promise<string> {
  const provider = await AsyncStorage.getItem(STORAGE_KEYS.AI_PROVIDER);
  return provider || 'openai';
}

export async function setAIProvider(provider: string): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.AI_PROVIDER, provider);
}
