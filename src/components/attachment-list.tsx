// ============================================================
// DevSnippets - Attachment List Component
// ============================================================

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Alert } from 'react-native';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useAppStore } from '@/store';
import { SnippetFile } from '@/types';
import {
  getSnippetAttachments,
  removeAttachment,
  pickImage,
  pickDocument,
  attachFileToSnippet,
} from '@/services/attachments';
import { formatFileSize } from '@/services/file-system';
import { FileIcon, PlusIcon, TrashIcon } from './icons';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

interface AttachmentListProps {
  snippetId: string;
}

export function AttachmentList({ snippetId }: AttachmentListProps) {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const { showToast } = useAppStore();
  const [attachments, setAttachments] = useState<SnippetFile[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAttachments();
  }, [snippetId]);

  const loadAttachments = async () => {
    const files = await getSnippetAttachments(snippetId);
    setAttachments(files);
  };

  const handleAddImage = async () => {
    const uri = await pickImage();
    if (!uri) return;

    setLoading(true);
    try {
      const name = `screenshot_${Date.now()}.jpg`;
      await attachFileToSnippet(snippetId, uri, name, 'image/jpeg', 0);
      await loadAttachments();
      haptics.success();
      showToast('Image attached');
    } catch {
      showToast('Failed to attach');
    } finally {
      setLoading(false);
    }
  };

  const handleAddFile = async () => {
    const doc = await pickDocument();
    if (!doc) return;

    setLoading(true);
    try {
      await attachFileToSnippet(snippetId, doc.uri, doc.name, 'file', doc.size);
      await loadAttachments();
      haptics.success();
      showToast('File attached');
    } catch {
      showToast('Failed to attach');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = (file: SnippetFile) => {
    Alert.alert('Remove attachment', `Remove "${file.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await removeAttachment(file.id, file.path);
          await loadAttachments();
          haptics.medium();
          showToast('Removed');
        },
      },
    ]);
  };

  const isImage = (name: string) => /\.(jpg|jpeg|png|gif|webp)$/i.test(name);

  return (
    <View style={[styles.container, { borderColor: theme.border }]}>
      <View style={styles.header}>
        <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>ATTACHMENTS</Text>
        <View style={styles.addButtons}>
          <Pressable onPress={handleAddImage} style={[styles.addBtn, { borderColor: theme.border }]}>
            <Text style={[styles.addBtnText, { color: theme.textSecondary }]}>+ Image</Text>
          </Pressable>
          <Pressable onPress={handleAddFile} style={[styles.addBtn, { borderColor: theme.border }]}>
            <Text style={[styles.addBtnText, { color: theme.textSecondary }]}>+ File</Text>
          </Pressable>
        </View>
      </View>

      {attachments.length === 0 ? (
        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
          No attachments. Add screenshots or files.
        </Text>
      ) : (
        <View style={styles.fileList}>
          {attachments.map((file) => (
            <View key={file.id} style={[styles.fileRow, { borderColor: theme.border }]}>
              {isImage(file.name) ? (
                <Image source={{ uri: file.path }} style={styles.thumbnail} />
              ) : (
                <View style={styles.fileIconWrap}>
                  <FileIcon size={16} color={theme.textSecondary} />
                </View>
              )}
              <View style={styles.fileInfo}>
                <Text style={[styles.fileName, { color: theme.text }]} numberOfLines={1}>
                  {file.name}
                </Text>
                <Text style={[styles.fileMeta, { color: theme.textSecondary }]}>
                  {file.size > 0 ? formatFileSize(file.size) : 'Image'}
                </Text>
              </View>
              <Pressable onPress={() => handleRemove(file)} hitSlop={8}>
                <TrashIcon size={14} color={theme.textSecondary} />
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 0.5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  addButtons: {
    flexDirection: 'row',
    gap: 6,
  },
  addBtn: {
    borderWidth: 0.5,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  addBtnText: {
    fontSize: 11,
    fontWeight: '500',
  },
  emptyText: {
    fontSize: fontSize.caption,
    fontStyle: 'italic',
  },
  fileList: {
    gap: 6,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 0.5,
    borderRadius: 6,
    gap: 10,
  },
  thumbnail: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: '#222529',
  },
  fileIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: '#222529',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  fileMeta: {
    fontSize: fontSize.xs,
    marginTop: 1,
  },
});
