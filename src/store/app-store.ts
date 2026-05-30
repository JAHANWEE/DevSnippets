// ============================================================
// DevSnippets AI - App Store (Zustand)
// ============================================================

import { create } from 'zustand';
import { ThemeMode, AIExplanation } from '@/types';
import { getThemeMode, setThemeMode as saveThemeMode } from '@/services/storage';
import { getAIProvider, setAIProvider as saveAIProvider } from '@/services/storage';
import { explainCode } from '@/services/ai-provider';

interface AppState {
  themeMode: ThemeMode;
  aiProvider: string;
  aiLoading: boolean;
  aiError: string | null;
  aiResult: AIExplanation | null;
  isInitialized: boolean;
  toastMessage: string | null;

  // Actions
  initialize: () => Promise<void>;
  setThemeMode: (mode: ThemeMode) => Promise<void>;
  toggleTheme: () => Promise<void>;
  setAIProvider: (provider: string) => Promise<void>;
  explainCode: (code: string, language: string) => Promise<void>;
  clearAIResult: () => void;
  showToast: (message: string) => void;
  hideToast: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  themeMode: 'dark',
  aiProvider: 'openai',
  aiLoading: false,
  aiError: null,
  aiResult: null,
  isInitialized: false,
  toastMessage: null,

  initialize: async () => {
    try {
      const themeMode = await getThemeMode();
      const aiProvider = await getAIProvider();
      set({ themeMode, aiProvider, isInitialized: true });
    } catch {
      set({ isInitialized: true });
    }
  },

  setThemeMode: async (mode) => {
    await saveThemeMode(mode);
    set({ themeMode: mode });
  },

  toggleTheme: async () => {
    const newMode = get().themeMode === 'dark' ? 'light' : 'dark';
    await saveThemeMode(newMode);
    set({ themeMode: newMode });
  },

  setAIProvider: async (provider) => {
    await saveAIProvider(provider);
    set({ aiProvider: provider });
  },

  explainCode: async (code, language) => {
    set({ aiLoading: true, aiError: null, aiResult: null });
    try {
      const result = await explainCode(code, language, get().aiProvider);
      set({ aiResult: result, aiLoading: false });
    } catch (error) {
      set({ aiError: (error as Error).message, aiLoading: false });
    }
  },

  clearAIResult: () => set({ aiResult: null, aiError: null }),

  showToast: (message) => {
    set({ toastMessage: message });
    setTimeout(() => set({ toastMessage: null }), 3000);
  },

  hideToast: () => set({ toastMessage: null }),
}));
