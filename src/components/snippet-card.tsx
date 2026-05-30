// ============================================================
// DevSnippets - Snippet Card (Slack channel row style)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { Snippet } from '@/types';
import { Badge } from './ui/badge';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';
import { formatRelativeTime } from '@/utils';

interface SnippetCardProps {
  snippet: Snippet;
  onPress: () => void;
  onFavorite?: () => void;
  index?: number;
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

export function SnippetCard({ snippet, onPress, onFavorite, index = 0 }: SnippetCardProps) {
  const { theme } = useTheme();
  const haptics = useHaptics();

  const handleFavorite = () => {
    haptics.light();
    onFavorite?.();
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: pressed ? palette.hover : 'transparent',
          borderBottomColor: theme.border,
        },
      ]}
    >
      {/* Language Icon */}
      <View style={styles.iconCol}>
        <Text style={styles.langIcon}>{LANGUAGE_ICONS[snippet.language] || '📄'}</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          {snippet.pinned && <Text style={styles.pin}>📌</Text>}
          <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
            {snippet.title}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Text style={[styles.language, { color: theme.textSecondary }]}>{snippet.language}</Text>
          {snippet.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} label={tag} size="sm" />
          ))}
          {snippet.tags.length > 2 && (
            <Text style={[styles.moreTag, { color: theme.textSecondary }]}>
              +{snippet.tags.length - 2}
            </Text>
          )}
        </View>
      </View>

      {/* Right side */}
      <View style={styles.rightCol}>
        <Text style={[styles.time, { color: theme.textSecondary }]}>
          {formatRelativeTime(snippet.updatedAt)}
        </Text>
        {snippet.favorite && <Text style={styles.star}>★</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
  },
  iconCol: {
    width: 32,
    alignItems: 'center',
  },
  langIcon: {
    fontSize: 18,
  },
  content: {
    flex: 1,
    marginLeft: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pin: {
    fontSize: 10,
  },
  title: {
    fontSize: fontSize.body,
    fontWeight: '500',
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  language: {
    fontSize: fontSize.xs,
  },
  moreTag: {
    fontSize: 10,
  },
  rightCol: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  time: {
    fontSize: fontSize.xs,
  },
  star: {
    fontSize: 12,
    color: '#ECB22E',
    marginTop: 2,
  },
});
