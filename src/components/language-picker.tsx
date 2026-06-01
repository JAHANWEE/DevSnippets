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
      return <JSIcon size={12} />;
    case 'TypeScript':
      return <TSIcon size={12} />;
    case 'React':
    case 'React Native':
      return <ReactIcon size={12} />;
    case 'Python':
      return <PythonIcon size={12} />;
    case 'Java':
      return <JavaIcon size={12} />;
    case 'C++':
      return <CppIcon size={12} />;
    case 'Go':
      return <GoIcon size={12} />;
    case 'Rust':
      return <RustIcon size={12} />;
    case 'Swift':
      return <SwiftIcon size={12} />;
    case 'Kotlin':
      return <KotlinIcon size={12} />;
    case 'HTML':
      return <HtmlIcon size={12} />;
    case 'CSS':
      return <CssIcon size={12} />;
    case 'SQL':
      return <SqlIcon size={12} />;
    case 'Shell':
      return <ShellIcon size={12} />;
    default:
      return <GenericLangIcon size={12} />;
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
    paddingVertical: 6,
    gap: 6,
    paddingRight: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 0.5,
    gap: 5,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
  },
});
