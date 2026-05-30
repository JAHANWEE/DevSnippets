// ============================================================
// DevSnippets - File Manager (VS Code Explorer style)
// ============================================================

import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useFilesStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { formatFileSize } from '@/services/file-system';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function FilesScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const {
    files,
    currentPath,
    loading,
    storageUsage,
    loadFiles,
    navigateUp,
    navigateTo,
    createFolder,
    deleteItem,
    loadStorageUsage,
  } = useFilesStore();

  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  useFocusEffect(
    useCallback(() => {
      loadFiles();
      loadStorageUsage();
    }, [])
  );

  const handleCreateFolder = async () => {
    if (newFolderName.trim()) {
      await createFolder(newFolderName.trim());
      setNewFolderName('');
      setShowNewFolder(false);
      haptics.success();
    }
  };

  const handleDelete = (path: string, name: string) => {
    Alert.alert('Delete', `Delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteItem(path);
          haptics.medium();
        },
      },
    ]);
  };

  const getFileIcon = (item: { isDirectory: boolean; name: string }) => {
    if (item.isDirectory) return '▸';
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
        return 'JS';
      case 'ts':
      case 'tsx':
        return 'TS';
      case 'py':
        return 'PY';
      case 'json':
        return '{}';
      case 'md':
        return 'MD';
      default:
        return '··';
    }
  };

  const getFileIconColor = (item: { isDirectory: boolean; name: string }) => {
    if (item.isDirectory) return theme.textSecondary;
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
        return '#ECB22E';
      case 'ts':
      case 'tsx':
        return '#36C5F0';
      case 'py':
        return '#2EB67D';
      case 'json':
        return palette.accent;
      default:
        return theme.textSecondary;
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <ScreenContainer refreshing={loading} onRefresh={loadFiles}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Explorer</Text>
          <Text style={[styles.storage, { color: theme.textSecondary }]}>
            {formatFileSize(storageUsage.total)} used
          </Text>
        </View>

        {/* Toolbar */}
        <View style={[styles.toolbar, { borderColor: theme.border }]}>
          <Pressable onPress={navigateUp} style={styles.toolBtn}>
            <Text style={[styles.toolIcon, { color: theme.textSecondary }]}>←</Text>
          </Pressable>
          <View style={[styles.toolDivider, { backgroundColor: theme.border }]} />
          <Pressable onPress={() => setShowNewFolder(true)} style={styles.toolBtn}>
            <Text style={[styles.toolIcon, { color: theme.textSecondary }]}>+ Folder</Text>
          </Pressable>
          <View style={[styles.toolDivider, { backgroundColor: theme.border }]} />
          <Pressable onPress={() => loadFiles()} style={styles.toolBtn}>
            <Text style={[styles.toolIcon, { color: theme.textSecondary }]}>↻</Text>
          </Pressable>
        </View>

        {/* New Folder Input */}
        {showNewFolder && (
          <View style={styles.newFolderRow}>
            <Input
              value={newFolderName}
              onChangeText={setNewFolderName}
              placeholder="Folder name"
              containerStyle={{ flex: 1, marginBottom: 0 }}
              onSubmitEditing={handleCreateFolder}
            />
            <Button title="Create" onPress={handleCreateFolder} size="sm" />
            <Button title="×" onPress={() => setShowNewFolder(false)} variant="ghost" size="sm" />
          </View>
        )}

        {/* File List */}
        <View style={[styles.fileList, { borderColor: theme.border }]}>
          {files.length === 0 ? (
            <EmptyState
              title="Empty"
              description="No files in this directory."
              action={<Button title="New folder" onPress={() => setShowNewFolder(true)} size="sm" />}
            />
          ) : (
            files.map((item) => (
              <Pressable
                key={item.path}
                onPress={() => {
                  if (item.isDirectory) navigateTo(item.path + '/');
                }}
                onLongPress={() => handleDelete(item.path, item.name)}
                style={({ pressed }) => [
                  styles.fileRow,
                  {
                    backgroundColor: pressed ? palette.hover : 'transparent',
                    borderBottomColor: theme.border,
                  },
                ]}
              >
                <Text style={[styles.fileIcon, { color: getFileIconColor(item) }]}>
                  {getFileIcon(item)}
                </Text>
                <Text style={[styles.fileName, { color: theme.text }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.fileMeta, { color: theme.textSecondary }]}>
                  {item.isDirectory ? '' : formatFileSize(item.size)}
                </Text>
              </Pressable>
            ))
          )}
        </View>
      </ScreenContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.screenTitle,
    fontWeight: '700',
  },
  storage: {
    fontSize: fontSize.xs,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  toolBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  toolIcon: {
    fontSize: fontSize.caption,
    fontWeight: '500',
  },
  toolDivider: {
    width: 1,
    height: 20,
  },
  newFolderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.lg,
  },
  fileList: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
  },
  fileIcon: {
    fontSize: 11,
    fontWeight: '700',
    fontFamily: 'monospace',
    width: 24,
  },
  fileName: {
    flex: 1,
    fontSize: fontSize.body,
    fontWeight: '400',
    marginLeft: 6,
  },
  fileMeta: {
    fontSize: fontSize.xs,
    marginLeft: 8,
  },
});
