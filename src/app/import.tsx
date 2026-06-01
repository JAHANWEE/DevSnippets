// ============================================================
// DevSnippets - Import Snippets Screen
// ============================================================

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import { File } from 'expo-file-system';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useSnippetsStore, useAppStore } from '@/store';
import { importSnippetsFromJSON } from '@/services/export';
import { Button } from '@/components/ui/button';
import { ChevronLeftIcon } from '@/components/icons';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function ImportScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { createSnippet } = useSnippetsStore();
  const { showToast } = useAppStore();

  const [jsonInput, setJsonInput] = useState('');
  const [importing, setImporting] = useState(false);
  const [preview, setPreview] = useState<{ title: string; language: string }[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePickFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/json',
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets[0]) return;
      const file = new File(result.assets[0].uri);
      const content = await file.text();
      setJsonInput(content);
      setError(null);
      setPreview(null);
      // Auto-preview
      try {
        const parsed = JSON.parse(content);
        if (parsed.snippets && Array.isArray(parsed.snippets)) {
          setPreview(
            parsed.snippets.map((s: any) => ({
              title: s.title || 'Untitled',
              language: s.language || 'Unknown',
            }))
          );
        }
      } catch {}
    } catch {
      setError('Failed to read file');
    }
  };

  const handlePreview = () => {
    setError(null);
    setPreview(null);
    try {
      const parsed = JSON.parse(jsonInput);
      if (parsed.snippets && Array.isArray(parsed.snippets)) {
        setPreview(
          parsed.snippets.map((s: any) => ({
            title: s.title || 'Untitled',
            language: s.language || 'Unknown',
          }))
        );
      } else {
        setError('Invalid format. Expected { "snippets": [...] }');
      }
    } catch {
      setError('Invalid JSON. Check your input.');
    }
  };

  const handleImport = async () => {
    setImporting(true);
    try {
      const snippets = await importSnippetsFromJSON(jsonInput);
      for (const snippet of snippets) {
        await createSnippet(snippet);
      }
      haptics.success();
      showToast(`Imported ${snippets.length} snippets`);
      router.back();
    } catch (e) {
      setError((e as Error).message);
      haptics.error();
    } finally {
      setImporting(false);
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Import</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          Import from a JSON backup file or paste content below:
        </Text>

        <Button
          title="Pick JSON file from device"
          onPress={handlePickFile}
          variant="secondary"
          fullWidth
          style={{ marginBottom: 12 }}
        />

        <View style={[styles.inputContainer, { borderColor: theme.border, backgroundColor: theme.background }]}>
          <TextInput
            style={[styles.jsonInput, { color: theme.text }]}
            value={jsonInput}
            onChangeText={setJsonInput}
            placeholder='{"snippets": [...]}'
            placeholderTextColor={theme.textSecondary}
            multiline
            textAlignVertical="top"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Error */}
        {error && (
          <View style={[styles.errorBox, { borderColor: theme.error }]}>
            <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
          </View>
        )}

        {/* Preview */}
        {preview && (
          <View style={[styles.previewBox, { borderColor: theme.border }]}>
            <Text style={[styles.previewTitle, { color: theme.text }]}>
              {preview.length} snippets found
            </Text>
            {preview.slice(0, 10).map((item, i) => (
              <View key={i} style={styles.previewRow}>
                <Text style={[styles.previewName, { color: theme.text }]}>{item.title}</Text>
                <Text style={[styles.previewLang, { color: theme.textSecondary }]}>{item.language}</Text>
              </View>
            ))}
            {preview.length > 10 && (
              <Text style={[styles.previewMore, { color: theme.textSecondary }]}>
                +{preview.length - 10} more
              </Text>
            )}
          </View>
        )}

        {/* Actions */}
        <View style={styles.actions}>
          {!preview ? (
            <Button
              title="Preview"
              onPress={handlePreview}
              variant="secondary"
              fullWidth
              disabled={!jsonInput.trim()}
            />
          ) : (
            <Button
              title={`Import ${preview.length} snippets`}
              onPress={handleImport}
              fullWidth
              loading={importing}
            />
          )}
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
  content: {
    padding: 14,
    paddingBottom: 60,
  },
  label: {
    fontSize: fontSize.caption,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  inputContainer: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    minHeight: 160,
    marginBottom: spacing.lg,
  },
  jsonInput: {
    padding: 10,
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
    minHeight: 160,
  },
  errorBox: {
    borderLeftWidth: 3,
    paddingLeft: 10,
    paddingVertical: 8,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontSize: fontSize.caption,
    lineHeight: 18,
  },
  previewBox: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    padding: 12,
    marginBottom: spacing.lg,
  },
  previewTitle: {
    fontSize: fontSize.body,
    fontWeight: '600',
    marginBottom: 8,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  previewName: {
    fontSize: fontSize.caption,
    flex: 1,
  },
  previewLang: {
    fontSize: fontSize.xs,
  },
  previewMore: {
    fontSize: fontSize.xs,
    marginTop: 6,
    fontStyle: 'italic',
  },
  actions: {
    marginTop: spacing.md,
  },
});
