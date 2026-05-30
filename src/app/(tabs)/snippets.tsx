// ============================================================
// DevSnippets - Snippets List (Dense list view)
// ============================================================

import React, { useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { useSnippetsStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { SearchBar } from '@/components/ui/search-bar';
import { FAB } from '@/components/ui/fab';
import { SnippetCard } from '@/components/snippet-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { LanguageFilter } from '@/components/language-picker';
import { SnippetCardSkeleton } from '@/components/ui/skeleton';
import { fontSize, spacing, borderRadius } from '@/constants/theme';

export default function SnippetsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const {
    snippets,
    loading,
    searchQuery,
    selectedLanguage,
    loadSnippets,
    searchSnippets,
    filterByLanguage,
    setSearchQuery,
    toggleFavorite,
  } = useSnippetsStore();

  useFocusEffect(
    useCallback(() => {
      if (!searchQuery && !selectedLanguage) {
        loadSnippets();
      }
    }, [])
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      searchSnippets(query);
    } else {
      loadSnippets();
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenContainer
        refreshing={loading}
        onRefresh={() => {
          setSearchQuery('');
          filterByLanguage(null);
          loadSnippets();
        }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Snippets</Text>
          <Text style={[styles.count, { color: theme.textSecondary }]}>
            {snippets.length}
          </Text>
        </View>

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Filter by title, code, or tags..."
          onClear={() => {
            setSearchQuery('');
            loadSnippets();
          }}
        />

        {/* Language Filter */}
        <LanguageFilter selected={selectedLanguage} onSelect={filterByLanguage} />

        {/* List */}
        <View style={[styles.listContainer, { borderColor: theme.border }]}>
          {loading ? (
            <>
              <SnippetCardSkeleton />
              <SnippetCardSkeleton />
              <SnippetCardSkeleton />
              <SnippetCardSkeleton />
            </>
          ) : snippets.length === 0 ? (
            <EmptyState
              title={searchQuery ? 'No results' : 'No snippets'}
              description={
                searchQuery
                  ? `Nothing matches "${searchQuery}"`
                  : 'Create your first snippet to get started.'
              }
              action={
                !searchQuery ? (
                  <Button title="Create snippet" onPress={() => router.push('/create')} />
                ) : undefined
              }
            />
          ) : (
            snippets.map((snippet, index) => (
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

      <FAB onPress={() => router.push('/create')} />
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
    marginTop: spacing.md,
  },
});
