// ============================================================
// DevSnippets - Home Screen (Workspace dashboard)
// ============================================================

import React, { useCallback } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme, useDrawer } from '@/hooks';
import { useSnippetsStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { SearchBar } from '@/components/ui/search-bar';
import { StatCard } from '@/components/ui/stat-card';
import { FAB } from '@/components/ui/fab';
import { SnippetCard } from '@/components/snippet-card';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { DrawerMenu } from '@/components/drawer-menu';
import { PlusIcon } from '@/components/icons';
import { fontSize, spacing, palette, borderRadius } from '@/constants/theme';

export default function HomeScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const drawer = useDrawer();
  const {
    recentSnippets,
    statistics,
    searchQuery,
    loadRecent,
    loadStatistics,
    searchSnippets,
    setSearchQuery,
    toggleFavorite,
  } = useSnippetsStore();

  useFocusEffect(
    useCallback(() => {
      loadRecent();
      loadStatistics();
    }, [])
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      searchSnippets(query);
      router.push('/(tabs)/snippets');
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      {/* Drawer */}
      <DrawerMenu isOpen={drawer.isOpen} onClose={drawer.close} progress={drawer.progress} />

      <ScreenContainer
        refreshing={false}
        onRefresh={() => {
          loadRecent();
          loadStatistics();
        }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable onPress={drawer.open} style={styles.avatarBtn}>
              <View style={styles.miniAvatar}>
                <Text style={styles.miniAvatarText}>D</Text>
              </View>
            </Pressable>
            <Text style={[styles.title, { color: theme.text }]}>DevSnippets</Text>
          </View>
          <Pressable
            onPress={() => router.push('/create')}
            style={[styles.newBtn, { borderColor: theme.border }]}
          >
            <PlusIcon size={14} color={theme.textSecondary} />
            <Text style={[styles.newBtnText, { color: theme.textSecondary }]}>New</Text>
          </Pressable>
        </View>

        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={handleSearch}
          placeholder="Search snippets..."
          onClear={() => setSearchQuery('')}
        />

        {/* Stats Row */}
        <Pressable onPress={() => router.push('/stats')}>
          <View style={[styles.statsRow, { borderColor: theme.border }]}>
            <StatCard icon="snippets" label="Snippets" value={statistics.totalSnippets} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <StatCard icon="starred" label="Starred" value={statistics.totalFavorites} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <StatCard icon="languages" label="Languages" value={statistics.totalLanguages} />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <StatCard icon="files" label="Files" value={statistics.totalFiles} />
          </View>
        </Pressable>

        {/* Section: Recent */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>RECENT</Text>
            <Pressable onPress={() => router.push('/(tabs)/snippets')}>
              <Text style={[styles.seeAll, { color: palette.accent }]}>See all</Text>
            </Pressable>
          </View>

          {recentSnippets.length === 0 ? (
            <EmptyState
              title="No snippets yet"
              description="Create your first code snippet to get started."
              action={<Button title="Create snippet" onPress={() => router.push('/create')} />}
            />
          ) : (
            <View style={[styles.listContainer, { borderColor: theme.border }]}>
              {recentSnippets.map((snippet, index) => (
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
    alignItems: 'center',
    paddingTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarBtn: {
    padding: 2,
  },
  miniAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#2EB67D',
  },
  miniAvatarText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    fontSize: fontSize.screenTitle,
    fontWeight: '700',
  },
  newBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  newBtnText: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xxl,
    paddingVertical: 4,
  },
  divider: {
    width: 1,
    height: 28,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  seeAll: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  listContainer: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
});
