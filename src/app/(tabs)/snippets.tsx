// ============================================================
// DevSnippets - Snippets Screen
// ============================================================

import React, { useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';
import { useSnippetsStore } from '@/store';
import { SearchBar } from '@/components/ui/search-bar';
import { FAB } from '@/components/ui/fab';
import { SnippetCard } from '@/components/snippet-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { LanguageFilter } from '@/components/language-picker';
import { SnippetCardSkeleton } from '@/components/ui/skeleton';
import { fontSize, borderRadius } from '@/constants/theme';

export default function SnippetsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Fixed header area */}
      <View style={styles.headerArea}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.text }]}>Snippets</Text>
          <Text style={[styles.count, { color: theme.textSecondary }]}>
            {snippets.length} items
          </Text>
        </View>

        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search snippets..."
          onClear={() => {
            setSearchQuery('');
            loadSnippets();
          }}
        />

        <LanguageFilter selected={selectedLanguage} onSelect={filterByLanguage} />
      </View>

      {/* Scrollable snippet list */}
      <ScrollView
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={() => {
              setSearchQuery('');
              filterByLanguage(null);
              loadSnippets();
            }}
            tintColor={theme.textSecondary}
          />
        }
      >
        {loading ? (
          <>
            <SnippetCardSkeleton />
            <SnippetCardSkeleton />
            <SnippetCardSkeleton />
            <SnippetCardSkeleton />
            <SnippetCardSkeleton />
          </>
        ) : snippets.length === 0 ? (
          <EmptyState
            title={searchQuery ? 'No results' : 'No snippets yet'}
            description={
              searchQuery
                ? `Nothing matches "${searchQuery}"`
                : 'Tap + to create your first code snippet.'
            }
            action={
              !searchQuery ? (
                <Button title="Create snippet" onPress={() => router.push('/create')} />
              ) : undefined
            }
          />
        ) : (
          <View style={[styles.listBorder, { borderColor: theme.border }]}>
            {snippets.map((snippet, index) => (
              <SnippetCard
                key={snippet.id}
                snippet={snippet}
                index={index}
                onPress={() => router.push(`/snippet/${snippet.id}`)}
                onFavorite={() => toggleFavorite(snippet.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <FAB onPress={() => router.push('/create')} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  headerArea: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  title: {
    fontSize: fontSize.screenTitle,
    fontWeight: '700',
  },
  count: {
    fontSize: fontSize.caption,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  listBorder: {
    borderWidth: 0.5,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginTop: 8,
  },
});
