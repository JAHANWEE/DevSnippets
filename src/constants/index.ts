// ============================================================
// DevSnippets AI - Constants
// ============================================================

export * from './theme';

export const APP_NAME = 'DevSnippets';
export const APP_VERSION = '1.0.0';

export const STORAGE_KEYS = {
  THEME_MODE: 'theme_mode',
  ONBOARDING_COMPLETE: 'onboarding_complete',
  RECENT_SNIPPETS: 'recent_snippets',
  DEFAULT_LANGUAGE: 'default_language',
  AI_PROVIDER: 'ai_provider',
} as const;

export const SECURE_KEYS = {
  OPENROUTER_API_KEY: 'openrouter_api_key',
  OPENAI_API_KEY: 'openai_api_key',
  GEMINI_API_KEY: 'gemini_api_key',
  CLAUDE_API_KEY: 'claude_api_key',
} as const;

export const FILE_EXTENSIONS: Record<string, string> = {
  JavaScript: '.js',
  TypeScript: '.ts',
  React: '.jsx',
  'React Native': '.tsx',
  Python: '.py',
  Java: '.java',
  'C++': '.cpp',
  Go: '.go',
  Rust: '.rs',
  Swift: '.swift',
  Kotlin: '.kt',
  HTML: '.html',
  CSS: '.css',
  SQL: '.sql',
  Shell: '.sh',
  Other: '.txt',
};

export const SNIPPET_DIRECTORY = 'snippets';
export const FILES_DIRECTORY = 'files';
export const BACKUP_DIRECTORY = 'backups';
