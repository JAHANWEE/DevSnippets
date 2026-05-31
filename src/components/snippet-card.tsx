// ============================================================
// DevSnippets - Snippet Card (Slack channel row style)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { Snippet } from '@/types';
import { Badge } from './ui/badge';
import { StarIcon, PinIcon, JSIcon, TSIcon, PythonIcon, GoIcon, RustIcon, GenericLangIcon } from './icons';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';
import { formatRelativeTime } from '@/utils';

interface SnippetCardProps {
  snippet: Snippet;
  onPress: () => void;
  onFavorite?: () => void;
  index?: number;
}

function LanguageIcon({ language, size = 16 }: { language: string; size?: number }) {
  switch (language) {
    case 'JavaScript':
    case 'React':
    case 'React Native':
      return <JSIcon size={size} />;
    case 'TypeScript':
      return <TSIcon size={size} />;
    case 'Python':
      return <PythonIcon size={size} />;
    case 'Go':
      return <GoIcon size={size} />;
    case 'Rust':
      return <RustIcon size={size} />;
    default:
      return <GenericLangIcon size={size} />;
  }
}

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
        <LanguageIcon language={snippet.language} size={18} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          {snippet.pinned && (
            <View style={styles.pinWrapper}>
              <PinIcon size={11} color={palette.yellow} />
            </View>
          )}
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
        {snippet.favorite && <StarIcon size={12} color={palette.yellow} filled />}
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
    borderBottomWidth: 0.5,
  },
  iconCol: {
    width: 28,
    alignItems: 'center',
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
  pinWrapper: {
    marginRight: 2,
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
    gap: 3,
  },
  time: {
    fontSize: fontSize.xs,
  },
});
