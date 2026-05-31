// ============================================================
// DevSnippets - File Manager (VS Code Explorer style)
// ============================================================

import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks';
import { useHaptics } from '@/hooks';
import { useFilesStore } from '@/store';
import { ScreenContainer } from '@/components/ui/screen-container';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Input } from '@/components/ui/input';
import { ChevronLeftIcon, RefreshIcon, FolderPlusIcon, FolderIcon, FileIcon, ChevronRightIcon } from '@/components/icons';
import { formatFileSize } from '@/services/file-system';
import { borderRadius, fontSize, spacing, palette } from '@/constants/theme';

export default function FilesScreen() {
  const { theme } = useTheme();
  const haptics = useHaptics();
  const router = useRouter();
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
    if (item.isDirectory) return <FolderIcon size={16} color={palette.accent} />;
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'jsx':
        return <FileIcon size={16} color="#ECB22E" />;
      case 'ts':
      case 'tsx':
        return <FileIcon size={16} color="#36C5F0" />;
      case 'py':
        return <FileIcon size={16} color="#2EB67D" />;
      case 'json':
        return <FileIcon size={16} color={palette.accent} />;
      default:
        return <FileIcon size={16} color={theme.textSecondary} />;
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
            <ChevronLeftIcon size={14} color={theme.textSecondary} />
          </Pressable>
          <View style={[styles.toolDivider, { backgroundColor: theme.border }]} />
          <Pressable onPress={() => setShowNewFolder(true)} style={styles.toolBtn}>
            <FolderPlusIcon size={14} color={theme.textSecondary} />
          </Pressable>
          <View style={[styles.toolDivider, { backgroundColor: theme.border }]} />
          <Pressable onPress={() => loadFiles()} style={styles.toolBtn}>
            <RefreshIcon size={14} color={theme.textSecondary} />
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
                  if (item.isDirectory) {
                    navigateTo(item.path + '/');
                  } else {
                    router.push({ pathname: '/file-viewer', params: { path: item.path, name: item.name } });
                  }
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
                <View style={styles.fileIconWrapper}>
                  {getFileIcon(item)}
                </View>
                <Text style={[styles.fileName, { color: theme.text }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.fileMeta, { color: theme.textSecondary }]}>
                  {item.isDirectory ? '' : formatFileSize(item.size)}
                </Text>
                {item.isDirectory && <ChevronRightIcon size={14} color={theme.textSecondary} />}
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
    alignItems: 'center',
    justifyContent: 'center',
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
  fileIconWrapper: {
    width: 24,
    alignItems: 'center',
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
