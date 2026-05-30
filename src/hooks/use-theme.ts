// ============================================================
// DevSnippets AI - Theme Hook
// ============================================================

import { useMemo } from 'react';
import { useAppStore } from '@/store';
import { getTheme } from '@/constants/theme';

export function useTheme() {
  const themeMode = useAppStore((s) => s.themeMode);
  const theme = useMemo(() => getTheme(themeMode), [themeMode]);
  return { theme, themeMode };
}
