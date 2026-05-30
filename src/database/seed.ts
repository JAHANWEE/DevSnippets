// ============================================================
// DevSnippets AI - Sample Data Seeding
// ============================================================

import { createSnippet, getAllSnippets } from './snippets';

const SAMPLE_SNIPPETS = [
  {
    title: 'React useState Hook',
    code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`,
    language: 'React',
    tags: ['hooks', 'state', 'beginner'],
    favorite: true,
    pinned: true,
    notes: 'Basic useState example for managing component state.',
  },
  {
    title: 'Async/Await Fetch',
    code: `async function fetchData(url: string) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch failed:', error);
    throw error;
  }
}`,
    language: 'TypeScript',
    tags: ['async', 'fetch', 'error-handling'],
    favorite: false,
    pinned: false,
    notes: 'Type-safe fetch wrapper with error handling.',
  },
  {
    title: 'Python List Comprehension',
    code: `# Basic list comprehension
squares = [x**2 for x in range(10)]

# With condition
evens = [x for x in range(20) if x % 2 == 0]

# Nested comprehension
matrix = [[i*j for j in range(5)] for i in range(5)]

# Dictionary comprehension
word_lengths = {word: len(word) for word in ['hello', 'world', 'python']}`,
    language: 'Python',
    tags: ['comprehension', 'lists', 'pythonic'],
    favorite: true,
    pinned: false,
    notes: 'Various list and dictionary comprehension patterns.',
  },
  {
    title: 'Zustand Store Pattern',
    code: `import { create } from 'zustand';

interface BearState {
  bears: number;
  increase: (by: number) => void;
  reset: () => void;
}

const useBearStore = create<BearState>((set) => ({
  bears: 0,
  increase: (by) => set((state) => ({ bears: state.bears + by })),
  reset: () => set({ bears: 0 }),
}));

export default useBearStore;`,
    language: 'TypeScript',
    tags: ['zustand', 'state-management', 'react'],
    favorite: false,
    pinned: false,
    notes: 'Simple Zustand store with typed state and actions.',
  },
  {
    title: 'Go HTTP Server',
    code: `package main

import (
    "encoding/json"
    "fmt"
    "log"
    "net/http"
)

type Response struct {
    Message string \`json:"message"\`
    Status  int    \`json:"status"\`
}

func handler(w http.ResponseWriter, r *http.Request) {
    resp := Response{
        Message: "Hello, World!",
        Status:  200,
    }
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(resp)
}

func main() {
    http.HandleFunc("/", handler)
    fmt.Println("Server starting on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}`,
    language: 'Go',
    tags: ['http', 'server', 'json'],
    favorite: false,
    pinned: false,
    notes: 'Basic Go HTTP server with JSON response.',
  },
];

export async function seedDatabase(): Promise<void> {
  const existing = await getAllSnippets();
  if (existing.length > 0) return; // Don't seed if data exists

  for (const snippet of SAMPLE_SNIPPETS) {
    await createSnippet(snippet);
  }
}
