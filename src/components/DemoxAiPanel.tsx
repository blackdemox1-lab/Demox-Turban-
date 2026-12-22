import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Play,
  RotateCcw,
  SendHorizontal,
  Square,
  Terminal,
  X,
} from 'lucide-react';
import {
  AiChatMessage,
  DEMOX_AI_LIMITS,
  getStarterPrompts,
  parseAiContentBlocks,
  parseSseBuffer,
  sanitizeConversationForRequest,
} from '../utils/demoxAi';

import { LessonContextInfo } from '../data/courseTypes';

interface DemoxAiPanelProps {
  open: boolean;
  onClose: () => void;
  activeLanguageId: string;
  activeLanguageName: string;
  lessonContext?: LessonContextInfo | null;
  onTryCodeInEditor: (language: string, code: string) => void;
}

function renderInlineFormatting(line: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = tokenRegex.exec(line);
  let idx = 0;

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      parts.push(
        <code
          key={`${keyPrefix}-code-${idx}`}
          className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-mono text-[0.88em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-emerald-200">
          {token.slice(2, -2)}
        </strong>
      );
    } else {
      parts.push(token);
    }
    lastIndex = match.index + token.length;
    idx += 1;
    match = tokenRegex.exec(line);
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function renderProseBlock(text: string, blockKey: string): React.ReactNode {
  const lines = text.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyIdx: number) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul key={`${blockKey}-ul-${keyIdx}`} className="space-y-1.5 pl-1">
        {listItems.map((item, i) => (
          <li key={`${blockKey}-li-${keyIdx}-${i}`} className="flex items-start gap-2">
            <span className="text-emerald-400 shrink-0 select-none">&gt;</span>
            <span className="leading-relaxed">
              {renderInlineFormatting(item, `${blockKey}-li-${keyIdx}-${i}`)}
            </span>
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(idx);
      return;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      listItems.push(trimmed.slice(2).trim());
      return;
    }

    flushList(idx);

    if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
      const headingText = trimmed.replace(/^#{2,3}\s+/, '');
      elements.push(
        <h4
          key={`${blockKey}-h-${idx}`}
          className="text-xs uppercase tracking-wider font-semibold text-cyan-300 pt-1"
        >
          // {renderInlineFormatting(headingText, `${blockKey}-h-${idx}`)}
        </h4>
      );
    } else {
      elements.push(
        <p key={`${blockKey}-p-${idx}`} className="leading-relaxed">
          {renderInlineFormatting(trimmed, `${blockKey}-p-${idx}`)}
        </p>
      );
    }
  });

  flushList(lines.length);
  return <div className="space-y-2">{elements}</div>;
}

