// ============================================================
// DevSnippets - AI Explanation (ChatGPT desktop style)
// ============================================================

import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useAppStore } from '@/store';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronLeftIcon, BoltIcon } from '@/components/icons';
import { copyToClipboard } from '@/services/export';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function AIExplainScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { code, language, title } = useLocalSearchParams<{
    code: string;
    language: string;
    title: string;
  }>();

  const { aiLoading, aiError, aiResult, explainCode, clearAIResult, showToast } = useAppStore();

  useEffect(() => {
    if (code && language) {
      explainCode(code, language);
    }
    return () => clearAIResult();
  }, []);

  const handleRetry = () => {
    if (code && language) {
      explainCode(code, language);
    }
  };

  const handleCopyResult = async () => {
    if (!aiResult) return;
    const text = [
      `## Explanation\n${aiResult.explanation}`,
      `\n## Summary\n${aiResult.beginnerSummary}`,
      aiResult.improvements.length ? `\n## Improvements\n${aiResult.improvements.map(i => `- ${i}`).join('\n')}` : '',
      aiResult.potentialBugs.length ? `\n## Bugs\n${aiResult.potentialBugs.map(b => `- ${b}`).join('\n')}` : '',
      aiResult.bestPractices.length ? `\n## Best Practices\n${aiResult.bestPractices.map(p => `- ${p}`).join('\n')}` : '',
    ].filter(Boolean).join('\n');
    await copyToClipboard(text);
    haptics.light();
    showToast('Copied');
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
          <ChevronLeftIcon size={16} color={theme.textSecondary} />
          <Text style={[styles.backText, { color: theme.textSecondary }]}>Close</Text>
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>AI Assistant</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User message bubble */}
        <View style={styles.messageRow}>
          <View style={[styles.avatar, { backgroundColor: palette.primary }]}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <View style={styles.messageContent}>
            <Text style={[styles.messageSender, { color: theme.text }]}>You</Text>
            <Text style={[styles.messageText, { color: theme.textSecondary }]}>
              Explain this {language} code:
            </Text>
            <View style={styles.codeAttachment}>
              <CodeBlock code={code || ''} language={language} maxLines={5} showLineNumbers={false} />
            </View>
          </View>
        </View>

        {/* AI response */}
        <View style={styles.messageRow}>
          <View style={[styles.avatar, { backgroundColor: palette.accent }]}>
            <BoltIcon size={14} color="#FFFFFF" />
          </View>
          <View style={styles.messageContent}>
            <Text style={[styles.messageSender, { color: theme.text }]}>DevSnippets AI</Text>

            {/* Loading */}
            {aiLoading && (
              <View style={styles.loadingBlock}>
                <View style={styles.typingDots}>
                  <View style={[styles.dot, { backgroundColor: theme.textSecondary }]} />
                  <View style={[styles.dot, { backgroundColor: theme.textSecondary, opacity: 0.6 }]} />
                  <View style={[styles.dot, { backgroundColor: theme.textSecondary, opacity: 0.3 }]} />
                </View>
                <Skeleton height={12} width="85%" style={{ marginTop: 12 }} />
                <Skeleton height={12} width="70%" style={{ marginTop: 6 }} />
                <Skeleton height={12} width="90%" style={{ marginTop: 6 }} />
              </View>
            )}

            {/* Error */}
            {aiError && (
              <View style={[styles.errorBlock, { borderColor: theme.error }]}>
                <Text style={[styles.errorText, { color: theme.error }]}>{aiError}</Text>
                <Button title="Retry" onPress={handleRetry} size="sm" style={{ marginTop: 8 }} />
              </View>
            )}

            {/* Result */}
            {aiResult && (
              <View style={styles.resultBlock}>
                {/* Explanation */}
                <Text style={[styles.resultHeading, { color: theme.text }]}>Explanation</Text>
                <Text style={[styles.resultBody, { color: theme.textSecondary }]}>
                  {aiResult.explanation}
                </Text>

                {/* Summary */}
                <Text style={[styles.resultHeading, { color: theme.text }]}>Beginner Summary</Text>
                <Text style={[styles.resultBody, { color: theme.textSecondary }]}>
                  {aiResult.beginnerSummary}
                </Text>

                {/* Improvements */}
                {aiResult.improvements.length > 0 && (
                  <>
                    <Text style={[styles.resultHeading, { color: theme.text }]}>Improvements</Text>
                    {aiResult.improvements.map((item, i) => (
                      <View key={i} style={styles.listItem}>
                        <Text style={[styles.listBullet, { color: palette.green }]}>•</Text>
                        <Text style={[styles.listText, { color: theme.textSecondary }]}>{item}</Text>
                      </View>
                    ))}
                  </>
                )}

                {/* Bugs */}
                {aiResult.potentialBugs.length > 0 && (
                  <>
                    <Text style={[styles.resultHeading, { color: theme.text }]}>Potential Bugs</Text>
                    {aiResult.potentialBugs.map((item, i) => (
                      <View key={i} style={styles.listItem}>
                        <Text style={[styles.listBullet, { color: palette.red }]}>•</Text>
                        <Text style={[styles.listText, { color: theme.textSecondary }]}>{item}</Text>
                      </View>
                    ))}
                  </>
                )}

                {/* Best Practices */}
                {aiResult.bestPractices.length > 0 && (
                  <>
                    <Text style={[styles.resultHeading, { color: theme.text }]}>Best Practices</Text>
                    {aiResult.bestPractices.map((item, i) => (
                      <View key={i} style={styles.listItem}>
                        <Text style={[styles.listBullet, { color: palette.accent }]}>•</Text>
                        <Text style={[styles.listText, { color: theme.textSecondary }]}>{item}</Text>
                      </View>
                    ))}
                  </>
                )}

                {/* Actions */}
                <View style={styles.resultActions}>
                  <Button title="Copy" onPress={handleCopyResult} variant="secondary" size="sm" />
                  <Button title="Regenerate" onPress={handleRetry} variant="ghost" size="sm" />
                </View>
              </View>
            )}
          </View>
        </View>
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
  backText: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerTitle: {
    fontSize: fontSize.body,
    fontWeight: '600',
  },
  content: {
    padding: 14,
    paddingBottom: 60,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  messageContent: {
    flex: 1,
  },
  messageSender: {
    fontSize: fontSize.caption,
    fontWeight: '600',
    marginBottom: 4,
  },
  messageText: {
    fontSize: fontSize.body,
    lineHeight: 22,
    marginBottom: 8,
  },
  codeAttachment: {
    marginTop: 4,
  },
  loadingBlock: {
    paddingVertical: 8,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  errorBlock: {
    borderLeftWidth: 3,
    paddingLeft: 10,
    paddingVertical: 6,
  },
  errorText: {
    fontSize: fontSize.caption,
    lineHeight: 18,
  },
  resultBlock: {
    paddingTop: 4,
  },
  resultHeading: {
    fontSize: fontSize.body,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 6,
  },
  resultBody: {
    fontSize: fontSize.body,
    lineHeight: 22,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 4,
    paddingRight: 8,
  },
  listBullet: {
    fontSize: fontSize.body,
    marginRight: 8,
    lineHeight: 22,
  },
  listText: {
    flex: 1,
    fontSize: fontSize.body,
    lineHeight: 22,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 20,
  },
});
