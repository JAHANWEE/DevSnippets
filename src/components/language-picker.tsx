// ============================================================
// DevSnippets - Language Picker (Compact chip selector)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { LANGUAGES } from '@/types';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

interface LanguagePickerProps {
  selected: string;
  onSelect: (language: string) => void;
}

const LANGUAGE_ICONS: Record<string, string> = {
  JavaScript: '🟨',
  TypeScript: '🔷',
  React: '⚛️',
  'React Native': '📱',
  Python: '🐍',
  Java: '☕',
  'C++': '⚙️',
  Go: '🐹',
  Rust: '🦀',
  Swift: '🍎',
  Kotlin: '🟣',
  HTML: '🌐',
  CSS: '🎨',
  SQL: '🗃️',
  Shell: '💻',
  Other: '📄',
};

export function LanguagePicker({ selected, onSelect }: LanguagePickerProps) {
  const { theme } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {LANGUAGES.map((lang) => (
        <Pressable
          key={lang}
          onPress={() => onSelect(lang)}
          style={[
            styles.chip,
            {
              backgroundColor: selected === lang ? palette.primary + '20' : 'transparent',
              borderColor: selected === lang ? palette.primary : theme.border,
            },
          ]}
        >
          <Text style={styles.icon}>{LANGUAGE_ICONS[lang] || '📄'}</Text>
          <Text
            style={[
              styles.label,
              { color: selected === lang ? '#FFFFFF' : theme.textSecondary },
            ]}
          >
            {lang}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function LanguageFilter({
  selected,
  onSelect,
}: {
  selected: string | null;
  onSelect: (lang: string | null) => void;
}) {
  const { theme } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <Pressable
        onPress={() => onSelect(null)}
        style={[
          styles.chip,
          {
            backgroundColor: !selected ? palette.primary + '20' : 'transparent',
            borderColor: !selected ? palette.primary : theme.border,
          },
        ]}
      >
        <Text style={[styles.label, { color: !selected ? '#FFFFFF' : theme.textSecondary }]}>
          All
        </Text>
      </Pressable>
      {LANGUAGES.map((lang) => (
        <Pressable
          key={lang}
          onPress={() => onSelect(lang)}
          style={[
            styles.chip,
            {
              backgroundColor: selected === lang ? palette.primary + '20' : 'transparent',
              borderColor: selected === lang ? palette.primary : theme.border,
            },
          ]}
        >
          <Text style={styles.icon}>{LANGUAGE_ICONS[lang] || '📄'}</Text>
          <Text
            style={[
              styles.label,
              { color: selected === lang ? '#FFFFFF' : theme.textSecondary },
            ]}
          >
            {lang}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
    gap: 6,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: 4,
  },
  icon: {
    fontSize: 12,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
});
