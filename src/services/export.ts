// ============================================================
// DevSnippets AI - Export & Sharing Service
// ============================================================

import * as Sharing from 'expo-sharing';
import * as Clipboard from 'expo-clipboard';
import { Snippet } from '@/types';
import { FILE_EXTENSIONS } from '@/constants';
import { exportSnippetToFile } from './file-system';

export function generateFilename(snippet: Snippet): string {
  const sanitized = snippet.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const ext = FILE_EXTENSIONS[snippet.language] || '.txt';
  return `${sanitized}${ext}`;
}

export async function exportAsFile(snippet: Snippet): Promise<string> {
  const filename = generateFilename(snippet);
  const filePath = await exportSnippetToFile(filename, snippet.code);
  return filePath;
}

export async function exportAsJSON(snippet: Snippet): Promise<string> {
  const filename = snippet.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  const data = JSON.stringify(
    {
      title: snippet.title,
      language: snippet.language,
      tags: snippet.tags,
      code: snippet.code,
      notes: snippet.notes,
      createdAt: snippet.createdAt,
    },
    null,
    2
  );

  const filePath = await exportSnippetToFile(`${filename}.json`, data);
  return filePath;
}

export async function shareSnippet(snippet: Snippet): Promise<void> {
  const filePath = await exportAsFile(snippet);
  const isAvailable = await Sharing.isAvailableAsync();

  if (isAvailable) {
    await Sharing.shareAsync(filePath, {
      mimeType: 'text/plain',
      dialogTitle: `Share: ${snippet.title}`,
    });
  }
}

export async function copyToClipboard(text: string): Promise<void> {
  await Clipboard.setStringAsync(text);
}

export async function exportAllSnippets(snippets: Snippet[]): Promise<string> {
  const data = JSON.stringify(
    {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      snippets: snippets.map((s) => ({
        title: s.title,
        code: s.code,
        language: s.language,
        tags: s.tags,
        favorite: s.favorite,
        pinned: s.pinned,
        notes: s.notes,
        createdAt: s.createdAt,
      })),
    },
    null,
    2
  );

  const filePath = await exportSnippetToFile(
    `devsnippets-backup-${Date.now()}.json`,
    data
  );
  return filePath;
}

export async function importSnippetsFromJSON(
  content: string
): Promise<Omit<Snippet, 'id' | 'createdAt' | 'updatedAt'>[]> {
  const data = JSON.parse(content);

  if (data.snippets && Array.isArray(data.snippets)) {
    return data.snippets.map((s: any) => ({
      title: s.title || 'Untitled',
      code: s.code || '',
      language: s.language || 'JavaScript',
      tags: Array.isArray(s.tags) ? s.tags : [],
      favorite: s.favorite || false,
      pinned: s.pinned || false,
      notes: s.notes || '',
    }));
  }

  throw new Error('Invalid import format');
}