export const DemoxAiPanel: React.FC<DemoxAiPanelProps> = ({
  open,
  onClose,
  activeLanguageId,
  activeLanguageName,
  lessonContext,
  onTryCodeInEditor,
}) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lastLatencyMs, setLastLatencyMs] = useState<number | null>(null);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        abortRef.current?.abort();
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', handleEsc);
      window.clearTimeout(timer);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    bottomRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' });
  }, [messages, streaming, error, open]);

  if (!open) return null;

  const starterCommands = getStarterPrompts(activeLanguageName);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStreaming(false);
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, DEMOX_AI_LIMITS.MAX_MESSAGE_LENGTH);
    if (!trimmed || streaming) return;

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    };
    const aiMsgId = `ai-${Date.now() + 1}`;
    const placeholderAi: AiChatMessage = {
      id: aiMsgId,
      role: 'assistant',
      content: '',
      createdAt: Date.now() + 1,
    };

    const requestHistory = sanitizeConversationForRequest([...messages, userMsg]);
    setMessages((prev) => [...prev, userMsg, placeholderAi]);
    setDraft('');
    setError(null);
    setStreaming(true);

    const startedAt = performance.now();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/demox-ai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'text/event-stream',
        },
        body: JSON.stringify({
          messages: requestHistory,
          activeLanguage: activeLanguageId,
          lessonContext: lessonContext
            ? {
                chapterNumber: lessonContext.chapterNumber,
                chapterTitle: lessonContext.chapterTitle,
                lessonId: lessonContext.lessonId,
                lessonTitle: lessonContext.lessonTitle,
              }
            : undefined,
          stream: true,
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok) {
        const errPayload = (await response.json().catch(() => ({}))) as { error?: string };
        setMessages((prev) => prev.filter((m) => m.id !== aiMsgId));
        setError(errPayload.error || 'DEMOX AI request failed. Please retry.');
        return;
      }

      if (contentType.includes('text/event-stream') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let streamError: string | null = null;
        let firstTokenRecorded = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const parsed = parseSseBuffer(buffer);
          buffer = parsed.remainder;

          for (const ev of parsed.events) {
            if (ev.error) {
              streamError = ev.error;
              break;
            }
            if (ev.delta) {
              if (!firstTokenRecorded) {
                firstTokenRecorded = true;
                setLastLatencyMs(Math.round(performance.now() - startedAt));
              }
              accumulated += ev.delta;
              const snapshot = accumulated;
              setMessages((prev) =>
                prev.map((m) => (m.id === aiMsgId ? { ...m, content: snapshot } : m))
              );
            }
          }
          if (streamError) break;
        }

        if (streamError) {
          setError(streamError);
          if (!accumulated) {
            setMessages((prev) => prev.filter((m) => m.id !== aiMsgId));
          }
        } else if (!accumulated.trim()) {
          setMessages((prev) => prev.filter((m) => m.id !== aiMsgId));
          setError('DEMOX AI returned an empty response. Try again.');
        }
      } else {
        const payload = (await response.json().catch(() => ({}))) as {
          reply?: string;
          error?: string;
        };
        if (!payload.reply) {
          setMessages((prev) => prev.filter((m) => m.id !== aiMsgId));
          setError(payload.error || 'DEMOX AI returned an empty response.');
          return;
        }
        setLastLatencyMs(Math.round(performance.now() - startedAt));
        setMessages((prev) =>
          prev.map((m) => (m.id === aiMsgId ? { ...m, content: payload.reply || '' } : m))
        );
      }
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') {
        setMessages((prev) => prev.filter((m) => m.id !== aiMsgId || m.content.trim().length > 0));
      } else {
        setMessages((prev) => prev.filter((m) => m.id !== aiMsgId));
        setError('Connection to DEMOX AI dropped. Please check your network and retry.');
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStreaming(false);
    }
  };

  const handleCopyCode = async (codeId: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(codeId);
      window.setTimeout(() => setCopiedId((prev) => (prev === codeId ? null : prev)), 1600);
    } catch {
      // Clipboard may be restricted in sandboxed frames
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(draft);
    }
  };

  const handleReset = () => {
    stopStreaming();
    setMessages([]);
    setError(null);
    setDraft('');
    setLastLatencyMs(null);
    inputRef.current?.focus();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demox-ai-title"
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label="Close DEMOX AI"
        onClick={() => {
          stopStreaming();
          onClose();
        }}
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm cursor-pointer"
      />

      {/* Hacker AI Terminal Drawer */}
      <aside className="relative z-10 w-full max-w-xl h-full flex flex-col bg-[#050B08]/95 backdrop-blur-2xl border-l border-emerald-500/35 shadow-[0_0_60px_-15px_rgba(16,185,129,0.35)] text-emerald-50 font-mono">
        {/* Terminal top bar */}
        <div className="px-4 py-3 bg-[#08120D] border-b border-emerald-500/25 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  id="demox-ai-title"
                  className="text-sm font-bold tracking-wider text-emerald-300 truncate"
                >
                  DEMOX AI
                </h2>
                <span className="text-[10px] px-1.5 py-0.5 rounded border border-emerald-500/35 bg-emerald-500/10 text-emerald-300 uppercase tracking-wider shrink-0">
                  {streaming ? 'STREAM' : lastLatencyMs ? `${lastLatencyMs}ms` : 'FAST'}
                </span>
              </div>
              <p className="text-[11px] text-emerald-400/75 truncate">
                {lessonContext
                  ? `${lessonContext.languageName} · Ch ${lessonContext.chapterNumber}: ${lessonContext.chapterTitle} · ${lessonContext.lessonTitle}`
                  : `root@demox-ai :: target=${activeLanguageId}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                title="Clear terminal"
                aria-label="Clear terminal"
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] text-emerald-300/80 hover:text-emerald-200 hover:bg-emerald-500/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">CLEAR</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                stopStreaming();
                onClose();
              }}
              aria-label="Close DEMOX AI panel"
              className="inline-flex items-center justify-center w-8 h-8 rounded text-emerald-300/80 hover:text-emerald-100 hover:bg-emerald-500/15 transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Terminal stream viewport */}
        <div className="flex-1 overflow-y-auto code-scroll px-4 py-4 space-y-4">
          {messages.length === 0 ? (
            <div className="space-y-5">
              <div className="rounded-lg border border-emerald-500/25 bg-[#09150F] p-4 space-y-2">
                <p className="text-xs text-cyan-300 tracking-wide">
                  [DEMOX_AI v2.0 :: FAST STREAM ONLINE]
                </p>
                <p className="text-xs sm:text-[13px] text-emerald-100/90 leading-relaxed">
                  {lessonContext
                    ? `Context locked to ${lessonContext.languageName} — Chapter ${lessonContext.chapterNumber} (${lessonContext.chapterTitle}) → ${lessonContext.lessonTitle}. Ask anything about this lesson or click RUN on any snippet to test it live.`
                    : `Type any coding question, paste an error, or trigger a quick command below. Answers stream live and every snippet loads straight into the ${activeLanguageName} editor.`}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-widest text-emerald-400/70">
                  // quick commands [{activeLanguageName}]
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {starterCommands.map((item) => (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => void sendMessage(item.prompt)}
                      className="w-full text-left px-3 py-2.5 rounded-lg border border-emerald-500/25 bg-[#09150F]/80 hover:bg-emerald-500/12 hover:border-emerald-400/50 transition-colors cursor-pointer flex items-center gap-3"
                    >
                      <span className="text-xs font-bold text-cyan-300 shrink-0 w-16">
                        {item.cmd}
                      </span>
                      <span className="text-xs text-emerald-100/85 truncate">
                        {item.prompt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg, mIdx) => {
              const isLast = mIdx === messages.length - 1;
              if (msg.role === 'user') {
                return (
                  <div
                    key={msg.id}
                    className="rounded-lg border border-cyan-500/30 bg-cyan-500/8 px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed break-words"
                  >
                    <p className="text-[11px] font-semibold text-cyan-300 mb-1">
                      learner@demox:~$
                    </p>
                    <p className="text-cyan-50 whitespace-pre-wrap">{msg.content}</p>
                  </div>
                );
              }

              const blocks = parseAiContentBlocks(msg.content);
              return (
                <div
                  key={msg.id}
                  className="rounded-lg border border-emerald-500/25 bg-[#09150F] px-3.5 py-3 text-xs sm:text-[13px] text-emerald-50/95 space-y-3"
                >
                  <div className="flex items-center justify-between text-[11px] text-emerald-400">
                    <span className="font-semibold">demox@ai:~$</span>
                    {streaming && isLast && (
                      <span className="text-cyan-300 animate-pulse">receiving...</span>
                    )}
                  </div>

                  {blocks.length === 0 && streaming && isLast ? (
                    <p className="text-emerald-300/80">
                      connecting<span className="inline-block ml-1 animate-pulse">▋</span>
                    </p>
                  ) : (
                    blocks.map((block, bIdx) => {
                      if (block.type === 'text') {
                        return (
                          <div key={`${msg.id}-t-${bIdx}`}>
                            {renderProseBlock(block.text, `${msg.id}-t-${bIdx}`)}
                          </div>
                        );
                      }

                      const codeId = `${msg.id}-c-${bIdx}`;
                      const isCopied = copiedId === codeId;
                      return (
                        <div
                          key={codeId}
                          className="rounded-md overflow-hidden bg-[#020504] border border-emerald-500/30"
                        >
                          <div className="flex items-center justify-between gap-2 px-3 py-1.5 bg-emerald-500/10 border-b border-emerald-500/25">
                            <span className="text-[10px] uppercase tracking-widest text-cyan-300">
                              {block.language}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => void handleCopyCode(codeId, block.code)}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-400" />
                                    OK
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    COPY
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onTryCodeInEditor(block.language, block.code);
                                  onClose();
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide text-[#041009] bg-emerald-400 hover:bg-emerald-300 transition-colors cursor-pointer"
                              >
                                <Play className="w-3 h-3" />
                                RUN
                              </button>
                            </div>
                          </div>
                          <pre className="p-3 overflow-x-auto code-scroll text-xs leading-relaxed text-emerald-200 whitespace-pre-wrap break-words">
                            <code>{block.code}</code>
                          </pre>
                        </div>
                      );
                    })
                  )}

                  {streaming && isLast && msg.content.length > 0 && (
                    <span className="inline-block text-emerald-400 animate-pulse" aria-hidden="true">
                      ▋
                    </span>
                  )}
                </div>
              );
            })
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-xs text-red-200 flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Terminal input composer */}
        <form
          onSubmit={handleFormSubmit}
          className="px-4 pt-3 pb-4 bg-[#08120D] border-t border-emerald-500/25 shrink-0"
        >
          <div className="flex items-end gap-2 rounded-lg border border-emerald-500/35 bg-[#030806] p-2 focus-within:border-emerald-400 focus-within:ring-1 focus-within:ring-emerald-400/50">
            <span className="text-emerald-400 text-xs font-bold pb-1.5 pl-1 select-none shrink-0">
              $
            </span>
            <textarea
              ref={inputRef}
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={DEMOX_AI_LIMITS.MAX_MESSAGE_LENGTH}
              placeholder={`Ask DEMOX AI about ${activeLanguageName}...`}
              aria-label="Message DEMOX AI"
              disabled={streaming}
              className="flex-1 resize-none bg-transparent text-xs sm:text-[13px] text-emerald-50 placeholder:text-emerald-400/45 px-1 py-1 focus:outline-none code-scroll"
            />
            {streaming ? (
              <button
                type="button"
                onClick={stopStreaming}
                aria-label="Stop streaming"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-red-500/20 border border-red-400/40 text-red-300 hover:bg-red-500/30 transition-colors shrink-0 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={draft.trim().length === 0}
                aria-label="Send message to DEMOX AI"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-emerald-400 hover:bg-emerald-300 disabled:opacity-35 disabled:cursor-not-allowed text-[#041009] transition-colors shrink-0 cursor-pointer"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-emerald-400/60">
            <span>ENTER: send · SHIFT+ENTER: newline</span>
            <span>ESC: close · stateless</span>
          </div>
        </form>
      </aside>
    </div>
  );
};
