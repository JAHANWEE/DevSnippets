// ============================================================
// DevSnippets - Language Picker (Compact chip selector)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { LANGUAGES } from '@/types';
import { JSIcon, TSIcon, ReactIcon, PythonIcon, JavaIcon, CppIcon, GoIcon, RustIcon, SwiftIcon, KotlinIcon, HtmlIcon, CssIcon, SqlIcon, ShellIcon, GenericLangIcon } from '@/components/icons';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

interface LanguagePickerProps {
  selected: string;
  onSelect: (language: string) => void;
}

function LangIcon({ lang }: { lang: string }) {
  switch (lang) {
    case 'JavaScript':
      return <JSIcon size={14} />;
    case 'TypeScript':
      return <TSIcon size={14} />;
    case 'React':
    case 'React Native':
      return <ReactIcon size={14} />;
    case 'Python':
      return <PythonIcon size={14} />;
    case 'Java':
      return <JavaIcon size={14} />;
    case 'C++':
      return <CppIcon size={14} />;
    case 'Go':
      return <GoIcon size={14} />;
    case 'Rust':
      return <RustIcon size={14} />;
    case 'Swift':
      return <SwiftIcon size={14} />;
    case 'Kotlin':
      return <KotlinIcon size={14} />;
    case 'HTML':
      return <HtmlIcon size={14} />;
    case 'CSS':
      return <CssIcon size={14} />;
    case 'SQL':
      return <SqlIcon size={14} />;
    case 'Shell':
      return <ShellIcon size={14} />;
    default:
      return <GenericLangIcon size={14} />;
  }
}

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
          <LangIcon lang={lang} />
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
          <LangIcon lang={lang} />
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
    gap: 5,
  },
  label: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
});
