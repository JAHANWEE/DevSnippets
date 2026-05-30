// ============================================================
// DevSnippets - Favorites/Starred Screen
// ============================================================

import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { useSnippetsStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { SearchBar } from '@/components/ui/search-bar';
import { SnippetCard } from '@/components/snippet-card';
import { EmptyState } from '@/components/ui/empty-state';
import { fontSize, spacing, borderRadius } from '@/constants/theme';

export default function FavoritesScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { favorites, loadFavorites, toggleFavorite } = useSnippetsStore();
  const [search, setSearch] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const filteredFavorites = search.trim()
    ? favorites.filter(
        (s) =>
          s.title.toLowerCase().includes(search.toLowerCase()) ||
          s.code.toLowerCase().includes(search.toLowerCase()) ||
          s.language.toLowerCase().includes(search.toLowerCase())
      )
    : favorites;

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenContainer refreshing={false} onRefresh={loadFavorites}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Starred</Text>
          <Text style={[styles.count, { color: theme.textSecondary }]}>
            {favorites.length}
          </Text>
        </View>

        {/* Search */}
        <SearchBar
          value={search}
          onChangeText={setSearch}
          placeholder="Filter starred..."
          onClear={() => setSearch('')}
        />

        {/* List */}
        <View style={[styles.listContainer, { borderColor: theme.border }]}>
          {filteredFavorites.length === 0 ? (
            <EmptyState
              title={search ? 'No results' : 'No starred snippets'}
              description={
                search
                  ? `Nothing matches "${search}"`
                  : 'Star snippets to quickly access them here.'
              }
            />
          ) : (
            filteredFavorites.map((snippet, index) => (
              <SnippetCard
                key={snippet.id}
                snippet={snippet}
                index={index}
                onPress={() => router.push(`/snippet/${snippet.id}`)}
                onFavorite={() => toggleFavorite(snippet.id)}
              />
            ))
          )}
        </View>
      </ScreenContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.screenTitle,
    fontWeight: '700',
  },
  count: {
    fontSize: fontSize.caption,
  },
  listContainer: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
});
