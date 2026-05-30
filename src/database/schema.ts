// ============================================================
// DevSnippets AI - Database Schema
// ============================================================

export const CREATE_SNIPPETS_TABLE = `
  CREATE TABLE IF NOT EXISTS snippets (
    id TEXT PRIMARY KEY NOT NULL,
    title TEXT NOT NULL,
    code TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'JavaScript',
    tags TEXT NOT NULL DEFAULT '[]',
    favorite INTEGER NOT NULL DEFAULT 0,
    pinned INTEGER NOT NULL DEFAULT 0,
    notes TEXT NOT NULL DEFAULT '',
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
  );
`;

export const CREATE_FILES_TABLE = `
  CREATE TABLE IF NOT EXISTS files (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    path TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'unknown',
    size INTEGER NOT NULL DEFAULT 0,
    snippetId TEXT,
    createdAt TEXT NOT NULL,
    FOREIGN KEY (snippetId) REFERENCES snippets(id) ON DELETE SET NULL
  );
`;

export const CREATE_INDEXES = `
  CREATE INDEX IF NOT EXISTS idx_snippets_language ON snippets(language);
  CREATE INDEX IF NOT EXISTS idx_snippets_favorite ON snippets(favorite);
  CREATE INDEX IF NOT EXISTS idx_snippets_pinned ON snippets(pinned);
  CREATE INDEX IF NOT EXISTS idx_snippets_createdAt ON snippets(createdAt);
  CREATE INDEX IF NOT EXISTS idx_files_snippetId ON files(snippetId);
`;
