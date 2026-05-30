// ============================================================
// DevSnippets - Search Bar (Raycast-style command palette feel)
// ============================================================

import React from 'react';
import { View, TextInput, StyleSheet, Pressable, Text } from 'react-native';
import { useTheme } from '@/hooks';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
}: SearchBarProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background, borderColor: theme.border }]}>
      <Text style={[styles.searchIcon, { color: theme.textSecondary }]}>⌘</Text>
      <TextInput
        style={[styles.input, { color: theme.text }]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.textSecondary}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <Pressable onPress={onClear} hitSlop={8}>
          <Text style={[styles.clearText, { color: theme.textSecondary }]}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    height: 38,
    marginBottom: spacing.lg,
  },
  searchIcon: {
    fontSize: 13,
    marginRight: spacing.sm,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    fontSize: fontSize.body,
    paddingVertical: 0,
  },
  clearText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
