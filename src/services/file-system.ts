// ============================================================
// DevSnippets - FileSystem Service (New Directory/File API)
// ============================================================

import { Paths, Directory, File } from 'expo-file-system';
import { FileItem } from '@/types';
import { SNIPPET_DIRECTORY, FILES_DIRECTORY, BACKUP_DIRECTORY } from '@/constants';

function getBaseDir(): Directory {
  return Paths.document;
}

export function getSnippetsDir(): Directory {
  return new Directory(getBaseDir(), SNIPPET_DIRECTORY);
}

export function getFilesDir(): Directory {
  return new Directory(getBaseDir(), FILES_DIRECTORY);
}

export function getBackupDir(): Directory {
  return new Directory(getBaseDir(), BACKUP_DIRECTORY);
}

export function getSnippetsDirUri(): string {
  return getSnippetsDir().uri;
}

export function getFilesDirUri(): string {
  return getFilesDir().uri;
}

export function getBackupDirUri(): string {
  return getBackupDir().uri;
}

export async function ensureDirectories(): Promise<void> {
  const dirs = [getSnippetsDir(), getFilesDir(), getBackupDir()];
  for (const dir of dirs) {
    if (!dir.exists) {
      dir.create();
    }
  }
}

export async function listDirectory(path: string): Promise<FileItem[]> {
  try {
    const dir = new Directory(path);
    if (!dir.exists) return [];

    const items = dir.list();
    const fileItems: FileItem[] = [];

    for (const item of items) {
      const isDir = item instanceof Directory;
      let size = 0;
      if (!isDir && item instanceof File) {
        size = item.size ?? 0;
      }

      fileItems.push({
        name: isDir ? (item as Directory).uri.split('/').filter(Boolean).pop() || '' : (item as File).uri.split('/').filter(Boolean).pop() || '',
        path: item.uri,
        isDirectory: isDir,
        size,
        modifiedAt: new Date().toISOString(),
      });
    }

    return fileItems.sort((a, b) => {
      if (a.isDirectory && !b.isDirectory) return -1;
      if (!a.isDirectory && b.isDirectory) return 1;
      return a.name.localeCompare(b.name);
    });
  } catch {
    return [];
  }
}

export async function createFolder(path: string): Promise<void> {
  const dir = new Directory(path);
  if (!dir.exists) {
    dir.create();
  }
}

export async function deleteItem(path: string): Promise<void> {
  // Try as directory first, then file
  const dir = new Directory(path);
  if (dir.exists) {
    dir.delete();
    return;
  }
  const file = new File(path);
  if (file.exists) {
    file.delete();
  }
}

export async function renameItem(oldPath: string, newPath: string): Promise<void> {
  const dir = new Directory(oldPath);
  if (dir.exists) {
    dir.move(new Directory(newPath));
    return;
  }
  const file = new File(oldPath);
  if (file.exists) {
    file.move(new File(newPath));
  }
}

export async function copyItem(from: string, to: string): Promise<void> {
  const file = new File(from);
  if (file.exists) {
    file.copy(new File(to));
    return;
  }
  const dir = new Directory(from);
  if (dir.exists) {
    dir.copy(new Directory(to));
  }
}

export async function moveItem(from: string, to: string): Promise<void> {
  const dir = new Directory(from);
  if (dir.exists) {
    dir.move(new Directory(to));
    return;
  }
  const file = new File(from);
  if (file.exists) {
    file.move(new File(to));
  }
}

export async function readFile(path: string): Promise<string> {
  const file = new File(path);
  return file.text();
}

export async function writeFile(path: string, content: string): Promise<void> {
  const file = new File(path);
  file.write(content);
}

export async function getStorageUsage(): Promise<{
  total: number;
  snippets: number;
  files: number;
  backups: number;
}> {
  const snippetsSize = getDirectorySize(getSnippetsDir());
  const filesSize = getDirectorySize(getFilesDir());
  const backupsSize = getDirectorySize(getBackupDir());

  return {
    total: snippetsSize + filesSize + backupsSize,
    snippets: snippetsSize,
    files: filesSize,
    backups: backupsSize,
  };
}

function getDirectorySize(dir: Directory): number {
  try {
    if (!dir.exists) return 0;
    const items = dir.list();
    let totalSize = 0;

    for (const item of items) {
      if (item instanceof File) {
        totalSize += item.size ?? 0;
      } else if (item instanceof Directory) {
        totalSize += getDirectorySize(item);
      }
    }

    return totalSize;
  } catch {
    return 0;
  }
}

export async function exportSnippetToFile(
  filename: string,
  content: string
): Promise<string> {
  const dir = getSnippetsDir();
  if (!dir.exists) dir.create();
  const file = new File(dir, filename);
  file.write(content);
  return file.uri;
}

export async function createBackup(data: string): Promise<string> {
  const dir = getBackupDir();
  if (!dir.exists) dir.create();
  const filename = `backup_${Date.now()}.json`;
  const file = new File(dir, filename);
  file.write(data);
  return file.uri;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}
