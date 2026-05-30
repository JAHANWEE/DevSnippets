// ============================================================
// DevSnippets AI - Files Database Service
// ============================================================

import { getDatabase } from './connection';
import { SnippetFile } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export async function createFileRecord(
  data: Omit<SnippetFile, 'id' | 'createdAt'>
): Promise<SnippetFile> {
  const db = await getDatabase();
  const now = new Date().toISOString();
  const id = uuidv4();

  const file: SnippetFile = {
    id,
    ...data,
    createdAt: now,
  };

  await db.runAsync(
    `INSERT INTO files (id, name, path, type, size, snippetId, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [file.id, file.name, file.path, file.type, file.size, file.snippetId ?? null, file.createdAt]
  );

  return file;
}

export async function deleteFileRecord(id: string): Promise<boolean> {
  const db = await getDatabase();
  const result = await db.runAsync('DELETE FROM files WHERE id = ?', [id]);
  return result.changes > 0;
}

export async function getFilesBySnippetId(snippetId: string): Promise<SnippetFile[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM files WHERE snippetId = ? ORDER BY createdAt DESC',
    [snippetId]
  );
  return rows.map(mapRowToFile);
}

export async function getAllFiles(): Promise<SnippetFile[]> {
  const db = await getDatabase();
  const rows = await db.getAllAsync<any>(
    'SELECT * FROM files ORDER BY createdAt DESC'
  );
  return rows.map(mapRowToFile);
}

export async function getFileById(id: string): Promise<SnippetFile | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<any>('SELECT * FROM files WHERE id = ?', [id]);
  if (!row) return null;
  return mapRowToFile(row);
}

function mapRowToFile(row: any): SnippetFile {
  return {
    id: row.id,
    name: row.name,
    path: row.path,
    type: row.type,
    size: row.size,
    snippetId: row.snippetId,
    createdAt: row.createdAt,
  };
}
