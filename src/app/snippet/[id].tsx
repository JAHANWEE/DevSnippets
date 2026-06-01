// ============================================================
// DevSnippets - Snippet Detail (GitHub code viewer style)
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert, TextInput } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useSnippetsStore, useAppStore } from '@/store';
import { Snippet } from '@/types';
import { getSnippetById } from '@/database/snippets';
import { addRecentSnippetId } from '@/services/storage';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CodeBlock } from '@/components/ui/code-block';
import { Input } from '@/components/ui/input';
import { LanguagePicker } from '@/components/language-picker';
import { TagInput } from '@/components/tag-input';
import { copyToClipboard, shareSnippet, exportAsFile, exportAsJSON } from '@/services/export';
import { AttachmentList } from '@/components/attachment-list';
import { StarIcon, PinIcon, CopyIcon, ShareIcon, DownloadIcon, BoltIcon, DuplicateIcon, TrashIcon, ChevronLeftIcon } from '@/components/icons';
import { formatRelativeTime } from '@/utils';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function SnippetDetailScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { updateSnippet, deleteSnippet, toggleFavorite, togglePin, duplicateSnippet } =
    useSnippetsStore();
  const { showToast } = useAppStore();

  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editCode, setEditCode] = useState('');
  const [editLanguage, setEditLanguage] = useState('');
  const [editTags, setEditTags] = useState<string[]>([]);
  const [editNotes, setEditNotes] = useState('');

  useEffect(() => {
    loadSnippet();
  }, [id]);

  const loadSnippet = async () => {
    if (!id) return;
    const s = await getSnippetById(id);
    if (s) {
      setSnippet(s);
      setEditTitle(s.title);
      setEditCode(s.code);
      setEditLanguage(s.language);
      setEditTags(s.tags);
      setEditNotes(s.notes);
      // Track recently viewed
      addRecentSnippetId(id);
    }
  };

  const handleSaveEdit = async () => {
    if (!id || !editTitle.trim() || !editCode.trim()) return;
    await updateSnippet(id, {
      title: editTitle.trim(),
      code: editCode.trim(),
      language: editLanguage,
      tags: editTags,
      notes: editNotes.trim(),
    });
    await loadSnippet();
    setEditing(false);
    haptics.success();
    showToast('Saved');
  };

  const handleDelete = () => {
    Alert.alert('Delete snippet', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteSnippet(id!);
          haptics.medium();
          router.back();
        },
      },
    ]);
  };

  const handleCopy = async () => {
    if (!snippet) return;
    await copyToClipboard(snippet.code);
    haptics.light();
    showToast('Copied');
  };

  const handleShare = async () => {
    if (!snippet) return;
    await shareSnippet(snippet);
  };

  const handleExport = () => {
    if (!snippet) return;
    Alert.alert('Export', 'Choose format', [
      { text: 'Code file', onPress: async () => { await exportAsFile(snippet); showToast('Exported'); } },
      { text: 'JSON', onPress: async () => { await exportAsJSON(snippet); showToast('Exported'); } },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  if (!snippet) {
    return (
      <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
        <Text style={[styles.loading, { color: theme.textSecondary }]}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background, paddingTop: insets.top }]}>
      {/* Top bar */}
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backBtn}>
          <ChevronLeftIcon size={16} color={theme.textSecondary} />
          <Text style={[styles.backText, { color: theme.textSecondary }]}>Back</Text>
        </Pressable>
        <View style={styles.topActions}>
          {editing ? (
            <>
              <Button title="Cancel" onPress={() => setEditing(false)} variant="ghost" size="sm" />
              <Button title="Save" onPress={handleSaveEdit} size="sm" />
            </>
          ) : (
            <>
              <Button title="Edit" onPress={() => setEditing(true)} variant="ghost" size="sm" />
              <Button title="Copy" onPress={handleCopy} variant="secondary" size="sm" />
            </>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {editing ? (
          /* Edit Mode */
          <View>
            <Input label="Title" value={editTitle} onChangeText={setEditTitle} />
            <Text style={[styles.label, { color: theme.textSecondary }]}>Language</Text>
            <LanguagePicker selected={editLanguage} onSelect={setEditLanguage} />
            <Text style={[styles.label, { color: theme.textSecondary, marginTop: spacing.lg }]}>Code</Text>
            <View style={[styles.codeEditor, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <TextInput
                style={[styles.codeInput, { color: theme.text }]}
                value={editCode}
                onChangeText={setEditCode}
                multiline
                textAlignVertical="top"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            <Text style={[styles.label, { color: theme.textSecondary }]}>Tags</Text>
            <TagInput tags={editTags} onTagsChange={setEditTags} />
            <Input
              label="Notes"
              value={editNotes}
              onChangeText={setEditNotes}
              multiline
              numberOfLines={3}
              style={{ minHeight: 60, textAlignVertical: 'top' }}
            />
          </View>
        ) : (
          /* View Mode */
          <>
            {/* File header (GitHub style) */}
            <View style={[styles.fileHeader, { borderColor: theme.border }]}>
              <View style={styles.fileHeaderLeft}>
                <Text style={[styles.fileName, { color: theme.text }]}>{snippet.title}</Text>
                <View style={styles.fileMeta}>
                  <Badge label={snippet.language} variant="primary" size="sm" />
                  {snippet.pinned && <Badge label="Pinned" variant="warning" size="sm" />}
                  {snippet.tags.map((tag) => (
                    <Badge key={tag} label={tag} size="sm" />
                  ))}
                </View>
              </View>
              <Text style={[styles.fileDate, { color: theme.textSecondary }]}>
                {formatRelativeTime(snippet.updatedAt)}
              </Text>
            </View>

            {/* Code */}
            <CodeBlock code={snippet.code} language={snippet.language} />

            {/* Notes */}
            {snippet.notes ? (
              <View style={[styles.notesSection, { borderColor: theme.border }]}>
                <Text style={[styles.notesLabel, { color: theme.textSecondary }]}>NOTES</Text>
                <Text style={[styles.notesText, { color: theme.text }]}>{snippet.notes}</Text>
              </View>
            ) : null}

            {/* Attachments */}
            <AttachmentList snippetId={id!} />

            {/* Actions toolbar */}
            <View style={[styles.actionsBar, { borderColor: theme.border }]}>
              <Pressable onPress={() => { toggleFavorite(id!); loadSnippet(); haptics.light(); }} style={styles.actionBtn}>
                <StarIcon size={16} color={snippet.favorite ? palette.yellow : theme.textSecondary} filled={snippet.favorite} />
                <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Star</Text>
              </Pressable>

              <View style={[styles.actionDivider, { backgroundColor: theme.border }]} />

              <Pressable onPress={() => { togglePin(id!); loadSnippet(); haptics.light(); }} style={styles.actionBtn}>
                <PinIcon size={14} color={snippet.pinned ? palette.yellow : theme.textSecondary} />
                <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>
                  {snippet.pinned ? 'Unpin' : 'Pin'}
                </Text>
              </Pressable>

              <View style={[styles.actionDivider, { backgroundColor: theme.border }]} />

              <Pressable onPress={handleShare} style={styles.actionBtn}>
                <ShareIcon size={14} color={theme.textSecondary} />
                <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Share</Text>
              </Pressable>

              <View style={[styles.actionDivider, { backgroundColor: theme.border }]} />

              <Pressable onPress={handleExport} style={styles.actionBtn}>
                <DownloadIcon size={14} color={theme.textSecondary} />
                <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Export</Text>
              </Pressable>

              <View style={[styles.actionDivider, { backgroundColor: theme.border }]} />

              <Pressable
                onPress={() => {
                  router.push({ pathname: '/ai-explain', params: { code: snippet.code, language: snippet.language, title: snippet.title } });
                }}
                style={styles.actionBtn}
              >
                <BoltIcon size={14} color={palette.accent} />
                <Text style={[styles.actionLabel, { color: palette.accent }]}>AI</Text>
              </Pressable>
            </View>

            {/* Danger zone */}
            <View style={styles.dangerZone}>
              <Button title="Duplicate" onPress={async () => { await duplicateSnippet(id!); haptics.success(); showToast('Duplicated'); }} variant="ghost" size="sm" />
              <Button title="Delete" onPress={handleDelete} variant="danger" size="sm" />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  loading: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: fontSize.body,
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
  topActions: {
    flexDirection: 'row',
    gap: 6,
  },
  content: {
    padding: 14,
    paddingBottom: 80,
  },
  fileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 0.5,
  },
  fileHeaderLeft: {
    flex: 1,
  },
  fileName: {
    fontSize: fontSize.sectionTitle,
    fontWeight: '600',
    marginBottom: 6,
  },
  fileMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  fileDate: {
    fontSize: fontSize.xs,
    marginLeft: 8,
  },
  notesSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 0.5,
  },
  notesLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  notesText: {
    fontSize: fontSize.body,
    lineHeight: 22,
  },
  actionsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    gap: 3,
  },
  actionLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  actionDivider: {
    width: 0.5,
    height: 30,
  },
  dangerZone: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  label: {
    fontSize: fontSize.caption,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  codeEditor: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    marginBottom: spacing.lg,
    minHeight: 180,
  },
  codeInput: {
    padding: 10,
    fontSize: 13,
    fontFamily: 'monospace',
    lineHeight: 20,
    minHeight: 180,
  },
});
