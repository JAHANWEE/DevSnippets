// ============================================================
// DevSnippets - Stat Row (Compact inline stats)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks';
import { fontSize, spacing } from '@/constants/theme';

interface StatCardProps {
  icon: string;
  label: string;
  value: number | string;
  index?: number;
}

export function StatCard({ icon, label, value }: StatCardProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.stat}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.textSecondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  icon: {
    fontSize: 16,
    marginBottom: 2,
  },
  value: {
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  label: {
    fontSize: fontSize.xs,
    marginTop: 1,
  },
});
