// ============================================================
// DevSnippets - Language Statistics Screen
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useTheme } from '@/hooks';
import { getLanguageDistribution } from '@/database/snippets';
import { useSnippetsStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { ChevronLeftIcon } from '@/components/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/ui/empty-state';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

interface LangStat {
  language: string;
  count: number;
}

export default function StatsScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { statistics } = useSnippetsStore();

  const [distribution, setDistribution] = useState<LangStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await getLanguageDistribution();
      setDistribution(data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const maxCount = Math.max(...distribution.map((d) => d.count), 1);

  const getBarColor = (index: number) => {
    const colors = [palette.accent, palette.green, palette.yellow, palette.red, palette.primary, palette.blue];
    return colors[index % colors.length];
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
          <ChevronLeftIcon size={16} color={theme.textSecondary} />
          <Text style={[styles.backText, { color: theme.textSecondary }]}>Back</Text>
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Statistics</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScreenContainer>
        {/* Summary */}
        <View style={[styles.summaryRow, { borderColor: theme.border }]}>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: theme.text }]}>{statistics.totalSnippets}</Text>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Total</Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: theme.border }]} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: theme.text }]}>{statistics.totalFavorites}</Text>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Starred</Text>
          </View>
          <View style={[styles.summaryDivider, { backgroundColor: theme.border }]} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: theme.text }]}>{statistics.totalLanguages}</Text>
            <Text style={[styles.summaryLabel, { color: theme.textSecondary }]}>Languages</Text>
          </View>
        </View>

        {/* Distribution */}
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>LANGUAGE DISTRIBUTION</Text>

        {loading ? (
          <View style={styles.loadingBlock}>
            <Skeleton height={28} width="100%" style={{ marginBottom: 8 }} />
            <Skeleton height={28} width="80%" style={{ marginBottom: 8 }} />
            <Skeleton height={28} width="60%" style={{ marginBottom: 8 }} />
            <Skeleton height={28} width="40%" />
          </View>
        ) : distribution.length === 0 ? (
          <EmptyState
            title="No data"
            description="Create snippets to see language distribution."
          />
        ) : (
          <View style={[styles.chartContainer, { borderColor: theme.border }]}>
            {distribution.map((item, index) => (
              <Animated.View
                key={item.language}
                entering={FadeIn.delay(index * 60).duration(300)}
                style={[styles.barRow, { borderBottomColor: theme.border }]}
              >
                <Text style={[styles.barLabel, { color: theme.text }]}>{item.language}</Text>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      {
                        width: `${(item.count / maxCount) * 100}%`,
                        backgroundColor: getBarColor(index),
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barCount, { color: theme.textSecondary }]}>{item.count}</Text>
              </Animated.View>
            ))}
          </View>
        )}
      </ScreenContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  backText: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: fontSize.body,
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xxl,
    marginTop: spacing.lg,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
  },
  summaryValue: {
    fontSize: fontSize.xl,
    fontWeight: '700',
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  summaryDivider: {
    width: 1,
    marginVertical: 10,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  loadingBlock: {
    paddingVertical: 8,
  },
  chartContainer: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
  },
  barLabel: {
    fontSize: fontSize.caption,
    fontWeight: '500',
    width: 90,
  },
  barContainer: {
    flex: 1,
    height: 8,
    backgroundColor: '#3F4044',
    borderRadius: 4,
    marginHorizontal: 10,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  barCount: {
    fontSize: fontSize.xs,
    width: 24,
    textAlign: 'right',
  },
});
