import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

const MODEL_NAME = 'gemini-3.5-flash-lite';
const MAX_MESSAGES = 16;
const MAX_MESSAGE_CHARS = 4000;
const MAX_LANGUAGE_CHARS = 32;
const LANGUAGE_ID_REGEX = /^[a-z0-9_-]+$/;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 24;

const aiClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const requestBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const entry = requestBuckets.get(clientKey);
  if (!entry || now > entry.resetAt) {
    requestBuckets.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    if (requestBuckets.size > 500) {
      for (const [key, val] of requestBuckets.entries()) {
        if (now > val.resetAt) {
          requestBuckets.delete(key);
        }
      }
    }
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

interface IncomingMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface LessonContextPayload {
  chapterNumber: number;
  chapterTitle: string;
  lessonId: string;
  lessonTitle: string;
}

function validateChatRequest(body: unknown): {
  ok: true;
  messages: IncomingMessage[];
  activeLanguage: string;
  lessonContext?: LessonContextPayload;
} | {
  ok: false;
  error: string;
} {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  const record = body as Record<string, unknown>;
  const rawMessages = record.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { ok: false, error: 'Please enter a message for DEMOX AI.' };
  }

  const cleaned: IncomingMessage[] = [];
  for (const item of rawMessages.slice(-MAX_MESSAGES)) {
    if (!item || typeof item !== 'object') continue;
    const msg = item as Record<string, unknown>;
    const role = msg.role === 'assistant' ? 'assistant' : msg.role === 'user' ? 'user' : null;
    const content = typeof msg.content === 'string' ? msg.content.trim().slice(0, MAX_MESSAGE_CHARS) : '';
    if (!role || !content) continue;
    cleaned.push({ role, content });
  }

  if (cleaned.length === 0 || cleaned[cleaned.length - 1].role !== 'user') {
    return { ok: false, error: 'Your last message must be a non-empty question.' };
  }

  const rawLang = typeof record.activeLanguage === 'string'
    ? record.activeLanguage.trim().toLowerCase().slice(0, MAX_LANGUAGE_CHARS)
    : 'html';
  const activeLanguage = LANGUAGE_ID_REGEX.test(rawLang) ? rawLang : 'html';

  let lessonContext: LessonContextPayload | undefined;
  if (record.lessonContext && typeof record.lessonContext === 'object') {
    const lc = record.lessonContext as Record<string, unknown>;
    const chapterNumber = typeof lc.chapterNumber === 'number' && Number.isFinite(lc.chapterNumber)
      ? Math.max(1, Math.min(20, Math.floor(lc.chapterNumber)))
      : 0;
    const chapterTitle = typeof lc.chapterTitle === 'string' ? lc.chapterTitle.trim().slice(0, 120) : '';
    const lessonId = typeof lc.lessonId === 'string' ? lc.lessonId.trim().slice(0, 64) : '';
    const lessonTitle = typeof lc.lessonTitle === 'string' ? lc.lessonTitle.trim().slice(0, 140) : '';
    if (chapterNumber > 0 && chapterTitle && lessonTitle) {
      lessonContext = { chapterNumber, chapterTitle, lessonId, lessonTitle };
    }
  }

  return { ok: true, messages: cleaned, activeLanguage, lessonContext };
}

function buildConversationPrompt(
  messages: IncomingMessage[],
  activeLanguage: string,
  lessonContext?: LessonContextPayload
): string {
  const latest = messages[messages.length - 1].content;
  const prior = messages.slice(0, -1);
  const contextLine = lessonContext
    ? `Learner's active study position: ${activeLanguage} — Chapter ${lessonContext.chapterNumber} (${lessonContext.chapterTitle}) — Lesson: ${lessonContext.lessonTitle}`
    : `Learner's currently selected language: ${activeLanguage}`;

  if (prior.length === 0) {
    return `${contextLine}\n\nQuestion:\n${latest}`;
  }

  const transcript = prior
    .map((msg) => `${msg.role === 'user' ? 'Learner' : 'DEMOX AI'}: ${msg.content}`)
    .join('\n\n');

  return [
    contextLine,
    'Previous conversation:',
    transcript,
    '',
    'Latest learner question:',
    latest,
  ].join('\n');
}

