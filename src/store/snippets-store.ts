// ============================================================
// DevSnippets AI - Snippets Store (Zustand)
// ============================================================

import { create } from 'zustand';
import { Snippet, AppStatistics } from '@/types';
import * as db from '@/database/snippets';

interface SnippetsState {
  snippets: Snippet[];
  favorites: Snippet[];
  recentSnippets: Snippet[];
  statistics: AppStatistics;
  searchQuery: string;
  selectedLanguage: string | null;
  selectedTag: string | null;
  loading: boolean;
  error: string | null;

  // Actions
  loadSnippets: () => Promise<void>;
  loadFavorites: () => Promise<void>;
  loadRecent: () => Promise<void>;
  loadStatistics: () => Promise<void>;
  createSnippet: (data: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Snippet>;
  updateSnippet: (id: string, data: Partial<Omit<Snippet, 'id' | 'createdAt'>>) => Promise<void>;
  deleteSnippet: (id: string) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  togglePin: (id: string) => Promise<void>;
  duplicateSnippet: (id: string) => Promise<void>;
  searchSnippets: (query: string) => Promise<void>;
  filterByLanguage: (language: string | null) => Promise<void>;
  filterByTag: (tag: string | null) => Promise<void>;
  setSearchQuery: (query: string) => void;
}

export const useSnippetsStore = create<SnippetsState>((set, get) => ({
  snippets: [],
  favorites: [],
  recentSnippets: [],
  statistics: { totalSnippets: 0, totalFavorites: 0, totalLanguages: 0, totalFiles: 0 },
  searchQuery: '',
  selectedLanguage: null,
  selectedTag: null,
  loading: false,
  error: null,

  loadSnippets: async () => {
    set({ loading: true, error: null });
    try {
      const snippets = await db.getAllSnippets();
      set({ snippets, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  loadFavorites: async () => {
    try {
      const favorites = await db.getFavoriteSnippets();
      set({ favorites });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  loadRecent: async () => {
    try {
      const recentSnippets = await db.getRecentSnippets(10);
      set({ recentSnippets });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  loadStatistics: async () => {
    try {
      const statistics = await db.getStatistics();
      set({ statistics });
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  createSnippet: async (data) => {
    const snippet = await db.createSnippet(data);
    await get().loadSnippets();
    await get().loadStatistics();
    return snippet;
  },

  updateSnippet: async (id, data) => {
    await db.updateSnippet(id, data);
    await get().loadSnippets();
    await get().loadFavorites();
  },

  deleteSnippet: async (id) => {
    await db.deleteSnippet(id);
    await get().loadSnippets();
    await get().loadFavorites();
    await get().loadStatistics();
  },

  toggleFavorite: async (id) => {
    await db.toggleFavorite(id);
    await get().loadSnippets();
    await get().loadFavorites();
    await get().loadStatistics();
  },

  togglePin: async (id) => {
    await db.togglePin(id);
    await get().loadSnippets();
  },

  duplicateSnippet: async (id) => {
    await db.duplicateSnippet(id);
    await get().loadSnippets();
    await get().loadStatistics();
  },

  searchSnippets: async (query) => {
    set({ searchQuery: query, loading: true });
    try {
      if (!query.trim()) {
        await get().loadSnippets();
      } else {
        const snippets = await db.searchSnippets(query);
        set({ snippets, loading: false });
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  filterByLanguage: async (language) => {
    set({ selectedLanguage: language, loading: true });
    try {
      if (!language) {
        await get().loadSnippets();
      } else {
        const snippets = await db.getSnippetsByLanguage(language);
        set({ snippets, loading: false });
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  filterByTag: async (tag) => {
    set({ selectedTag: tag, loading: true });
    try {
      if (!tag) {
        await get().loadSnippets();
      } else {
        const snippets = await db.getSnippetsByTag(tag);
        set({ snippets, loading: false });
      }
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
}));
