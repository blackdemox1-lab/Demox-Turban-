// Pure validation, sanitization, and progress helpers kept synchronized with firebase-blueprint.json

export const FIELD_LIMITS = {
  UID_MAX: 128,
  DISPLAY_NAME_MAX: 80,
  EMAIL_MAX: 160,
  PHOTO_URL_MAX: 500,
  LANGUAGE_ID_MAX: 32,
  COMPLETED_STEPS_MAX: 120,
  BOOKMARKS_MAX: 20,
  SNIPPET_TITLE_MIN: 1,
  SNIPPET_TITLE_MAX: 80,
  CODE_BUFFER_MAX: 20000,
} as const;

export const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
export const LANGUAGE_ID_PATTERN = /^[a-z0-9_-]+$/;

export interface RawSnippetInput {
  title: string;
  mode: 'web' | 'sandbox';
  languageId: string;
  html: string;
  css: string;
  js: string;
  sandboxCode: string;
}

export interface ValidationResult<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export function sanitizeString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function sanitizeLanguageId(value: unknown, fallback = 'html'): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().toLowerCase().slice(0, FIELD_LIMITS.LANGUAGE_ID_MAX);
  return LANGUAGE_ID_PATTERN.test(cleaned) ? cleaned : fallback;
}

export function sanitizeStringList(
  items: unknown,
  maxItems: number,
  maxItemLength = 64
): string[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim().slice(0, maxItemLength);
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
    if (result.length >= maxItems) break;
  }
  return result;
}

export function mergeCompletedSteps(localIds: string[], cloudIds: string[]): string[] {
  return sanitizeStringList([...cloudIds, ...localIds], FIELD_LIMITS.COMPLETED_STEPS_MAX, 64);
}

export function validateSnippetInput(input: RawSnippetInput): ValidationResult<RawSnippetInput> {
  const title = sanitizeString(input.title, FIELD_LIMITS.SNIPPET_TITLE_MAX);
  if (title.length < FIELD_LIMITS.SNIPPET_TITLE_MIN) {
    return { ok: false, error: 'Please enter a short title for your snippet.' };
  }

  const mode = input.mode === 'sandbox' ? 'sandbox' : 'web';
  const languageId = sanitizeLanguageId(input.languageId, mode === 'web' ? 'html' : 'python');

  const html = typeof input.html === 'string' ? input.html : '';
  const css = typeof input.css === 'string' ? input.css : '';
  const js = typeof input.js === 'string' ? input.js : '';
  const sandboxCode = typeof input.sandboxCode === 'string' ? input.sandboxCode : '';

  if (
    html.length > FIELD_LIMITS.CODE_BUFFER_MAX ||
    css.length > FIELD_LIMITS.CODE_BUFFER_MAX ||
    js.length > FIELD_LIMITS.CODE_BUFFER_MAX ||
    sandboxCode.length > FIELD_LIMITS.CODE_BUFFER_MAX
  ) {
    return {
      ok: false,
      error: `Each code buffer must stay under ${FIELD_LIMITS.CODE_BUFFER_MAX.toLocaleString()} characters.`,
    };
  }

  return {
    ok: true,
    data: { title, mode, languageId, html, css, js, sandboxCode },
  };
}

export function makeSafeSnippetId(title: string, nowMs = Date.now()): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  const id = `${slug || 'snippet'}-${nowMs.toString(36)}`;
  return ID_PATTERN.test(id) ? id.slice(0, FIELD_LIMITS.UID_MAX) : `snippet-${nowMs.toString(36)}`;
}

export function computeCompletionStats(completedStepIds: string[], totalSteps: number) {
  const safeTotal = Math.max(1, totalSteps);
  const uniqueDone = sanitizeStringList(completedStepIds, FIELD_LIMITS.COMPLETED_STEPS_MAX, 64).length;
  const clamped = Math.min(uniqueDone, safeTotal);
  return {
    done: clamped,
    total: safeTotal,
    percent: Math.round((clamped / safeTotal) * 100),
  };
}
