// ============================================================
// DevSnippets - File Viewer Screen
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useAppStore } from '@/store';
import { readFile, formatFileSize } from '@/services/file-system';
import { copyToClipboard } from '@/services/export';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronLeftIcon, CopyIcon, ShareIcon } from '@/components/icons';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function FileViewerScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { showToast } = useAppStore();
  const { path, name } = useLocalSearchParams<{ path: string; name: string }>();

  const [content, setContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFile();
  }, [path]);

  const loadFile = async () => {
    if (!path) return;
    setLoading(true);
    setError(null);
    try {
      const text = await readFile(path);
      setContent(text);
    } catch (e) {
      setError('Unable to read this file. It may be binary or corrupted.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!content) return;
    await copyToClipboard(content);
    haptics.light();
    showToast('Copied');
  };

  const getLanguageFromName = (fileName: string): string => {
    const ext = fileName?.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
        return 'JavaScript';
      case 'ts':
      case 'tsx':
        return 'TypeScript';
      case 'py':
        return 'Python';
      case 'go':
        return 'Go';
      case 'rs':
        return 'Rust';
      case 'json':
        return 'JavaScript';
      default:
        return 'Other';
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
          <ChevronLeftIcon size={16} color={theme.textSecondary} />
          <Text style={[styles.backText, { color: theme.textSecondary }]}>Back</Text>
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
          {name || 'File'}
        </Text>
        <Button title="Copy" onPress={handleCopy} variant="secondary" size="sm" disabled={!content} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {loading && (
          <View style={styles.loadingBlock}>
            <Skeleton height={14} width="90%" style={{ marginBottom: 6 }} />
            <Skeleton height={14} width="75%" style={{ marginBottom: 6 }} />
            <Skeleton height={14} width="85%" style={{ marginBottom: 6 }} />
            <Skeleton height={14} width="60%" style={{ marginBottom: 6 }} />
            <Skeleton height={14} width="80%" />
          </View>
        )}

        {error && (
          <View style={[styles.errorBox, { borderColor: theme.error }]}>
            <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
            <Button title="Retry" onPress={loadFile} size="sm" style={{ marginTop: 8 }} />
          </View>
        )}

        {content !== null && !loading && (
          <CodeBlock
            code={content}
            language={getLanguageFromName(name || '')}
            showLineNumbers
          />
        )}
      </ScrollView>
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
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  content: {
    padding: 14,
    paddingBottom: 60,
  },
  loadingBlock: {
    paddingVertical: 20,
  },
  errorBox: {
    borderLeftWidth: 3,
    paddingLeft: 10,
    paddingVertical: 8,
  },
  errorText: {
    fontSize: fontSize.caption,
    lineHeight: 18,
  },
});
