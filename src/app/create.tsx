// ============================================================
// DevSnippets - Create Snippet (Clean form)
// ============================================================

import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useSnippetsStore, useAppStore } from '@/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { LanguagePicker } from '@/components/language-picker';
import { TagInput } from '@/components/tag-input';
import { borderRadius, fontSize, spacing } from '@/constants/theme';

export default function CreateSnippetScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { createSnippet } = useSnippetsStore();
  const { showToast } = useAppStore();

  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [tags, setTags] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Required', 'Enter a title.');
      return;
    }
    if (!code.trim()) {
      Alert.alert('Required', 'Enter code.');
      return;
    }

    setSaving(true);
    try {
      await createSnippet({
        title: title.trim(),
        code: code.trim(),
        language,
        tags,
        favorite: false,
        pinned: false,
        notes: notes.trim(),
      });
      haptics.success();
      showToast('Snippet created');
      router.back();
    } catch {
      Alert.alert('Error', 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Text style={[styles.cancelText, { color: theme.textSecondary }]}>Cancel</Text>
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>New Snippet</Text>
        <Button title="Save" onPress={handleSave} size="sm" loading={saving} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Input label="Title" value={title} onChangeText={setTitle} placeholder="e.g., useDebounce hook" />

        <Text style={[styles.label, { color: theme.textSecondary }]}>Language</Text>
        <LanguagePicker selected={language} onSelect={setLanguage} />

        <Text style={[styles.label, { color: theme.textSecondary, marginTop: spacing.lg }]}>Code</Text>
        <View style={[styles.codeContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <TextInput
            style={[styles.codeInput, { color: theme.text }]}
            value={code}
            onChangeText={setCode}
            placeholder="Paste or type code..."
            placeholderTextColor={theme.textSecondary}
            multiline
            textAlignVertical="top"
            autoCapitalize="none"
            autoCorrect={false}
            spellCheck={false}
          />
        </View>

        <Text style={[styles.label, { color: theme.textSecondary }]}>Tags</Text>
        <TagInput tags={tags} onTagsChange={setTags} />

        <Input
          label="Notes (optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="Context, usage notes..."
          multiline
          numberOfLines={3}
          style={{ minHeight: 60, textAlignVertical: 'top' }}
        />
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
  cancelText: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: fontSize.body,
    fontWeight: '600',
  },
  content: {
    padding: 14,
    paddingBottom: 80,
  },
  label: {
    fontSize: fontSize.caption,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  codeContainer: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    marginBottom: spacing.lg,
    minHeight: 160,
  },
  codeInput: {
    padding: 10,
    fontSize: 13,
    fontFamily: 'monospace',
    lineHeight: 20,
    minHeight: 160,
  },
});
