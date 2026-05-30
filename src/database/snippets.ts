// ============================================================
// DevSnippets AI - Snippets Database Service
// ============================================================

import { getDatabase } from './connection';
import { Snippet } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export async function createSnippet(
  data: Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Snippet> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const id = uuidv4();

  const snippet: Snippet = {
    id,
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  await db.runAsync(
    `INSERT INTO snippets (id, title, code, language, tags, favorite, pinned, notes, createdAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      snippet.id,
      snippet.title,
      snippet.code,
      snippet.language,
      JSON.stringify(snippet.tags),
      snippet.favorite ? 1 : 0,
      snippet.pinned ? 1 : 0,
      snippet.notes,
      snippet.createdAt,
      snippet.updatedAt,
    ]
  );

  return snippet;
}

export async function updateSnippet(
  id: string,
  data: Partial<Omit<Snippet, 'id' | 'createdAt'>>
): Promise<Snippet | null> {
  const db = await getDatabase();
  const now = new Date().toISOString();

  const existing = await getSnippetById(id);
  if (!existing) return null;

  const updated: Snippet = {
    ...existing,
    ...data,
    updatedAt: now,
  };

  await db.runAsync(
    `UPDATE snippets SET title = ?, code = ?, language = ?, tags = ?, favorite = ?, pinned = ?, notes = ?, updatedAt = ?
     WHERE id = ?`,
    [
      updated.title,
      updated.code,
      updated.language,
      JSON.stringify(updated.tags),
      updated.favorite ? 1 : 0,
      updated.pinned ? 1 : 0,
      updated.notes,
      updated.updatedAt,
      id,
    ]
  );

  return updated;
}

export async function deleteSnippet(id: string): Promise<boolean> {
  const db = await getDatabase();
  const result = await db.runAsync('DELETE FROM snippets WHERE id = ?', [id]);
  return result.changes > 0;
}

export async function getSnippetById(id: string): Promise<Snippet | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>(
    'SELECT * FROM snippets WHERE id = ?',
    [id]
  );

  if (!row) return null;
  return mapRowToSnippet(row);
}

export async function getAllSnippets(): Promise<Snippet[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM snippets ORDER BY pinned DESC, updatedAt DESC'
  );
  return rows.map(mapRowToSnippet);
}

export async function searchSnippets(query: string): Promise<Snippet[]> {
  const db = await getDatabase();
  const searchTerm = `%${query}%`;
  const rows = await db.getAllAsync<any>(
    `SELECT * FROM snippets 
     WHERE title LIKE ? OR code LIKE ? OR language LIKE ? OR tags LIKE ?
     ORDER BY pinned DESC, updatedAt DESC`,
    [searchTerm, searchTerm, searchTerm, searchTerm]
  );
  return rows.map(mapRowToSnippet);
}

export async function getFavoriteSnippets(): Promise<Snippet[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM snippets WHERE favorite = 1 ORDER BY pinned DESC, updatedAt DESC'
  );
  return rows.map(mapRowToSnippet);
}

export async function getSnippetsByLanguage(
  language: string
): Promise<Snippet[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM snippets WHERE language = ? ORDER BY pinned DESC, updatedAt DESC',
    [language]
  );
  return rows.map(mapRowToSnippet);
}

export async function getSnippetsByTag(tag: string): Promise<Snippet[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    `SELECT * FROM snippets WHERE tags LIKE ? ORDER BY pinned DESC, updatedAt DESC`,
    [`%"${tag}"%`]
  );
  return rows.map(mapRowToSnippet);
}

export async function toggleFavorite(id: string): Promise<Snippet | null> {
  const snippet = await getSnippetById(id);
  if (!snippet) return null;
  return updateSnippet(id, { favorite: !snippet.favorite });
}

export async function togglePin(id: string): Promise<Snippet | null> {
  const snippet = await getSnippetById(id);
  if (!snippet) return null;
  return updateSnippet(id, { pinned: !snippet.pinned });
}

export async function duplicateSnippet(id: string): Promise<Snippet | null> {
  const snippet = await getSnippetById(id);
  if (!snippet) return null;

  return createSnippet({
    title: `${snippet.title} (Copy)`,
    code: snippet.code,
    language: snippet.language,
    tags: snippet.tags,
    favorite: false,
    pinned: false,
    notes: snippet.notes,
  });
}

export async function getStatistics() {
  const db = await getDatabase();

  const total = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM snippets'
  );
  const favorites = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM snippets WHERE favorite = 1'
  );
  const languages = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(DISTINCT language) as count FROM snippets'
  );
  const files = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM files'
  );

  return {
    totalSnippets: total?.count ?? 0,
    totalFavorites: favorites?.count ?? 0,
    totalLanguages: languages?.count ?? 0,
    totalFiles: files?.count ?? 0,
  };
}

export async function getRecentSnippets(limit: number = 5): Promise<Snippet[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM snippets ORDER BY updatedAt DESC LIMIT ?',
    [limit]
  );
  return rows.map(mapRowToSnippet);
}

export async function getLanguageDistribution(): Promise<
  { language: string; count: number }[]
> {
  const db = await getDatabase();
  return db.getAllAsync<{ language: string; count: number }>(
    'SELECT language, COUNT(*) as count FROM snippets GROUP BY language ORDER BY count DESC'
  );
}

function mapRowToSnippet(row: any): Snippet {
  return {
    id: row.id,
    title: row.title,
    code: row.code,
    language: row.language,
    tags: JSON.parse(row.tags || '[]'),
    favorite: row.favorite === 1,
    pinned: row.pinned === 1,
    notes: row.notes || '',
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}
