// ============================================================
// DevSnippets - Drawer Hook
// ============================================================

import { useState, useCallback } from 'react';
import { useSharedValue, withTiming, Easing } from 'react-native-reanimated';

export function useDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const progress = useSharedValue(0);

  const open = useCallback(() => {
    setIsOpen(true);
    progress.value = withTiming(1, { duration: 280, easing: Easing.out(Easing.cubic) });
  }, [progress]);

  const close = useCallback(() => {
    progress.value = withTiming(0, { duration: 220, easing: Easing.in(Easing.cubic) });
    setTimeout(() => setIsOpen(false), 220);
  }, [progress]);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  return { isOpen, progress, open, close, toggle };
}
