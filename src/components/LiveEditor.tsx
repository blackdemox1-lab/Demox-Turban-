import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Columns2,
  Copy,
  Download,
  FolderOpen,
  Maximize2,
  Monitor,
  Moon,
  Play,
  RotateCcw,
  Smartphone,
  Sun,
  Tablet,
  Terminal,
  Trash2,
  X,
} from 'lucide-react';
import {
  LANGUAGES,
  SQL_DATABASE,
  WEB_TEMPLATES,
} from '../data/curriculum';
import {
  buildWebSrcDoc,
  executeSqlQuery,
  simulateLanguageOutput,
} from '../utils/sandboxRunner';
import { SavedSnippet, useAuth } from '../context/AuthContext';

export type EditorMode = 'web' | 'sandbox';
type WebTab = 'html' | 'css' | 'js';
type PreviewWidth = 'desktop' | 'tablet' | 'mobile';
type SplitLayout = 'split' | 'editor' | 'preview';

export interface ExternalEditorLoad {
  key: number;
  mode: EditorMode;
  languageId?: string;
  html?: string;
  css?: string;
  js?: string;
  sandboxCode?: string;
}

interface LiveEditorProps {
  externalLoad: ExternalEditorLoad | null;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

interface ConsoleEntry {
  id: number;
  level: 'log' | 'warn' | 'error';
  text: string;
}

const SANDBOX_LANGUAGES = LANGUAGES.filter((l) => !['html', 'css', 'javascript'].includes(l.id));

export const LiveEditor: React.FC<LiveEditorProps> = ({
  externalLoad,
  darkMode,
  onToggleDarkMode,
}) => {
  const { user, openLoginModal, savedSnippets, snippetsLoading, saveSnippet, removeSnippet } =
    useAuth();

  const [mode, setMode] = useState<EditorMode>('web');
  const [webTab, setWebTab] = useState<WebTab>('html');
  const [templateId, setTemplateId] = useState(WEB_TEMPLATES[0].id);

  const [html, setHtml] = useState(WEB_TEMPLATES[0].html);
  const [css, setCss] = useState(WEB_TEMPLATES[0].css);
  const [js, setJs] = useState(WEB_TEMPLATES[0].js);

  const [autoRun, setAutoRun] = useState(true);
  const [renderedSrcDoc, setRenderedSrcDoc] = useState(() =>
    buildWebSrcDoc(WEB_TEMPLATES[0].html, WEB_TEMPLATES[0].css, WEB_TEMPLATES[0].js)
  );
  const [runCounter, setRunCounter] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [showConsole, setShowConsole] = useState(true);

  const [previewWidth, setPreviewWidth] = useState<PreviewWidth>('desktop');
  const [splitLayout, setSplitLayout] = useState<SplitLayout>('split');
  const [copied, setCopied] = useState(false);

  // Cloud snippets UI state
  const [showSaveBar, setShowSaveBar] = useState(false);
  const [snippetTitle, setSnippetTitle] = useState('');
  const [saveFeedback, setSaveFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [saving, setSaving] = useState(false);
  const [showSnippetsDrawer, setShowSnippetsDrawer] = useState(false);

  // Sandbox mode state
  const [sandboxLangId, setSandboxLangId] = useState('python');
  const [sandboxCode, setSandboxCode] = useState(
    SANDBOX_LANGUAGES.find((l) => l.id === 'python')?.sampleCode || ''
  );

  const logIdRef = useRef(1);
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeSandboxLang = useMemo(
    () => SANDBOX_LANGUAGES.find((l) => l.id === sandboxLangId) || SANDBOX_LANGUAGES[0],
    [sandboxLangId]
  );

  useEffect(() => {
    if (!externalLoad) return;
    setMode(externalLoad.mode);
    if (externalLoad.mode === 'web') {
      const nextHtml = externalLoad.html ?? html;
      const nextCss = externalLoad.css ?? css;
      const nextJs = externalLoad.js ?? js;
      setHtml(nextHtml);
      setCss(nextCss);
      setJs(nextJs);
      setConsoleLogs([]);
      setRenderedSrcDoc(buildWebSrcDoc(nextHtml, nextCss, nextJs));
      setRunCounter((c) => c + 1);
      setWebTab('html');
    } else if (externalLoad.languageId) {
      const found = SANDBOX_LANGUAGES.find((l) => l.id === externalLoad.languageId);
      if (found) {
        setSandboxLangId(found.id);
        setSandboxCode(externalLoad.sandboxCode ?? found.sampleCode);
      }
    }
  }, [externalLoad]);

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (!event.data || event.data.source !== 'demox-turban-preview') return;
      const level =
        event.data.level === 'error' || event.data.level === 'warn' ? event.data.level : 'log';
      setConsoleLogs((prev) => [
        ...prev.slice(-39),
        { id: logIdRef.current++, level, text: String(event.data.text) },
      ]);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  useEffect(() => {
    if (mode !== 'web' || !autoRun) return;
    const timer = window.setTimeout(() => {
      setConsoleLogs([]);
      setRenderedSrcDoc(buildWebSrcDoc(html, css, js));
      setRunCounter((c) => c + 1);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [html, css, js, autoRun, mode]);

  const handleManualRun = () => {
    if (mode === 'web') {
      setConsoleLogs([]);
      setRenderedSrcDoc(buildWebSrcDoc(html, css, js));
      setRunCounter((c) => c + 1);
    }
  };

  const handleTemplateSelect = (id: string) => {
    const tpl = WEB_TEMPLATES.find((t) => t.id === id);
    if (!tpl) return;
    setTemplateId(id);
    setHtml(tpl.html);
    setCss(tpl.css);
    setJs(tpl.js);
    setConsoleLogs([]);
    setRenderedSrcDoc(buildWebSrcDoc(tpl.html, tpl.css, tpl.js));
    setRunCounter((c) => c + 1);
  };

  const handleReset = () => {
    if (mode === 'web') {
      handleTemplateSelect(templateId);
    } else {
      setSandboxCode(activeSandboxLang.sampleCode);
    }
  };

  const activeBuffer =
    mode === 'sandbox'
      ? sandboxCode
      : webTab === 'html'
      ? html
      : webTab === 'css'
      ? css
      : js;

  const setActiveBuffer = (val: string) => {
    if (mode === 'sandbox') {
      setSandboxCode(val);
    } else if (webTab === 'html') {
      setHtml(val);
    } else if (webTab === 'css') {
      setCss(val);
    } else {
      setJs(val);
    }
  };

  const lineCount = Math.max(1, activeBuffer.split('\n').length);

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = activeBuffer.slice(0, start) + '  ' + activeBuffer.slice(end);
      setActiveBuffer(updated);
      requestAnimationFrame(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = start + 2;
          textareaRef.current.selectionEnd = start + 2;
        }
      });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeBuffer);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const content = mode === 'web' ? buildWebSrcDoc(html, css, js) : sandboxCode;
    const filename =
      mode === 'web'
        ? 'demox-turban-preview.html'
        : `demox-turban-sample${activeSandboxLang.extension}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleOpenSaveBar = () => {
    if (!user) {
      openLoginModal('Sign in with Google to save your code snippets to the cloud.');
      return;
    }
    setSaveFeedback(null);
    setSnippetTitle(
      mode === 'web'
        ? WEB_TEMPLATES.find((t) => t.id === templateId)?.name || 'My Web Snippet'
        : `${activeSandboxLang.name} Practice`
    );
    setShowSaveBar((s) => !s);
  };

  const handleConfirmSaveSnippet = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveFeedback(null);
    try {
      const res = await saveSnippet({
        title: snippetTitle,
        mode,
        languageId: mode === 'web' ? 'html' : sandboxLangId,
        html,
        css,
        js,
        sandboxCode,
      });
      if (res.ok) {
        setSaveFeedback({ kind: 'ok', text: `Saved "${res.snippet?.title}" to your cloud account.` });
        setShowSaveBar(false);
      } else {
        setSaveFeedback({ kind: 'err', text: res.error || 'Could not save snippet.' });
      }
    } catch {
      setSaveFeedback({ kind: 'err', text: 'Saving failed. Check your connection and try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleLoadSavedSnippet = (snippet: SavedSnippet) => {
    setMode(snippet.mode);
    if (snippet.mode === 'web') {
      setHtml(snippet.html);
      setCss(snippet.css);
      setJs(snippet.js);
      setConsoleLogs([]);
      setRenderedSrcDoc(buildWebSrcDoc(snippet.html, snippet.css, snippet.js));
      setRunCounter((c) => c + 1);
      setWebTab('html');
    } else {
      setSandboxLangId(snippet.languageId);
      setSandboxCode(snippet.sandboxCode);
    }
    setShowSnippetsDrawer(false);
  };

  const sqlResult = useMemo(() => {
    if (mode !== 'sandbox' || sandboxLangId !== 'sql') return null;
    return executeSqlQuery(sandboxCode);
  }, [mode, sandboxLangId, sandboxCode]);

  const sandboxTrace = useMemo(() => {
    if (mode !== 'sandbox' || sandboxLangId === 'sql') return null;
    return simulateLanguageOutput(sandboxLangId, sandboxCode);
  }, [mode, sandboxLangId, sandboxCode]);

  const previewFrameWidth =
    previewWidth === 'mobile'
      ? 'max-w-[375px]'
      : previewWidth === 'tablet'
      ? 'max-w-[768px]'
      : 'max-w-full';

  return (
    <section id="editor" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white text-balance">
              Live preview code editor
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Edit HTML, CSS, and JavaScript to see instant browser output side by side, run live SQL queries, and save your favorite snippets to your account.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex items-center p-1 glass-subtle rounded-full">
              <button
                type="button"
                onClick={() => setMode('web')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'web'
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#0071E3] dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                Web Preview
              </button>
              <button
                type="button"
                onClick={() => setMode('sandbox')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'sandbox'
                    ? 'bg-[#1D1D1F] text-white dark:bg-[#0071E3] dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                All Languages
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {darkMode ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>

        {/* Frosted Apple Window Workbench */}
        <div className="glass-panel rounded-3xl overflow-hidden">
          {/* Top Toolbar */}
          <div className="px-4 sm:px-5 py-3.5 bg-white/50 dark:bg-slate-900/50 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            {/* Left: File tabs or Sandbox picker */}
            <div className="flex flex-wrap items-center gap-2">
              {mode === 'web' ? (
                <>
                  <div className="flex items-center gap-1 bg-black/5 dark:bg-white/8 p-0.5 rounded-full">
                    {(
                      [
                        { id: 'html', label: 'index.html' },
                        { id: 'css', label: 'style.css' },
                        { id: 'js', label: 'script.js' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setWebTab(tab.id)}
                        className={`px-3 py-1.5 text-xs font-mono font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                          webTab === tab.id
                            ? 'bg-white dark:bg-slate-800 text-[#0071E3] dark:text-[#60A5FA] shadow-sm'
                            : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="Choose starter template"
                    value={templateId}
                    onChange={(e) => handleTemplateSelect(e.target.value)}
                    className="px-3 py-1.5 text-xs font-medium rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                  >
                    {WEB_TEMPLATES.map((tpl) => (
                      <option key={tpl.id} value={tpl.id}>
                        Template: {tpl.name}
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <label
                    htmlFor="sandbox-lang"
                    className="text-xs font-medium text-slate-600 dark:text-slate-300"
                  >
                    Language:
                  </label>
                  <select
                    id="sandbox-lang"
                    value={sandboxLangId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setSandboxLangId(nextId);
                      const found = SANDBOX_LANGUAGES.find((l) => l.id === nextId);
                      if (found) setSandboxCode(found.sampleCode);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                  >
                    {SANDBOX_LANGUAGES.map((lang) => (
                      <option key={lang.id} value={lang.id}>
                        {lang.name} ({lang.extension})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex flex-wrap items-center gap-2">
              {mode === 'web' && (
                <>
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 mr-1 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={autoRun}
                      onChange={(e) => setAutoRun(e.target.checked)}
                      className="rounded accent-[#0071E3]"
                    />
                    Auto-run
                  </label>

                  <button
                    type="button"
                    onClick={handleManualRun}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#0071E3] hover:bg-[#0062C4] text-white rounded-full transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Run
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleOpenSaveBar}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <BookmarkPlus className="w-3.5 h-3.5 text-[#0071E3]" />
                Save Snippet
              </button>

              {user && (
                <button
                  type="button"
                  onClick={() => setShowSnippetsDrawer((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap tabular-nums"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  Saved ({savedSnippets.length})
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                title="Copy code"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Reset starter code"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>

              <button
                type="button"
                onClick={handleDownload}
                title="Download file"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </button>

              <div className="hidden lg:flex items-center gap-0.5 ml-1 p-0.5 bg-black/5 dark:bg-white/8 rounded-full">
                <button
                  type="button"
                  onClick={() => setSplitLayout('editor')}
                  aria-label="Editor only layout"
                  title="Editor only"
                  className={`p-1.5 rounded-full cursor-pointer ${
                    splitLayout === 'editor'
                      ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSplitLayout('split')}
                  aria-label="Split view layout"
                  title="Split view"
                  className={`p-1.5 rounded-full cursor-pointer ${
                    splitLayout === 'split'
                      ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSplitLayout('preview')}
                  aria-label="Preview only layout"
                  title="Preview only"
                  className={`p-1.5 rounded-full cursor-pointer ${
                    splitLayout === 'preview'
                      ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                      : 'text-slate-500 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Inline Cloud Save Form */}
          {showSaveBar && user && (
            <form
              onSubmit={handleConfirmSaveSnippet}
              className="px-5 py-3 bg-[#0071E3]/8 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center gap-3"
            >
              <label htmlFor="snippet-title-input" className="text-xs font-semibold text-[#1D1D1F] dark:text-white">
                Snippet name:
              </label>
              <input
                id="snippet-title-input"
                type="text"
                maxLength={80}
                value={snippetTitle}
                onChange={(e) => setSnippetTitle(e.target.value)}
                placeholder="e.g. Portfolio Card Demo"
                className="flex-1 min-w-[200px] px-3.5 py-1.5 text-xs rounded-full bg-white dark:bg-slate-900 border border-black/10 dark:border-white/15 text-[#1D1D1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-1.5 text-xs font-semibold rounded-full bg-[#0071E3] hover:bg-[#0062C4] disabled:opacity-60 text-white transition-colors cursor-pointer"
              >
                {saving ? 'Saving...' : 'Save to cloud'}
              </button>
              <button
                type="button"
                aria-label="Cancel save snippet"
                onClick={() => setShowSaveBar(false)}
                className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          )}

          {saveFeedback && (
            <div
              role="status"
              className={`px-5 py-2.5 text-xs font-medium border-b border-black/8 dark:border-white/10 flex items-center justify-between ${
                saveFeedback.kind === 'ok'
                  ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                  : 'bg-red-500/10 text-red-800 dark:text-red-300'
              }`}
            >
              <span>{saveFeedback.text}</span>
              <button
                type="button"
                onClick={() => setSaveFeedback(null)}
                aria-label="Dismiss message"
                className="cursor-pointer opacity-70 hover:opacity-100"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Saved Snippets Drawer */}
          {showSnippetsDrawer && user && (
            <div className="px-5 py-4 bg-white/60 dark:bg-slate-900/60 border-b border-black/8 dark:border-white/10">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-[#1D1D1F] dark:text-white">
                  Your saved cloud snippets
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSnippetsDrawer(false)}
                  className="text-xs text-slate-500 hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
              {snippetsLoading ? (
                <p className="text-xs text-slate-500">Loading saved snippets...</p>
              ) : savedSnippets.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No saved snippets yet. Click "Save Snippet" to store your work in the cloud.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {savedSnippets.map((snippet) => (
                    <div
                      key={snippet.id}
                      className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl glass-subtle"
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadSavedSnippet(snippet)}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#1D1D1F] dark:text-white truncate">
                          {snippet.title}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {snippet.mode === 'web' ? 'HTML / CSS / JS' : snippet.languageId}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => void removeSnippet(snippet.id)}
                        aria-label={`Delete snippet ${snippet.title}`}
                        className="p-1.5 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-500/10 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Split Code & Live Output Panes */}
          <div
            className={`grid grid-cols-1 ${
              splitLayout === 'split' ? 'lg:grid-cols-2' : 'lg:grid-cols-1'
            } min-h-[480px]`}
          >
            {splitLayout !== 'preview' && (
              <div className="flex flex-col bg-[#0F172A] text-slate-100 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10">
                <div className="px-4 py-2 bg-[#131C31] border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">
                    {mode === 'web'
                      ? webTab === 'html'
                        ? 'index.html'
                        : webTab === 'css'
                        ? 'style.css'
                        : 'script.js'
                      : `main${activeSandboxLang.extension}`}
                  </span>
                  <span className="tabular-nums">{lineCount} lines · Press Tab to indent</span>
                </div>

                <div className="relative flex flex-1 min-h-[420px] max-h-[540px] overflow-hidden">
                  <div
                    ref={gutterRef}
                    aria-hidden="true"
                    className="w-11 py-4 pr-2.5 text-right font-mono text-xs leading-6 text-slate-500 bg-[#0C1322] select-none overflow-hidden shrink-0 tabular-nums"
                  >
                    {Array.from({ length: lineCount }, (_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>

                  <textarea
                    ref={textareaRef}
                    value={activeBuffer}
                    onChange={(e) => setActiveBuffer(e.target.value)}
                    onKeyDown={handleEditorKeyDown}
                    onScroll={(e) => {
                      if (gutterRef.current) {
                        gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                      }
                    }}
                    spellCheck={false}
                    autoCapitalize="off"
                    autoCorrect="off"
                    aria-label={
                      mode === 'web'
                        ? `Edit ${webTab} code`
                        : `Edit ${activeSandboxLang.name} code`
                    }
                    className="code-input code-scroll flex-1 w-full h-full p-4 bg-[#0F172A] text-slate-100 font-mono text-sm leading-6 resize-none focus:outline-none whitespace-pre overflow-auto"
                  />
                </div>
              </div>
            )}

            {splitLayout !== 'editor' && (
              <div className="flex flex-col bg-white/40 dark:bg-slate-950/40">
                {mode === 'web' ? (
                  <>
                    <div className="px-4 py-2 bg-white/50 dark:bg-slate-900/50 border-b border-black/8 dark:border-white/10 flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        Live preview output
                      </span>
                      <div className="flex items-center gap-1">
                        {(
                          [
                            { id: 'desktop', icon: Monitor, label: 'Desktop width' },
                            { id: 'tablet', icon: Tablet, label: 'Tablet width' },
                            { id: 'mobile', icon: Smartphone, label: 'Mobile width' },
                          ] as const
                        ).map(({ id, icon: Icon, label }) => (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPreviewWidth(id)}
                            aria-label={label}
                            title={label}
                            className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                              previewWidth === id
                                ? 'bg-[#0071E3] text-white'
                                : 'text-slate-500 hover:text-[#1D1D1F] dark:text-slate-400 dark:hover:text-white'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex-1 p-3 flex justify-center bg-black/4 dark:bg-black/25 min-h-[300px]">
                      <div
                        className={`w-full ${previewFrameWidth} h-full min-h-[310px] bg-white rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 transition-all duration-200 shadow-sm`}
                      >
                        <iframe
                          key={runCounter}
                          title="Live HTML CSS JavaScript Preview"
                          srcDoc={renderedSrcDoc}
                          sandbox="allow-scripts"
                          className="w-full h-full min-h-[310px] border-0 bg-white"
                        />
                      </div>
                    </div>

                    {/* Console Output Drawer */}
                    <div className="border-t border-black/10 dark:border-white/10 bg-[#0F172A] text-slate-200">
                      <div className="px-4 py-2 flex items-center justify-between border-b border-slate-800">
                        <button
                          type="button"
                          onClick={() => setShowConsole((s) => !s)}
                          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                        >
                          <Terminal className="w-3.5 h-3.5 text-sky-400" />
                          Console output
                          <span className="text-slate-500 tabular-nums">({consoleLogs.length})</span>
                        </button>
                        {showConsole && consoleLogs.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setConsoleLogs([])}
                            className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            Clear
                          </button>
                        )}
                      </div>

                      {showConsole && (
                        <div className="px-4 py-2.5 max-h-28 overflow-y-auto font-mono text-xs space-y-1 code-scroll">
                          {consoleLogs.length === 0 ? (
                            <p className="text-slate-400">
                              Use console.log() in script.js to inspect values here.
                            </p>
                          ) : (
                            consoleLogs.map((entry) => (
                              <div
                                key={entry.id}
                                className={
                                  entry.level === 'error'
                                    ? 'text-red-400'
                                    : entry.level === 'warn'
                                    ? 'text-amber-300'
                                    : 'text-emerald-300'
                                }
                              >
                                <span className="text-slate-500 mr-2 select-none">
                                  {entry.level === 'error' ? 'ERR' : entry.level === 'warn' ? 'WRN' : '>'}
                                </span>
                                {entry.text}
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col flex-1 bg-white/50 dark:bg-[#0B1120]">
                    <div className="px-4 py-2 bg-white/60 dark:bg-slate-900/60 border-b border-black/8 dark:border-white/10 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#1D1D1F] dark:text-slate-200">
                        {sandboxLangId === 'sql'
                          ? 'Live SQL query result'
                          : `${activeSandboxLang.name} output trace`}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {activeSandboxLang.runCommand}
                      </span>
                    </div>

                    {sandboxLangId === 'sql' && sqlResult ? (
                      <div className="p-5 flex-1 overflow-auto code-scroll">
                        <p
                          className={`text-xs font-medium mb-4 ${
                            sqlResult.ok
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-red-700 dark:text-red-400'
                          }`}
                        >
                          {sqlResult.message}
                        </p>

                        {sqlResult.ok && sqlResult.rows.length > 0 && (
                          <div className="overflow-x-auto border border-black/10 dark:border-white/10 rounded-2xl bg-white/75 dark:bg-slate-900/75">
                            <table className="w-full text-sm text-left border-collapse">
                              <thead className="bg-black/4 dark:bg-white/5 border-b border-black/8 dark:border-white/10">
                                <tr>
                                  {sqlResult.columns.map((col) => (
                                    <th
                                      key={col}
                                      className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 font-mono"
                                    >
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-black/6 dark:divide-white/8">
                                {sqlResult.rows.map((row, idx) => (
                                  <tr key={idx} className="hover:bg-black/3 dark:hover:bg-white/5">
                                    {sqlResult.columns.map((col) => (
                                      <td
                                        key={col}
                                        className="px-4 py-2.5 text-[#1D1D1F] dark:text-slate-200 font-mono text-xs tabular-nums"
                                      >
                                        {String(row[col])}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        <div className="mt-6 pt-4 border-t border-black/8 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                          <p className="font-semibold text-[#1D1D1F] dark:text-slate-200">
                            Available sample tables to query:
                          </p>
                          <p className="font-mono">
                            students ({Object.keys(SQL_DATABASE.students[0]).join(', ')})
                          </p>
                          <p className="font-mono">
                            courses ({Object.keys(SQL_DATABASE.courses[0]).join(', ')})
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="p-5 flex-1 flex flex-col justify-between bg-[#0C1322] text-slate-100">
                        <div className="font-mono text-sm space-y-2">
                          <p className="text-xs text-slate-500 mb-3">$ {activeSandboxLang.runCommand}</p>
                          {sandboxTrace?.lines.map((line, i) => (
                            <p key={i} className="text-emerald-300 whitespace-pre-wrap">
                              {line}
                            </p>
                          ))}
                        </div>
                        <p className="mt-8 pt-4 border-t border-slate-800 text-xs text-slate-400">
                          {sandboxTrace?.note}. Edit the variables or print statements on the left to see the output update immediately.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
