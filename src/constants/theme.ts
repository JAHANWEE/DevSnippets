// ============================================================
// DevSnippets - Theme System (Slack/Linear/Raycast Inspired)
// ============================================================

import { Theme, ThemeMode } from '@/types';

export const darkTheme: Theme = {
  primary: '#611F69',
  background: '#1A1D21',
  surface: '#222529',
  card: '#222529',
  text: '#FFFFFF',
  textSecondary: '#ABABAD',
  border: '#3F4044',
  success: '#2EB67D',
  error: '#E01E5A',
  warning: '#ECB22E',
};

export const lightTheme: Theme = {
  primary: '#611F69',
  background: '#FFFFFF',
  surface: '#F7F7F8',
  card: '#F7F7F8',
  text: '#1D1C1D',
  textSecondary: '#616061',
  border: '#E0E0E0',
  success: '#2EB67D',
  error: '#E01E5A',
  warning: '#ECB22E',
};

export const palette = {
  sidebar: '#19171D',
  accent: '#36C5F0',
  primary: '#611F69',
  green: '#2EB67D',
  yellow: '#ECB22E',
  red: '#E01E5A',
  blue: '#1264A3',
  hover: '#2A2D31',
  pressed: '#35383D',
  activeItem: '#1164A3',
};

export const getTheme = (mode: ThemeMode): Theme => {
  return mode === 'dark' ? darkTheme : lightTheme;
};

export const spacing = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 24,
  xxxl: 32,
} as const;

export const borderRadius = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
} as const;

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 18,
  xl: 24,
  xxl: 32,
  caption: 13,
  body: 15,
  sectionTitle: 18,
  screenTitle: 24,
  largeTitle: 32,
} as const;

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};
