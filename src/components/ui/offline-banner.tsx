// ============================================================
// DevSnippets - Offline Banner
// ============================================================

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNetwork } from '@/hooks/use-network';
import { Zap } from 'lucide-react-native';

export function OfflineBanner() {
  const { isConnected } = useNetwork();
  const insets = useSafeAreaInsets();

  if (isConnected) return null;

  return (
    <View style={[styles.banner, { top: insets.top }]}>
      <Zap size={12} color="#FFFFFF" strokeWidth={2} />
      <Text style={styles.text}>Offline — snippets still work locally</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: '#ECB22E',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    gap: 6,
  },
  text: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },
});
