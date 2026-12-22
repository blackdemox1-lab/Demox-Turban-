import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Code2,
  Menu,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { LanguageItem } from '../data/curriculum';
import {
  CourseChapter,
  CourseLesson,
  LessonCodeExample,
  LessonContextInfo,
} from '../data/courseTypes';
import {
  buildLessonContext,
  flattenCourseLessons,
  getStructuredCourse,
} from '../data/courses';
import { enrichLesson } from '../data/courseEnricher';
import { filterReferenceEntries } from '../data/references';
import {
  buildWebSrcDoc,
  executeSqlQuery,
  simulateLanguageOutput,
} from '../utils/sandboxRunner';
import { CourseAccordionSidebar } from './CourseAccordionSidebar';
import { LessonExampleCard } from './LessonExampleCard';
import { LessonQuickCheck } from './LessonQuickCheck';

interface DedicatedCourseViewProps {
  language: LanguageItem;
  initialMode?: 'lessons' | 'reference';
  completedStepIds: string[];
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onToggleStepComplete: (stepId: string) => void;
  onBack: () => void;
  onOpenAi: (context: LessonContextInfo) => void;
  onActiveContextChange?: (context: LessonContextInfo) => void;
  incomingSnippet?: { key: number; language: string; code: string } | null;
}

type WebTab = 'html' | 'css' | 'js';

function getInitialWebState(
  language: LanguageItem,
  title: string,
  code: string,
  webPreset?: { html: string; css: string; js: string }
) {
  if (webPreset) {
    return {
      html: webPreset.html,
      css: webPreset.css,
      js: webPreset.js,
    };
  }
  if (language.id === 'html') {
    return {
      html: code,
      css: 'body {\n  font-family: system-ui, -apple-system, sans-serif;\n  padding: 20px;\n  line-height: 1.55;\n  color: #0f172a;\n  margin: 0;\n  background: #ffffff;\n}\n',
      js: '',
    };
  }
  if (language.id === 'css') {
    return {
      html: `<div class="demo-card">\n  <h2>${title}</h2>\n  <p>Edit the CSS tab live to experiment with this rule.</p>\n</div>`,
      css: code,
      js: '',
    };
  }
  return {
    html: `<div id="app" style="font-family: system-ui, sans-serif; padding: 20px; color: #0f172a;">Check the live console output below.</div>`,
    css: 'body { margin: 0; font-family: system-ui, sans-serif; background: #ffffff; }',
    js: code,
  };
}

