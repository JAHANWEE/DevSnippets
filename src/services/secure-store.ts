// ============================================================
// DevSnippets AI - SecureStore Service
// ============================================================

import * as SecureStore from 'expo-secure-store';
import { SECURE_KEYS } from '@/constants';
import { AIProviderId } from '@/types';

const keyMap: Record<AIProviderId, string> = {
  openrouter: SECURE_KEYS.OPENROUTER_API_KEY,
  openai: SECURE_KEYS.OPENAI_API_KEY,
  gemini: SECURE_KEYS.GEMINI_API_KEY,
  claude: SECURE_KEYS.CLAUDE_API_KEY,
};

export async function getAPIKey(provider: AIProviderId): Promise<string | null> {
  return SecureStore.getItemAsync(keyMap[provider]);
}

export async function setAPIKey(
  provider: AIProviderId,
  key: string
): Promise<void> {
  await SecureStore.setItemAsync(keyMap[provider], key);
}

export async function deleteAPIKey(provider: AIProviderId): Promise<void> {
  await SecureStore.deleteItemAsync(keyMap[provider]);
}

export async function hasAPIKey(provider: AIProviderId): Promise<boolean> {
  const key = await getAPIKey(provider);
  return key !== null && key.length > 0;
}
