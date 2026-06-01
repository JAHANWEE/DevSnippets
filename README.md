# DevSnippets AI

DevSnippets AI is a local-first mobile app for saving, organizing, and reviewing reusable code snippets. It is built with Expo SDK 55, React Native, Expo Router, SQLite, and Zustand.

The core snippet library works offline and does not require an account. AI explanations are optional and use an API key stored on the device.

Demo video : https://x.com/jaaaani404/status/2061263200998576516?s=20

## Features

- Create, edit, duplicate, pin, star, and delete code snippets.
- Organize snippets by language, tags, and notes.
- Search snippets by title, code, language, or tags.
- Browse recent snippets and view language statistics.
- Attach screenshots or documents to a snippet.
- Export a snippet as a code file or JSON.
- Export and import the full snippet library as JSON.
- Browse app-managed files with the built-in Explorer.
- Switch between light and dark themes.
- Detect offline status and show an in-app banner.
- Request optional AI explanations, beginner summaries, improvement ideas, potential bugs, and best practices.

On a fresh install, the app seeds a small set of example snippets so the interface is immediately usable.

## AI Providers

AI is optional. Open **Settings**, choose a provider, paste an API key, and save it. Keys are stored with `expo-secure-store`, not in the repository.

| Provider | Model configured in the app |
| --- | --- |
| OpenRouter | `openrouter/free` |
| OpenAI | `gpt-4o-mini` |
| Google Gemini | `gemini-1.5-flash` |
| Anthropic Claude | `claude-3-haiku-20240307` |

OpenRouter keys start with `sk-or-`. The app detects that prefix automatically and routes the request through OpenRouter even if the key was previously saved under the OpenAI option.

AI requests are sent directly from the device to the selected provider. This is suitable for a personal local-first app. For a distributed production app, route AI calls through a backend so provider keys and usage policies can be managed centrally.

## Tech Stack

- [Expo SDK 55](https://docs.expo.dev/versions/v55.0.0/)
- React Native 0.83 and React 19.2
- [Expo Router](https://docs.expo.dev/versions/v55.0.0/sdk/router/) for file-based navigation
- [Expo SQLite](https://docs.expo.dev/versions/v55.0.0/sdk/sqlite/) for local snippet metadata
- [Expo FileSystem](https://docs.expo.dev/versions/v55.0.0/sdk/filesystem/) for exported files, attachments, and storage reporting
- [Expo SecureStore](https://docs.expo.dev/versions/v55.0.0/sdk/securestore/) for AI API keys
- Zustand for application state
- TypeScript with strict mode enabled

## Getting Started

Expo SDK 55 requires Node.js `20.19.x` or newer.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npm start
   ```

3. Open the app using Expo Go, an Android emulator, an iOS simulator, or the web target shown by the Expo CLI.

Platform-specific shortcuts:

```bash
npm run android
npm run ios
npm run web
```

Run lint checks:

```bash
npm run lint
```

Run a TypeScript check:

```bash
npx tsc --noEmit
```

## App Navigation

The root stack is defined in `src/app/_layout.tsx`.

| Route | Purpose |
| --- | --- |
| `/` | Animated splash screen and onboarding redirect |
| `/onboarding` | First-run walkthrough |
| `/(tabs)` | Main five-tab workspace |
| `/create` | Create a snippet |
| `/snippet/[id]` | View, edit, share, export, attach files, or request an AI explanation |
| `/ai-explain` | AI-generated code review |
| `/import` | Preview and import a JSON backup |
| `/stats` | Snippet totals and language distribution |
| `/file-viewer` | Read and copy text files from the Explorer |

The main tabs are:

- **Home**: recent snippets, search, and summary statistics.
- **Snippets**: complete library with search and language filters.
- **Starred**: favorite snippets.
- **Files**: app-managed file Explorer.
- **Settings**: theme, AI keys, JSON import/export, storage usage, and app version.

## Data Storage

DevSnippets AI keeps its primary data on the device:

- `devsnippets.db`: SQLite database containing `snippets` and `files` tables.
- `snippets/`: exported code files and JSON exports.
- `files/`: files shown by the Explorer.
- `attachments/`: screenshots and documents attached to snippets.
- `backups/`: reserved directory for generated backups.
- AsyncStorage: theme, onboarding state, recent snippet IDs, default language, and selected AI provider.
- SecureStore: provider API keys.

The SQLite schema and indexes are created automatically when the app starts. WAL mode and foreign keys are enabled in `src/database/connection.ts`.

## Project Structure

```text
.
├── assets/                  # App icons, splash artwork, onboarding images, language icons
├── scripts/                 # Utility scripts inherited from the Expo project
├── src/
│   ├── app/                 # Expo Router screens and route layouts
│   │   ├── (tabs)/          # Home, Snippets, Starred, Files, and Settings tabs
│   │   └── snippet/         # Dynamic snippet detail route
│   ├── components/          # Reusable feature components
│   │   └── ui/              # Buttons, inputs, cards, badges, skeletons, and banners
│   ├── constants/           # Theme tokens, storage keys, and file extension mappings
│   ├── database/            # SQLite connection, schema, seed data, and query modules
│   ├── hooks/               # Theme, haptics, network status, and drawer hooks
│   ├── services/            # AI, SecureStore, filesystem, attachments, import, and export
│   ├── store/               # Zustand stores for app, snippets, and files
│   ├── types/               # Shared TypeScript interfaces and union types
│   └── utils/               # General formatting and collection helpers
├── app.json                 # Expo app configuration and native plugin registration
├── metro.config.js          # Metro bundler configuration
├── tsconfig.json            # Strict TypeScript configuration and @/* path alias
└── package.json             # Dependencies and npm scripts
```

## Architecture

The code is split into four main layers:

1. **Screens and components** render the interface and invoke store actions.
2. **Zustand stores** coordinate loading state and refresh UI data after mutations.
3. **Database and service modules** own persistence, filesystem operations, exports, attachments, and provider-specific AI requests.
4. **Expo APIs** provide SQLite, SecureStore, filesystem, sharing, clipboard, document picking, image picking, and haptic feedback.

Snippet operations follow this path:

```text
Screen -> Zustand store -> SQLite query module -> devsnippets.db
```

AI explanations follow this path:

```text
Snippet detail -> App store -> AI provider service -> Selected provider API
```

## Import Format

The import screen accepts a JSON object with a `snippets` array:

```json
{
  "snippets": [
    {
      "title": "Fetch helper",
      "code": "async function fetchData() {}",
      "language": "JavaScript",
      "tags": ["fetch", "async"],
      "favorite": false,
      "pinned": false,
      "notes": "Example snippet"
    }
  ]
}
```

Missing optional fields receive sensible defaults during import.

## Development Notes

- Use the `@/*` alias for imports from `src/`.
- Keep database access in `src/database/` rather than querying SQLite from screens.
- Keep device APIs and provider integrations in `src/services/`.
- Add shared UI primitives under `src/components/ui/`.
- Use `npx expo install <package>` for Expo SDK packages so versions remain compatible with SDK 55.

## Current Scope

- Snippets and files are local to one device. There is no cloud sync or account system.
- AI explanations require network access and a valid provider key.
- Full-library export creates a JSON file in app storage. Import can read a backup file selected from the device or pasted JSON content.
- Attachments are stored locally and linked to snippets through the SQLite `files` table.