export const DedicatedCourseView: React.FC<DedicatedCourseViewProps> = ({
  language,
  initialMode = 'lessons',
  completedStepIds,
  isBookmarked,
  onToggleBookmark,
  onToggleStepComplete,
  onBack,
  onOpenAi,
  onActiveContextChange,
  incomingSnippet,
}) => {
  const isWebLang =
    language.id === 'html' || language.id === 'css' || language.id === 'javascript';
  const isSql = language.id === 'sql';

  const course = useMemo(() => getStructuredCourse(language.id), [language.id]);
  const flatLessons = useMemo(() => flattenCourseLessons(course), [course]);

  const [sidebarMode, setSidebarMode] = useState<'syllabus' | 'reference'>(
    initialMode === 'reference' ? 'reference' : 'syllabus'
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeLessonId, setActiveLessonId] = useState<string>(
    flatLessons[0]?.lesson.id ?? ''
  );
  const [expandedChapterIds, setExpandedChapterIds] = useState<string[]>(() =>
    course.chapters[0] ? [course.chapters[0].id] : []
  );
  const [refQuery, setRefQuery] = useState('');

  // Integrated "Try it Yourself" live editor state
  const [webTab, setWebTab] = useState<WebTab>(
    language.id === 'css' ? 'css' : language.id === 'javascript' ? 'js' : 'html'
  );
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [js, setJs] = useState('');
  const [sandboxCode, setSandboxCode] = useState('');
  const [activeEditorLabel, setActiveEditorLabel] = useState('');
  const [srcDoc, setSrcDoc] = useState('');
  const [runCounter, setRunCounter] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [lastRunFeedback, setLastRunFeedback] = useState<string | null>(null);

  const mainScrollRef = useRef<HTMLElement | null>(null);
  const lastIncomingKeyRef = useRef<number | null>(null);

  const activeEntry = useMemo(() => {
    const found = flatLessons.find((item) => item.lesson.id === activeLessonId);
    return found ?? flatLessons[0];
  }, [flatLessons, activeLessonId]);

  const chapter = activeEntry.chapter;
  const rawLesson = activeEntry.lesson;
  const lessonGlobalIdx = activeEntry.globalIndex;
  const totalLessons = flatLessons.length;

  const lesson = useMemo(
    () => enrichLesson(course, chapter, rawLesson),
    [course, chapter, rawLesson]
  );

  const doneCount = useMemo(
    () => flatLessons.filter(({ lesson: l }) => completedStepIds.includes(l.id)).length,
    [flatLessons, completedStepIds]
  );
  const progressPct = Math.round((doneCount / Math.max(1, totalLessons)) * 100);
  const isLessonDone = completedStepIds.includes(rawLesson.id);
  const allCompleted = doneCount === totalLessons && totalLessons > 0;

  const currentContext = useMemo(
    () => buildLessonContext(course, chapter, rawLesson),
    [course, chapter, rawLesson]
  );

  // Sync active context upwards for floating DEMOX AI launcher
  useEffect(() => {
    onActiveContextChange?.(currentContext);
  }, [currentContext, onActiveContextChange]);

  // Reset syllabus selection when switching languages
  useEffect(() => {
    const first = flatLessons[0];
    if (first) {
      setActiveLessonId(first.lesson.id);
      setExpandedChapterIds([first.chapter.id]);
    }
    setSidebarMode(initialMode === 'reference' ? 'reference' : 'syllabus');
    setRefQuery('');
    setMobileDrawerOpen(false);
  }, [language.id, initialMode]);

  // Load lesson's primary example into Live Sandbox Editor whenever lesson changes
  useEffect(() => {
    setConsoleLogs([]);
    setLastRunFeedback(null);
    setActiveEditorLabel(lesson.examples[0]?.label ?? 'Example 1');

    if (isWebLang) {
      const init = getInitialWebState(language, rawLesson.title, rawLesson.code, rawLesson.webPreset);
      setHtml(init.html);
      setCss(init.css);
      setJs(init.js);
      setWebTab(language.id === 'css' ? 'css' : language.id === 'javascript' ? 'js' : 'html');
      setSrcDoc(buildWebSrcDoc(init.html, init.css, init.js));
      setRunCounter((c) => c + 1);
    } else {
      setSandboxCode(rawLesson.code);
    }
  }, [language.id, rawLesson.id, isWebLang]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen]);

  // Listen for console logs from the in-course preview iframe
  useEffect(() => {
    if (!isWebLang) return;
    const handler = (event: MessageEvent) => {
      if (event.data && event.data.source === 'demox-turban-preview') {
        const prefix =
          event.data.level === 'error'
            ? 'ERR: '
            : event.data.level === 'warn'
              ? 'WARN: '
              : '';
        setConsoleLogs((prev) => [...prev.slice(-24), `${prefix}${String(event.data.text)}`]);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [isWebLang]);

  // Accept code sent directly from DEMOX AI "RUN" button
  useEffect(() => {
    if (!incomingSnippet || incomingSnippet.key === lastIncomingKeyRef.current) return;
    lastIncomingKeyRef.current = incomingSnippet.key;
    setActiveEditorLabel('DEMOX AI Snippet');
    if (isWebLang) {
      if (incomingSnippet.language === 'html') {
        setHtml(incomingSnippet.code);
        setJs('');
        setWebTab('html');
        setConsoleLogs([]);
        setSrcDoc(buildWebSrcDoc(incomingSnippet.code, css, ''));
      } else if (incomingSnippet.language === 'css') {
        setCss(incomingSnippet.code);
        setWebTab('css');
        setConsoleLogs([]);
        setSrcDoc(buildWebSrcDoc(html, incomingSnippet.code, js));
      } else {
        setJs(incomingSnippet.code);
        setWebTab('js');
        setConsoleLogs([]);
        setSrcDoc(buildWebSrcDoc(html, css, incomingSnippet.code));
      }
      setRunCounter((c) => c + 1);
    } else {
      setSandboxCode(incomingSnippet.code);
    }
    scrollToEditor();
  }, [incomingSnippet, isWebLang, html, css, js]);

  // Live preview refresh for web languages
  useEffect(() => {
    if (!isWebLang) return;
    const timer = window.setTimeout(() => {
      setConsoleLogs([]);
      setSrcDoc(buildWebSrcDoc(html, css, js));
      setRunCounter((c) => c + 1);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [html, css, js, isWebLang]);

  const sandboxResult = useMemo(() => {
    if (isWebLang) return null;
    if (isSql) {
      return { type: 'sql' as const, result: executeSqlQuery(sandboxCode) };
    }
    return { type: 'code' as const, result: simulateLanguageOutput(language.id, sandboxCode) };
  }, [isWebLang, isSql, language.id, sandboxCode]);

  const refEntries = useMemo(
    () => filterReferenceEntries(language.id, refQuery),
    [language.id, refQuery]
  );

  const activeWebValue = webTab === 'html' ? html : webTab === 'css' ? css : js;

  const setActiveWebValue = (value: string) => {
    if (webTab === 'html') setHtml(value);
    else if (webTab === 'css') setCss(value);
    else setJs(value);
  };

  const scrollMainToTop = () => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToEditor = () => {
    const el = document.getElementById('lesson-editor');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleChapter = (chapterId: string) => {
    setExpandedChapterIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId]
    );
  };

  const handleSelectLesson = (nextChapter: CourseChapter, nextLesson: CourseLesson) => {
    setActiveLessonId(nextLesson.id);
    setExpandedChapterIds((prev) =>
      prev.includes(nextChapter.id) ? prev : [...prev, nextChapter.id]
    );
    setMobileDrawerOpen(false);
    scrollMainToTop();
  };

  const handleJumpByOffset = (delta: number) => {
    const next = flatLessons[lessonGlobalIdx + delta];
    if (!next) return;
    handleSelectLesson(next.chapter, next.lesson);
  };

  const handleRunCode = () => {
    if (isWebLang) {
      setConsoleLogs([]);
      setSrcDoc(buildWebSrcDoc(html, css, js));
      setRunCounter((c) => c + 1);
      setLastRunFeedback('Preview refreshed.');
    } else {
      setRunCounter((c) => c + 1);
      setLastRunFeedback(isSql ? 'SQL query executed.' : 'Console output refreshed.');
    }
    window.setTimeout(() => setLastRunFeedback(null), 1600);
  };

  const handleResetEditor = () => {
    setConsoleLogs([]);
    setActiveEditorLabel(lesson.examples[0]?.label ?? 'Example 1');
    if (isWebLang) {
      const init = getInitialWebState(language, rawLesson.title, rawLesson.code, rawLesson.webPreset);
      setHtml(init.html);
      setCss(init.css);
      setJs(init.js);
      setWebTab(language.id === 'css' ? 'css' : language.id === 'javascript' ? 'js' : 'html');
      setSrcDoc(buildWebSrcDoc(init.html, init.css, init.js));
      setRunCounter((c) => c + 1);
    } else {
      setSandboxCode(rawLesson.code);
    }
    setLastRunFeedback('Editor reset to starter example.');
    window.setTimeout(() => setLastRunFeedback(null), 1600);
  };

  const handleLoadExample = (example: LessonCodeExample) => {
    setActiveEditorLabel(example.label);
    setConsoleLogs([]);
    if (isWebLang) {
      const init = getInitialWebState(language, example.title, example.code, example.webPreset);
      setHtml(init.html);
      setCss(init.css);
      setJs(init.js);
      setWebTab(language.id === 'css' ? 'css' : language.id === 'javascript' ? 'js' : 'html');
      setSrcDoc(buildWebSrcDoc(init.html, init.css, init.js));
      setRunCounter((c) => c + 1);
    } else {
      setSandboxCode(example.code);
    }
    scrollToEditor();
  };

  const handleTryReference = (example: string) => {
    setActiveEditorLabel('Reference Snippet');
    if (isWebLang) {
      if (language.id === 'html') {
        setHtml(example);
        setJs('');
        setWebTab('html');
      } else if (language.id === 'css') {
        setCss(example);
        setWebTab('css');
      } else {
        setJs(example);
        setWebTab('js');
      }
    } else {
      setSandboxCode(example);
    }
    setSidebarMode('syllabus');
    setMobileDrawerOpen(false);
    scrollToEditor();
  };

  const renderSidebarContent = (showCloseButton = false) => (
    <div className="h-full flex flex-col p-4 gap-3.5 min-h-0">
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#1D1D1F] dark:text-white truncate">
            {language.name} Syllabus
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
            {doneCount}/{totalLessons} lessons · {progressPct}%
          </p>
        </div>
        {showCloseButton && (
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close course menu"
            className="w-8 h-8 rounded-lg glass-subtle inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Slim Progress Track */}
      <div className="h-1.5 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden shrink-0">
        <div
          className="h-full bg-[#0071E3] rounded-full transition-transform duration-300 origin-left"
          style={{
            transform: `scaleX(${Math.max(0.02, doneCount / Math.max(1, totalLessons))})`,
          }}
        />
      </div>

      {/* Interactive Mode Switcher */}
      <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/10 shrink-0">
        <button
          type="button"
          onClick={() => setSidebarMode('syllabus')}
          className={`py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            sidebarMode === 'syllabus'
              ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
          }`}
        >
          Chapters ({course.chapters.length})
        </button>
        <button
          type="button"
          onClick={() => setSidebarMode('reference')}
          className={`py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
            sidebarMode === 'reference'
              ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-3 h-3" />
          Reference
        </button>
      </div>

      {sidebarMode === 'syllabus' ? (
        <CourseAccordionSidebar
          course={course}
          activeLessonId={rawLesson.id}
          completedStepIds={completedStepIds}
          expandedChapterIds={expandedChapterIds}
          onToggleChapter={handleToggleChapter}
          onSelectLesson={handleSelectLesson}
          fillHeight
        />
      ) : (
        <div className="flex flex-col flex-1 min-h-0 gap-3">
          <div className="relative shrink-0">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={refQuery}
              onChange={(e) => setRefQuery(e.target.value)}
              placeholder={`Search ${language.shortLabel} syntax...`}
              aria-label={`Search ${language.name} reference`}
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/80 dark:bg-slate-900/75 border border-black/10 dark:border-white/10 text-xs focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            />
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto code-scroll space-y-2 pr-1">
            {refEntries.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                No matching syntax entries.
              </p>
            ) : (
              refEntries.map((entry) => (
                <div key={entry.syntax} className="p-3 rounded-xl glass-subtle space-y-1.5">
                  <p className="font-mono text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA]">
                    {entry.syntax}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {entry.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleTryReference(entry.example)}
                    className="text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA] hover:underline cursor-pointer"
                  >
                    Try in editor →
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <div className="pt-2.5 border-t border-black/8 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
        <p className="font-semibold text-[#1D1D1F] dark:text-slate-200">Run locally</p>
        <code className="block mt-0.5 font-mono break-words">{language.runCommand}</code>
      </div>
    </div>
  );

  const renderLessonNavBar = (position: 'top' | 'bottom') => (
    <nav
      aria-label={`${position === 'top' ? 'Top' : 'Bottom'} lesson navigation`}
      className="flex items-center justify-between gap-3"
    >
      <button
        type="button"
        disabled={lessonGlobalIdx === 0}
        onClick={() => handleJumpByOffset(-1)}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-subtle text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-white hover:bg-white/95 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Previous Lesson</span>
      </button>

      <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        Chapter {chapter.number}/{course.chapters.length} · Lesson {lessonGlobalIdx + 1} of{' '}
        {totalLessons}
      </span>

      {lessonGlobalIdx < totalLessons - 1 ? (
        <button
          type="button"
          onClick={() => handleJumpByOffset(1)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0062C4] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Next Lesson</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      ) : (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Finish Course</span>
          <Award className="w-4 h-4" />
        </button>
      )}
    </nav>
  );

  return (
    <div className="h-screen overflow-hidden ambient-canvas text-[#1D1D1F] dark:text-[#F5F5F7] flex flex-col">
      {/* Focused Split-Screen Top Bar */}
      <header className="h-16 shrink-0 z-30 glass-nav flex items-center justify-between gap-3 px-3 sm:px-5">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open course menu"
            aria-expanded={mobileDrawerOpen}
            aria-controls="mobile-course-drawer"
            className="md:hidden w-9 h-9 rounded-full glass-subtle inline-flex items-center justify-center text-[#1D1D1F] dark:text-white hover:bg-white/90 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onBack}
            aria-label="All Languages"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-subtle text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-white hover:bg-white/90 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">All Languages</span>
          </button>

          <div className="min-w-0 pl-1">
            <h1 className="text-sm sm:text-base font-bold font-display truncate leading-tight">
              {language.name}
            </h1>
            <p className="sm:hidden text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate leading-tight">
              {doneCount}/{totalLessons} · {progressPct}%
            </p>
            <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 tabular-nums truncate leading-tight">
              {course.chapters.length} ch · {totalLessons} lessons · {doneCount} completed ({progressPct}%)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={
              isBookmarked ? `Remove ${language.name} bookmark` : `Bookmark ${language.name}`
            }
            aria-pressed={isBookmarked}
            className={`w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              isBookmarked
                ? 'bg-[#0071E3]/15 text-[#0071E3] dark:text-[#60A5FA]'
                : 'glass-subtle text-slate-500 hover:text-[#1D1D1F] dark:hover:text-white'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => onOpenAi(currentContext)}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/40 text-emerald-300 text-xs font-mono font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Ask Demox AI</span>
          </button>
        </div>
      </header>

      {/* W3Schools-Style True Split-Screen Body */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Desktop / Tablet Fixed Left Sidebar (272px width, independently scrollable) */}
        <aside
          aria-label={`${language.name} course syllabus sidebar`}
          className="hidden md:flex md:flex-col w-[272px] shrink-0 h-full bg-white/62 dark:bg-slate-950/65 backdrop-blur-2xl border-r border-black/8 dark:border-white/10 min-h-0"
        >
          {renderSidebarContent(false)}
        </aside>

        {/* Mobile Slide-Out Drawer Overlay */}
        {mobileDrawerOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm"
              aria-hidden="true"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <aside
              id="mobile-course-drawer"
              aria-label={`${language.name} mobile course menu`}
              className="relative z-10 w-[280px] max-w-[85vw] h-full glass-modal border-r border-black/10 dark:border-white/15 flex flex-col min-h-0"
            >
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        {/* Right Main Lesson Content Area (Remaining width, independently scrollable) */}
        <main
          ref={mainScrollRef}
          aria-label={`${language.name} lesson content`}
          className="flex-1 min-w-0 h-full overflow-y-auto code-scroll"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-8 pb-24 space-y-6">
            {allCompleted && (
              <div className="glass-panel rounded-2xl p-4 sm:p-5 border border-emerald-500/30 bg-emerald-500/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-[#1D1D1F] dark:text-white">
                      Full {language.name} Track Completed
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      You finished all {course.chapters.length} chapters and {totalLessons} lessons.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onBack}
                  className="px-4 py-2 rounded-full bg-[#0071E3] hover:bg-[#0062C4] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore another language
                </button>
              </div>
            )}

            {/* Top Previous / Next Navigation Bar */}
            {renderLessonNavBar('top')}

            {/* 1. Clear Title & Introduction */}
            <section className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 border-b border-black/8 dark:border-white/10 pb-5">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {language.name}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Chapter {chapter.number}: {chapter.title}
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    Lesson {lessonGlobalIdx + 1} of {totalLessons}
                  </p>
                  <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold font-display tracking-tight text-[#1D1D1F] dark:text-white text-balance">
                    {rawLesson.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleStepComplete(rawLesson.id)}
                  className={`self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLessonDone
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                      : 'glass-subtle text-[#1D1D1F] dark:text-white hover:bg-white/95 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  {isLessonDone ? 'Completed' : 'Mark complete'}
                </button>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-semibold font-display text-[#1D1D1F] dark:text-white">
                  What You Will Learn
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed max-w-[70ch]">
                  {lesson.explanation}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[70ch]">
                  <strong className="font-semibold text-[#1D1D1F] dark:text-white">
                    Why it matters in real projects:{' '}
                  </strong>
                  {lesson.whyItMatters}
                </p>
              </div>
            </section>

            {/* 2. Simple Breakdown, Syntax Rules & Common Mistakes */}
            <section className="glass-panel rounded-3xl p-5 sm:p-8 space-y-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold font-display text-[#1D1D1F] dark:text-white">
                  Simple Breakdown &amp; Key Syntax
                </h3>
                <ul
                  className={`grid grid-cols-1 gap-3 ${
                    lesson.breakdown.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                  }`}
                >
                  {lesson.breakdown.map((item) => (
                    <li
                      key={item.token}
                      className="p-3.5 rounded-2xl glass-subtle space-y-1"
                    >
                      <code className="text-xs font-mono font-semibold text-[#0071E3] dark:text-[#60A5FA]">
                        {item.token}
                      </code>
                      <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.meaning}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-black/8 dark:border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0071E3] dark:text-[#60A5FA]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>3 Key Syntax &amp; Engineering Rules</span>
                  </div>
                  <ol className="space-y-2.5 text-xs sm:text-sm text-[#1D1D1F] dark:text-slate-100">
                    {lesson.proRules.map((rule, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-mono text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA] shrink-0 mt-0.5 tabular-nums">
                          {rIdx + 1}.
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Common Mistakes to Avoid</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                    {lesson.commonMistakes.map((mistake, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          className="text-amber-600 dark:text-amber-400 font-bold shrink-0"
                          aria-hidden="true"
                        >
                          •
                        </span>
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 3. Practical Examples (2 Distinct Commented Examples) */}
            <section className="glass-panel rounded-3xl p-5 sm:p-8 space-y-6">
              <div className="border-b border-black/8 dark:border-white/10 pb-3">
                <h3 className="text-lg font-semibold font-display text-[#1D1D1F] dark:text-white">
                  Practical Examples
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Compare basic and real-world usage, or click &ldquo;Try in Editor&rdquo; on either example to experiment live.
                </p>
              </div>

              <div className="space-y-6">
                {lesson.examples.map((example, idx) => (
                  <React.Fragment key={example.id}>
                    {idx > 0 && (
                      <div className="border-t border-black/8 dark:border-white/10" aria-hidden="true" />
                    )}
                    <LessonExampleCard
                      example={example}
                      lineNotes={idx === 0 ? rawLesson.lineNotes : undefined}
                      onLoadExample={handleLoadExample}
                    />
                  </React.Fragment>
                ))}
              </div>
            </section>

            {/* 4. Interactive "Try it Yourself" Live Editor */}
            <section id="lesson-editor" className="glass-panel rounded-3xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-[#0071E3] shrink-0" />
                    <h3 className="text-sm font-semibold truncate">
                      Try it Yourself — Live Editor
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    Loaded: {activeEditorLabel || lesson.title}
                    {lastRunFeedback && (
                      <span className="ml-2 text-emerald-600 dark:text-emerald-400 font-medium">
                        · {lastRunFeedback}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {isWebLang && (
                    <div className="flex items-center gap-1 p-0.5 rounded-lg bg-black/5 dark:bg-white/10">
                      {(['html', 'css', 'js'] as WebTab[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setWebTab(tab)}
                          className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                            webTab === tab
                              ? 'bg-white dark:bg-slate-800 text-[#0071E3] dark:text-[#60A5FA] shadow-sm'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {tab === 'html' ? 'HTML' : tab === 'css' ? 'CSS' : 'JS'}
                        </button>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleResetEditor}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-subtle text-xs font-semibold hover:bg-white/95 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={handleRunCode}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0071E3] hover:bg-[#0062C4] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Run Code
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="bg-[#0B1120] p-3.5">
                  <textarea
                    value={isWebLang ? activeWebValue : sandboxCode}
                    onChange={(e) =>
                      isWebLang
                        ? setActiveWebValue(e.target.value)
                        : setSandboxCode(e.target.value)
                    }
                    aria-label={`${rawLesson.title} ${language.name} editor`}
                    spellCheck={false}
                    rows={12}
                    className="w-full h-full min-h-[260px] resize-none bg-transparent text-slate-100 font-mono text-xs sm:text-[13px] leading-relaxed focus:outline-none code-scroll"
                  />
                </div>

                <div className="bg-white dark:bg-[#0F172A] border-t lg:border-t-0 lg:border-l border-black/10 dark:border-white/10 flex flex-col min-h-[288px]">
                  {isWebLang ? (
                    <>
                      <iframe
                        key={runCounter}
                        title={`${language.name} ${rawLesson.title} preview`}
                        sandbox="allow-scripts"
                        srcDoc={srcDoc}
                        className="w-full flex-1 min-h-[215px] bg-white"
                      />
                      <div className="px-3.5 py-2 bg-[#080F1E] text-slate-300 font-mono text-[11px] border-t border-white/10 max-h-24 overflow-y-auto code-scroll">
                        {consoleLogs.length === 0 ? (
                          <span className="text-slate-400">Console ready.</span>
                        ) : (
                          consoleLogs.map((entry, idx) => (
                            <div
                              key={idx}
                              className={
                                entry.startsWith('ERR:') ? 'text-red-400' : 'text-emerald-300'
                              }
                            >
                              &gt; {entry}
                            </div>
                          ))
                        )}
                      </div>
                    </>
                  ) : sandboxResult?.type === 'sql' ? (
                    <div className="p-4 overflow-auto code-scroll flex-1">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        SQL Query Output
                      </p>
                      {!sandboxResult.result.ok ? (
                        <p className="text-xs font-mono text-red-600 dark:text-red-400">
                          {sandboxResult.result.message}
                        </p>
                      ) : sandboxResult.result.rows.length === 0 ? (
                        <p className="text-xs text-slate-500">0 rows returned.</p>
                      ) : (
                        <table className="w-full text-xs border-collapse tabular-nums">
                          <thead>
                            <tr>
                              {sandboxResult.result.columns.map((col) => (
                                <th
                                  key={col}
                                  className="text-left px-2.5 py-2 bg-black/5 dark:bg-white/10 font-mono font-semibold border-b border-black/10 dark:border-white/10"
                                >
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sandboxResult.result.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="border-b border-black/5 dark:border-white/5">
                                {sandboxResult.result.columns.map((col) => (
                                  <td key={col} className="px-2.5 py-2 font-mono">
                                    {String(row[col] ?? '')}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  ) : (
                    <div className="p-4 bg-[#070D18] text-emerald-300 font-mono text-xs flex-1 overflow-auto code-scroll space-y-1">
                      <p className="text-xs text-slate-400 mb-2 font-sans font-medium">
                        Simulated Console Output
                      </p>
                      {sandboxResult?.type === 'code' &&
                      sandboxResult.result.lines.length > 0 ? (
                        sandboxResult.result.lines.map((line, i) => (
                          <div key={i}>&gt; {line}</div>
                        ))
                      ) : (
                        <p className="text-slate-400 font-sans">
                          Edit print or output statements on the left, then click Run Code.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 5. Quick Check / Interactive Practice Exercise */}
            <LessonQuickCheck
              lessonId={rawLesson.id}
              quiz={lesson.quiz}
              exercise={lesson.exercise}
              isLessonDone={isLessonDone}
              onMarkComplete={() => onToggleStepComplete(rawLesson.id)}
              onJumpToEditor={scrollToEditor}
            />

            {/* Bottom Previous / Next Navigation Bar */}
            <div className="glass-panel rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4">
              {renderLessonNavBar('bottom')}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
