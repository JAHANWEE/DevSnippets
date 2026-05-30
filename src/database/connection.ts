// ============================================================
// DevSnippets AI - Database Connection
// ============================================================

import * as SQLite from 'expo-sqlite';
import { CREATE_SNIPPETS_TABLE, CREATE_FILES_TABLE } from './schema';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('devsnippets.db');

  // Enable WAL mode for better performance
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.execAsync('PRAGMA foreign_keys = ON;');

  // Create tables
  await db.execAsync(CREATE_SNIPPETS_TABLE);
  await db.execAsync(CREATE_FILES_TABLE);

  // Create indexes
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_snippets_language ON snippets(language);'
  );
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_snippets_favorite ON snippets(favorite);'
  );
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_snippets_pinned ON snippets(pinned);'
  );
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_snippets_createdAt ON snippets(createdAt);'
  );
  await db.execAsync(
    'CREATE INDEX IF NOT EXISTS idx_files_snippetId ON files(snippetId);'
  );

  return db;
}

export async function closeDatabase(): Promise<void> {
  if (db) {
    await db.closeAsync();
    db = null;
  }
}
