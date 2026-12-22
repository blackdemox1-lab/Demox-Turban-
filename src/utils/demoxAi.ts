// Pure helpers for DEMOX AI chat validation, safe block parsing, and Live Editor integration.

export type AiRole = 'user' | 'assistant';

export interface AiChatMessage {
  id: string;
  role: AiRole;
  content: string;
  createdAt: number;
}

export type ParsedBlock =
  | { type: 'text'; text: string }
  | { type: 'code'; language: string; code: string };

export const DEMOX_AI_LIMITS = {
  MAX_MESSAGES: 16,
  MAX_MESSAGE_LENGTH: 4000,
  MAX_CODE_CONTEXT_LENGTH: 6000,
} as const;

const FENCE_REGEX = /```([a-zA-Z0-9_+#.-]*)\r?\n([\s\S]*?)```/g;

const LANGUAGE_ALIASES: Record<string, string> = {
  html: 'html',
  htm: 'html',
  xml: 'html',
  svg: 'html',
  css: 'css',
  scss: 'css',
  js: 'javascript',
  javascript: 'javascript',
  jsx: 'javascript',
  mjs: 'javascript',
  ts: 'typescript',
  typescript: 'typescript',
  tsx: 'typescript',
  py: 'python',
  python: 'python',
  sql: 'sql',
  sqlite: 'sql',
  postgres: 'sql',
  postgresql: 'sql',
  java: 'java',
  c: 'c',
  cpp: 'cpp',
  'c++': 'cpp',
  cc: 'cpp',
  cs: 'csharp',
  csharp: 'csharp',
  'c#': 'csharp',
  go: 'go',
  golang: 'go',
  rs: 'rust',
  rust: 'rust',
  php: 'php',
};

export function normalizeCodeLanguage(raw: string): string {
  const cleaned = raw.trim().toLowerCase();
  return LANGUAGE_ALIASES[cleaned] ?? cleaned;
}

export function isWebEditorLanguage(lang: string): lang is 'html' | 'css' | 'javascript' {
  const normalized = normalizeCodeLanguage(lang);
  return normalized === 'html' || normalized === 'css' || normalized === 'javascript';
}

export function parseAiContentBlocks(content: string): ParsedBlock[] {
  if (!content) return [];
  const blocks: ParsedBlock[] = [];
  let lastIndex = 0;

  FENCE_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null = FENCE_REGEX.exec(content);
  while (match !== null) {
    if (match.index > lastIndex) {
      const textChunk = content.slice(lastIndex, match.index).trim();
      if (textChunk) {
        blocks.push({ type: 'text', text: textChunk });
      }
    }

    const rawLang = (match[1] || '').trim();
    const code = (match[2] || '').replace(/\r?\n$/, '');
    if (code.trim().length > 0) {
      blocks.push({
        type: 'code',
        language: normalizeCodeLanguage(rawLang) || 'text',
        code,
      });
    }

    lastIndex = match.index + match[0].length;
    match = FENCE_REGEX.exec(content);
  }

  if (lastIndex < content.length) {
    const trailing = content.slice(lastIndex).trim();
    if (trailing) {
      blocks.push({ type: 'text', text: trailing });
    }
  }

  if (blocks.length === 0 && content.trim()) {
    blocks.push({ type: 'text', text: content.trim() });
  }

  return blocks;
}

export function sanitizeConversationForRequest(
  messages: Array<{ role: AiRole; content: string }>
): Array<{ role: AiRole; content: string }> {
  return messages
    .filter(
      (msg) =>
        (msg.role === 'user' || msg.role === 'assistant') &&
        typeof msg.content === 'string' &&
        msg.content.trim().length > 0
    )
    .slice(-DEMOX_AI_LIMITS.MAX_MESSAGES)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, DEMOX_AI_LIMITS.MAX_MESSAGE_LENGTH),
    }));
}

export function buildEditorPayloadFromSnippet(
  language: string,
  code: string,
  supportedSandboxIds: readonly string[],
  fallbackLanguageId = 'html'
):
  | { mode: 'web'; html?: string; css?: string; js?: string }
  | { mode: 'sandbox'; languageId: string; sandboxCode: string } {
  const normalized = normalizeCodeLanguage(language);
  const resolved = normalized && normalized !== 'text' ? normalized : normalizeCodeLanguage(fallbackLanguageId);

  if (resolved === 'html') {
    return {
      mode: 'web',
      html: code,
      css: 'body {\n  font-family: system-ui, -apple-system, sans-serif;\n  padding: 24px;\n  line-height: 1.5;\n  color: #1d1d1f;\n}\n',
      js: '',
    };
  }
  if (resolved === 'css') {
    return { mode: 'web', css: code, js: '' };
  }
  if (resolved === 'javascript') {
    return { mode: 'web', js: code };
  }

  const sandboxId = supportedSandboxIds.includes(resolved)
    ? resolved
    : supportedSandboxIds.includes(fallbackLanguageId)
      ? fallbackLanguageId
      : supportedSandboxIds[0] || 'python';

  return {
    mode: 'sandbox',
    languageId: sandboxId,
    sandboxCode: code,
  };
}

export function getStarterPrompts(languageName: string): Array<{ cmd: string; prompt: string }> {
  const lang = languageName.trim() || 'HTML';
  return [
    { cmd: '/basics', prompt: `Explain ${lang} core concepts in 5 fast bullet points` },
    { cmd: '/example', prompt: `Give me a short runnable ${lang} example` },
    { cmd: '/bugs', prompt: `List 3 common mistakes beginners hit in ${lang}` },
    { cmd: '/quiz', prompt: `Give me 1 quick ${lang} coding quiz question` },
  ];
}

export interface ParsedSseEvent {
  delta?: string;
  done?: boolean;
  error?: string;
}

export function parseSseBuffer(rawBuffer: string): {
  events: ParsedSseEvent[];
  remainder: string;
} {
  const normalized = rawBuffer.replace(/\r\n/g, '\n');
  const frames = normalized.split('\n\n');
  const remainder = frames.pop() ?? '';
  const events: ParsedSseEvent[] = [];

  for (const frame of frames) {
    const line = frame
      .split('\n')
      .find((entry) => entry.startsWith('data:'));
    if (!line) continue;
    const jsonPart = line.slice(5).trim();
    if (!jsonPart) continue;
    try {
      const parsed = JSON.parse(jsonPart) as ParsedSseEvent;
      if (parsed && typeof parsed === 'object') {
        events.push(parsed);
      }
    } catch {
      // Ignore malformed partial frame
    }
  }

  return { events, remainder };
}
