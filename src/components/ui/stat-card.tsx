// ============================================================
// DevSnippets - Stat Row (Compact inline stats)
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks';
import { CodeIcon, StarIcon, FolderIcon } from '@/components/icons';
import { fontSize, spacing } from '@/constants/theme';
import Svg, { Circle } from 'react-native-svg';

interface StatCardProps {
  icon: 'snippets' | 'starred' | 'languages' | 'files';
  label: string;
  value: number | string;
  index?: number;
}

function StatIcon({ type, color }: { type: string; color: string }) {
  switch (type) {
    case 'snippets':
      return <CodeIcon size={14} color={color} />;
    case 'starred':
      return <StarIcon size={14} color={color} />;
    case 'files':
      return <FolderIcon size={14} color={color} />;
    case 'languages':
      return (
        <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Circle cx={12} cy={12} r={10} />
          <Circle cx={12} cy={12} r={4} />
        </Svg>
      );
    default:
      return <CodeIcon size={14} color={color} />;
  }
}

export function StatCard({ icon, label, value }: StatCardProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.stat}>
      <StatIcon type={icon} color={theme.textSecondary} />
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
    gap: 2,
  },
  value: {
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  label: {
    fontSize: fontSize.xs,
  },
});
