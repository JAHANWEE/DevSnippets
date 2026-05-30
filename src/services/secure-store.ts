// ============================================================
// DevSnippets AI - SecureStore Service
// ============================================================

import * as SecureStore from 'expo-secure-store';
import { SECURE_KEYS } from '@/constants';

export async function getAPIKey(
  provider: 'openai' | 'gemini' | 'claude'
): Promise<string | null> {
  const keyMap = {
    openai: SECURE_KEYS.OPENAI_API_KEY,
    gemini: SECURE_KEYS.GEMINI_API_KEY,
    claude: SECURE_KEYS.CLAUDE_API_KEY,
  };

  return SecureStore.getItemAsync(keyMap[provider]);
}

export async function setAPIKey(
  provider: 'openai' | 'gemini' | 'claude',
  key: string
): Promise<void> {
  const keyMap = {
    openai: SECURE_KEYS.OPENAI_API_KEY,
    gemini: SECURE_KEYS.GEMINI_API_KEY,
    claude: SECURE_KEYS.CLAUDE_API_KEY,
  };

  await SecureStore.setItemAsync(keyMap[provider], key);
}

export async function deleteAPIKey(
  provider: 'openai' | 'gemini' | 'claude'
): Promise<void> {
  const keyMap = {
    openai: SECURE_KEYS.OPENAI_API_KEY,
    gemini: SECURE_KEYS.GEMINI_API_KEY,
    claude: SECURE_KEYS.CLAUDE_API_KEY,
  };

  await SecureStore.deleteItemAsync(keyMap[provider]);
}

export async function hasAPIKey(
  provider: 'openai' | 'gemini' | 'claude'
): Promise<boolean> {
  const key = await getAPIKey(provider);
  return key !== null && key.length > 0;
}