function buildSystemInstruction(
  activeLanguage: string,
  lessonContext?: LessonContextPayload
): string {
  const lessonLine = lessonContext
    ? `Current exact lesson: Chapter ${lessonContext.chapterNumber} (${lessonContext.chapterTitle}) — "${lessonContext.lessonTitle}". Tailor explanations and examples specifically to this topic.`
    : `Current focus language: ${activeLanguage}.`;

  return [
    'You are DEMOX AI, the fast Hacker AI coding assistant inside DEMOX TURBAN (founded by Mbuusi Peter).',
    lessonLine,
    'Response rules:',
    '- Be fast, sharp, direct, and beginner-clear. No filler or long intros.',
    '- Use short bullet points and crisp explanations under ~220 words unless asked for a deep dive.',
    '- Always wrap runnable code in fenced markdown blocks with the exact language tag (```html, ```css, ```javascript, ```typescript, ```python, ```sql, ```java, ```c, ```cpp, ```rust, ```go, ```php).',
    '- Make every snippet self-contained so it runs cleanly in the course Live Editor.',
    '- Never output raw HTML outside code blocks.',
  ].join('\n');
}

function mapGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error);
  const statusMatch =
    typeof error === 'object' && error !== null && 'status' in error
      ? Number((error as { status?: unknown }).status)
      : NaN;

  if (statusMatch === 403 || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'DEMOX AI could not access the model key. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (statusMatch === 429 || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'DEMOX AI is temporarily rate-limited. Please wait a moment and try again.',
    };
  }
  if (statusMatch === 404 || raw.includes('NOT_FOUND')) {
    return {
      status: 404,
      message: 'The configured DEMOX AI model is unavailable right now.',
    };
  }
  return {
    status: 500,
    message: 'DEMOX AI ran into a temporary problem generating a reply. Please try again.',
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, assistant: 'DEMOX AI', mode: 'streaming-fast' });
  });

  app.post('/api/demox-ai', async (req: Request, res: Response) => {
    const clientKey = req.ip || 'anonymous';
    if (!checkRateLimit(clientKey)) {
      res.status(429).json({
        error: 'Too many requests to DEMOX AI. Please wait a minute and try again.',
      });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'DEMOX AI is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const validated = validateChatRequest(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }

    const wantsStream =
      Boolean((req.body as Record<string, unknown>)?.stream) ||
      req.headers.accept?.includes('text/event-stream');

    const prompt = buildConversationPrompt(
      validated.messages,
      validated.activeLanguage,
      validated.lessonContext
    );
    const systemInstruction = buildSystemInstruction(
      validated.activeLanguage,
      validated.lessonContext
    );

    if (wantsStream) {
      let clientClosed = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          clientClosed = true;
        }
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();

      try {
        const stream = await aiClient.interactions.create({
          model: MODEL_NAME,
          input: prompt,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'minimal' },
          stream: true,
          store: false,
        });

        let emitted = 0;
        for await (const event of stream) {
          if (clientClosed) break;
          if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
            emitted += event.delta.text.length;
            res.write(`data: ${JSON.stringify({ delta: event.delta.text })}\n\n`);
          }
        }

        if (!clientClosed && !res.writableEnded) {
          if (emitted === 0) {
            res.write(`data: ${JSON.stringify({ error: 'DEMOX AI returned an empty response. Please try again.' })}\n\n`);
          } else {
            res.write(`data: ${JSON.stringify({ done: true, model: MODEL_NAME })}\n\n`);
          }
        }
      } catch (error) {
        console.error('DEMOX AI stream error:', error instanceof Error ? error.message : String(error));
        if (!clientClosed && !res.writableEnded) {
          const mapped = mapGeminiError(error);
          res.write(`data: ${JSON.stringify({ error: mapped.message })}\n\n`);
        }
      } finally {
        if (!res.writableEnded) {
          res.end();
        }
      }
      return;
    }

    try {
      const interaction = await aiClient.interactions.create({
        model: MODEL_NAME,
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'minimal' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'DEMOX AI returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({
        reply,
        model: MODEL_NAME,
      });
    } catch (error) {
      console.error('DEMOX AI error:', error instanceof Error ? error.message : String(error));
      const mapped = mapGeminiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DEMOX TURBAN server listening on http://localhost:${PORT}`);
  });
}

void startServer();
