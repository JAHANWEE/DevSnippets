// ============================================================
// DevSnippets AI - Files Store (Zustand)
// ============================================================

import { create } from 'zustand';
import { FileItem } from '@/types';
import * as fs from '@/services/file-system';

interface FilesState {
  currentPath: string;
  files: FileItem[];
  loading: boolean;
  error: string | null;
  storageUsage: { total: number; snippets: number; files: number; backups: number };

  // Actions
  loadFiles: (path?: string) => Promise<void>;
  navigateTo: (path: string) => Promise<void>;
  navigateUp: () => Promise<void>;
  createFolder: (name: string) => Promise<void>;
  deleteItem: (path: string) => Promise<void>;
  renameItem: (oldPath: string, newName: string) => Promise<void>;
  copyItem: (from: string, to: string) => Promise<void>;
  moveItem: (from: string, to: string) => Promise<void>;
  loadStorageUsage: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const useFilesStore = create<FilesState>((set, get) => ({
  currentPath: fs.getFilesDirUri(),
  files: [],
  loading: false,
  error: null,
  storageUsage: { total: 0, snippets: 0, files: 0, backups: 0 },

  loadFiles: async (path?: string) => {
    const targetPath = path || get().currentPath;
    set({ loading: true, error: null });
    try {
      await fs.ensureDirectories();
      const files = await fs.listDirectory(targetPath);
      set({ files, currentPath: targetPath, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  navigateTo: async (path: string) => {
    await get().loadFiles(path);
  },

  navigateUp: async () => {
    const current = get().currentPath;
    const parent = current.replace(/[^/]+\/?$/, '');
    const baseDir = fs.getFilesDirUri();
    if (parent.length >= baseDir.length) {
      await get().loadFiles(parent);
    }
  },

  createFolder: async (name: string) => {
    try {
      const path = `${get().currentPath}${name}/`;
      await fs.createFolder(path);
      await get().refresh();
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  deleteItem: async (path: string) => {
    try {
      await fs.deleteItem(path);
      await get().refresh();
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  renameItem: async (oldPath: string, newName: string) => {
    try {
      const parts = oldPath.split('/').filter(Boolean);
      parts.pop();
      const newPath = `/${parts.join('/')}/${newName}`;
      await fs.renameItem(oldPath, newPath);
      await get().refresh();
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  copyItem: async (from: string, to: string) => {
    try {
      await fs.copyItem(from, to);
      await get().refresh();
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  moveItem: async (from: string, to: string) => {
    try {
      await fs.moveItem(from, to);
      await get().refresh();
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  loadStorageUsage: async () => {
    try {
      const storageUsage = await fs.getStorageUsage();
      set({ storageUsage });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  refresh: async () => {
    await get().loadFiles(get().currentPath);
  },
}));
