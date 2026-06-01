// ============================================================
// DevSnippets AI - AI Provider Abstraction Layer
// ============================================================

import { AIExplanation, AIProvider } from '@/types';
import { getAPIKey } from './secure-store';

const PROVIDERS: Record<string, AIProvider> = {
  openrouter: {
    id: 'openrouter',
    name: 'OpenRouter',
    model: 'openrouter/free',
    baseUrl: 'https://openrouter.ai/api/v1/chat/completions',
  },
  openai: {
    id: 'openai',
    name: 'OpenAI',
    model: 'gpt-4o-mini',
    baseUrl: 'https://api.openai.com/v1/chat/completions',
  },
  gemini: {
    id: 'gemini',
    name: 'Google Gemini',
    model: 'gemini-1.5-flash',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
  },
  claude: {
    id: 'claude',
    name: 'Anthropic Claude',
    model: 'claude-3-haiku-20240307',
    baseUrl: 'https://api.anthropic.com/v1/messages',
  },
};

const SYSTEM_PROMPT = `You are a code analysis assistant. Analyze the provided code snippet and return a JSON response with the following structure:
{
  "explanation": "A detailed explanation of what the code does",
  "beginnerSummary": "A simple explanation suitable for beginners",
  "improvements": ["Array of improvement suggestions"],
  "potentialBugs": ["Array of potential bugs or issues"],
  "bestPractices": ["Array of best practices related to this code"]
}
Only return valid JSON. No markdown, no code blocks, just the JSON object.`;

export function getAvailableProviders(): AIProvider[] {
  return Object.values(PROVIDERS);
}

export function getProvider(id: string): AIProvider | undefined {
  return PROVIDERS[id];
}

export async function explainCode(
  code: string,
  language: string,
  providerId: string
): Promise<AIExplanation> {
  const provider = PROVIDERS[providerId];
  if (!provider) throw new Error(`Unknown provider: ${providerId}`);

  const apiKey = await getAPIKey(provider.id);
  if (!apiKey) throw new Error(`No API key configured for ${provider.name}`);

  const userMessage = `Analyze this ${language} code:\n\n${code}`;

  switch (provider.id) {
    case 'openrouter':
      return callOpenRouter(apiKey, userMessage, provider.model);
    case 'openai':
      if (isOpenRouterKey(apiKey)) {
        return callOpenRouter(apiKey, userMessage, PROVIDERS.openrouter.model);
      }
      return callOpenAI(apiKey, userMessage);
    case 'gemini':
      return callGemini(apiKey, userMessage, provider.model);
    case 'claude':
      return callClaude(apiKey, userMessage);
    default:
      throw new Error(`Unsupported provider: ${provider.id}`);
  }
}

function isOpenRouterKey(apiKey: string): boolean {
  return apiKey.startsWith('sk-or-');
}

async function callOpenRouter(
  apiKey: string,
  message: string,
  model: string
): Promise<AIExplanation> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message },
      ],
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    throw new Error(await getProviderError('OpenRouter', response));
  }

  const data = await response.json();
  return parseAIResponse(data.choices?.[0]?.message?.content);
}

async function callOpenAI(apiKey: string, message: string): Promise<AIExplanation> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message },
      ],
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    throw new Error(await getProviderError('OpenAI', response));
  }

  const data = await response.json();
  const content = data.choices[0]?.message?.content;
  return parseAIResponse(content);
}

async function callGemini(
  apiKey: string,
  message: string,
  model: string
): Promise<AIExplanation> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: `${SYSTEM_PROMPT}\n\n${message}` }],
        },
      ],
      generationConfig: { temperature: 0.3 },
    }),
  });

  if (!response.ok) {
    throw new Error(await getProviderError('Gemini', response));
  }

  const data = await response.json();
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return parseAIResponse(content);
}

async function callClaude(apiKey: string, message: string): Promise<AIExplanation> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-3-haiku-20240307',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: message }],
    }),
  });

  if (!response.ok) {
    throw new Error(await getProviderError('Claude', response));
  }

  const data = await response.json();
  const content = data.content?.[0]?.text;
  return parseAIResponse(content);
}

async function getProviderError(provider: string, response: Response): Promise<string> {
  const rawError = await response.text();
  let detail = rawError;

  try {
    const parsed = JSON.parse(rawError);
    detail = parsed.error?.message || parsed.message || rawError;
  } catch {
    // Preserve non-JSON provider errors.
  }

  if (provider === 'OpenRouter' && response.status === 429) {
    return 'OpenRouter rate limit reached. Free models have request limits; wait briefly and retry.';
  }

  if (provider === 'OpenRouter' && response.status === 402) {
    return 'OpenRouter credits are required for this model. Select a free model or add credits.';
  }

  return `${provider} API error: ${response.status} - ${detail}`;
}

function parseAIResponse(content: string | undefined): AIExplanation {
  if (!content) {
    throw new Error('Empty response from AI provider');
  }

  try {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found in response');

    const parsed = JSON.parse(jsonMatch[0]);

    return {
      explanation: parsed.explanation || 'No explanation provided.',
      beginnerSummary: parsed.beginnerSummary || 'No summary provided.',
      improvements: Array.isArray(parsed.improvements) ? parsed.improvements : [],
      potentialBugs: Array.isArray(parsed.potentialBugs) ? parsed.potentialBugs : [],
      bestPractices: Array.isArray(parsed.bestPractices) ? parsed.bestPractices : [],
    };
  } catch {
    // Fallback: treat the entire response as an explanation
    return {
      explanation: content,
      beginnerSummary: 'Could not parse structured response.',
      improvements: [],
      potentialBugs: [],
      bestPractices: [],
    };
  }
}
