// ============================================================
// DevSnippets AI - Type Definitions
// ============================================================

export interface Snippet {
  id: string;
  title: string;
  code: string;
  language: string;
  tags: string[];
  favorite: boolean;
  pinned: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface SnippetFile {
  id: string;
  name: string;
  path: string;
  type: string;
  size: number;
  snippetId?: string;
  createdAt: string;
}

export interface FileItem {
  name: string;
  path: string;
  isDirectory: boolean;
  size: number;
  modifiedAt: string;
}

export type AIProviderId = 'openrouter' | 'openai' | 'gemini' | 'claude';

export interface AIProvider {
  id: AIProviderId;
  name: string;
  model: string;
  baseUrl: string;
}

export interface AIExplanation {
  explanation: string;
  beginnerSummary: string;
  improvements: string[];
  potentialBugs: string[];
  bestPractices: string[];
}

export interface AIState {
  loading: boolean;
  error: string | null;
  result: AIExplanation | null;
}

export interface AppStatistics {
  totalSnippets: number;
  totalFavorites: number;
  totalLanguages: number;
  totalFiles: number;
}

export interface ExportFormat {
  extension: '.txt' | '.js' | '.ts' | '.json' | '.py' | '.java' | '.cpp' | '.go' | '.rs';
  mimeType: string;
}

export type ThemeMode = 'dark' | 'light';

export interface Theme {
  primary: string;
  background: string;
  surface: string;
  card: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  error: string;
  warning: string;
}

export const LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'React',
  'React Native',
  'Python',
  'Java',
  'C++',
  'Go',
  'Rust',
  'Swift',
  'Kotlin',
  'HTML',
  'CSS',
  'SQL',
  'Shell',
  'Other',
] as const;

export type Language = (typeof LANGUAGES)[number];
