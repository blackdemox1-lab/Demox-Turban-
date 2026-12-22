import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Terminal } from 'lucide-react';
import { Header } from './components/Header';
import { LanguageQuickBar } from './components/LanguageQuickBar';
import { LanguageExplorer } from './components/LanguageExplorer';
import {
  TutorialSidebarMode,
  TutorialWorkspace,
} from './components/TutorialWorkspace';
import { ExternalEditorLoad, LiveEditor } from './components/LiveEditor';
import { CodeViewerGuide } from './components/CodeViewerGuide';
import { OwnerSupportFooter } from './components/OwnerSupportFooter';
import { SafeImage } from './components/SafeImage';
import { AuthModal } from './components/AuthModal';
import { DemoxAiPanel } from './components/DemoxAiPanel';
import { DedicatedCourseView } from './components/DedicatedCourseView';
import { useAuth } from './context/AuthContext';
import { buildEditorPayloadFromSnippet } from './utils/demoxAi';
import {
  LanguageItem,
  OWNER_INFO,
  TutorialStep,
} from './data/curriculum';
import { FULL_COURSES, getCourseById } from './data/fullCourses';
import { LessonContextInfo } from './data/courseTypes';
import { countAllCourseLessons } from './data/courses';

const HERO_IMG = '/src/assets/images/hero_coding_studio_1797972260667.jpg';
const PROGRESS_STORAGE_KEY = 'demox_turban_completed_steps_v1';
const BOOKMARKS_STORAGE_KEY = 'demox_turban_bookmarked_languages_v1';
const THEME_STORAGE_KEY = 'demox_turban_theme_v1';

export default function App() {
  const { user, loadCloudProfile, syncProgressToCloud } = useAuth();

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [completedStepIds, setCompletedStepIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedLanguageIds, setBookmarkedLanguageIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activeLanguageId, setActiveLanguageId] = useState<string>('html');
  const [sidebarModeRequest, setSidebarModeRequest] = useState<{
    key: number;
    mode: TutorialSidebarMode;
  } | null>(null);
  const [externalEditorLoad, setExternalEditorLoad] = useState<ExternalEditorLoad | null>(null);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [openCourseId, setOpenCourseId] = useState<string | null>(null);
  const [openCourseMode, setOpenCourseMode] = useState<'lessons' | 'reference'>('lessons');
  const [courseAiSnippet, setCourseAiSnippet] = useState<{
    key: number;
    language: string;
    code: string;
  } | null>(null);
  const [activeLessonContext, setActiveLessonContext] = useState<LessonContextInfo | null>(null);

  const [cloudLoadedUid, setCloudLoadedUid] = useState<string | null>(null);
  const lastSyncedSignatureRef = useRef<string | null>(null);
  const hydrationInFlightForRef = useRef<string | null>(null);

  // Sync dark mode class & localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
  }, [darkMode]);

  // Persist local progress & bookmarks
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedStepIds));
    } catch {
      // ignore storage quota errors
    }
  }, [completedStepIds]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedLanguageIds));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedLanguageIds]);

  // Hydrate & merge progress from Firestore once per sign-in
  useEffect(() => {
    if (!user) {
      hydrationInFlightForRef.current = null;
      lastSyncedSignatureRef.current = null;
      setCloudLoadedUid(null);
      return;
    }
    if (cloudLoadedUid === user.uid || hydrationInFlightForRef.current === user.uid) {
      return;
    }
    hydrationInFlightForRef.current = user.uid;

    let cancelled = false;
    void (async () => {
      try {
        const merged = await loadCloudProfile(
          completedStepIds,
          activeLanguageId,
          bookmarkedLanguageIds
        );
        if (cancelled) return;
        if (merged) {
          lastSyncedSignatureRef.current = JSON.stringify({
            completedStepIds: merged.completedStepIds,
            activeLanguageId: merged.activeLanguageId,
            bookmarkedLanguageIds: merged.bookmarkedLanguages,
          });
          setCompletedStepIds(merged.completedStepIds);
          setActiveLanguageId(merged.activeLanguageId);
          setBookmarkedLanguageIds(merged.bookmarkedLanguages);
          setCloudLoadedUid(user.uid);
        }
      } catch (err) {
        console.error('Could not load cloud profile:', err);
      } finally {
        if (hydrationInFlightForRef.current === user.uid) {
          hydrationInFlightForRef.current = null;
        }
      }
    })();

    return () => {
      cancelled = true;
      if (hydrationInFlightForRef.current === user.uid) {
        hydrationInFlightForRef.current = null;
      }
    };
  }, [user, cloudLoadedUid, loadCloudProfile]);

  // Debounced cloud sync only after profile hydration finishes and user state changes
  useEffect(() => {
    if (!user || cloudLoadedUid !== user.uid) return;
    const signature = JSON.stringify({
      completedStepIds,
      activeLanguageId,
      bookmarkedLanguageIds,
    });
    if (signature === lastSyncedSignatureRef.current) return;

    const timer = window.setTimeout(() => {
      void syncProgressToCloud(completedStepIds, activeLanguageId, bookmarkedLanguageIds)
        .then(() => {
          lastSyncedSignatureRef.current = signature;
        })
        .catch((err) => console.error('Progress sync failed:', err));
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [
    user,
    cloudLoadedUid,
    completedStepIds,
    activeLanguageId,
    bookmarkedLanguageIds,
    syncProgressToCloud,
  ]);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleStepComplete = (stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleToggleBookmark = (languageId: string) => {
    setBookmarkedLanguageIds((prev) =>
      prev.includes(languageId) ? prev.filter((id) => id !== languageId) : [...prev, languageId]
    );
  };

  const handleQuickSelectLanguage = (id: string) => {
    setActiveLanguageId(id);
    setOpenCourseMode('lessons');
    setOpenCourseId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenReference = (id: string) => {
    setActiveLanguageId(id);
    setOpenCourseMode('reference');
    setOpenCourseId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTutorial = (language: LanguageItem) => {
    setActiveLanguageId(language.id);
    setOpenCourseMode('lessons');
    setOpenCourseId(language.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryInEditor = (language: LanguageItem) => {
    setActiveLanguageId(language.id);
    if (language.id === 'html' || language.id === 'css' || language.id === 'javascript') {
      const preset = language.steps.find((s) => s.webPreset)?.webPreset;
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'web',
        html: preset?.html,
        css: preset?.css,
        js: preset?.js,
      });
    } else {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'sandbox',
        languageId: language.id,
        sandboxCode: language.sampleCode,
      });
    }
    scrollToId('editor');
  };

  const handleLoadStepIntoEditor = (language: LanguageItem, step: TutorialStep) => {
    if (step.webPreset) {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'web',
        html: step.webPreset.html,
        css: step.webPreset.css,
        js: step.webPreset.js,
      });
    } else if (language.id === 'html' || language.id === 'css' || language.id === 'javascript') {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'web',
        html: language.id === 'html' ? step.code : undefined,
        css: language.id === 'css' ? step.code : undefined,
        js: language.id === 'javascript' ? step.code : undefined,
      });
    } else {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'sandbox',
        languageId: language.id,
        sandboxCode: step.code,
      });
    }
    scrollToId('editor');
  };

  const handleLoadReferenceExample = (language: LanguageItem, exampleCode: string) => {
    if (language.id === 'html' || language.id === 'css' || language.id === 'javascript') {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'web',
        html: language.id === 'html' ? exampleCode : undefined,
        css: language.id === 'css' ? exampleCode : undefined,
        js: language.id === 'javascript' ? exampleCode : undefined,
      });
    } else {
      setExternalEditorLoad({
        key: Date.now(),
        mode: 'sandbox',
        languageId: language.id,
        sandboxCode: exampleCode,
      });
    }
    scrollToId('editor');
  };

  const sandboxLanguageIds = FULL_COURSES
    .filter((l) => !['html', 'css', 'javascript'].includes(l.id))
    .map((l) => l.id);

  const handleLoadAiCodeIntoEditor = (language: string, code: string) => {
    if (openCourseId) {
      setCourseAiSnippet({ key: Date.now(), language, code });
      return;
    }
    const payload = buildEditorPayloadFromSnippet(
      language,
      code,
      sandboxLanguageIds,
      activeLanguageId
    );
    if (payload.mode === 'sandbox') {
      setActiveLanguageId(payload.languageId);
    }
    setExternalEditorLoad({
      key: Date.now(),
      ...payload,
    });
    scrollToId('editor');
  };

  const activeLanguageObj = getCourseById(openCourseId ?? activeLanguageId);
  const totalLessons = countAllCourseLessons();

  if (openCourseId) {
    const dedicatedCourse = getCourseById(openCourseId);
    return (
      <>
        <DedicatedCourseView
          language={dedicatedCourse}
          initialMode={openCourseMode}
          completedStepIds={completedStepIds}
          isBookmarked={bookmarkedLanguageIds.includes(dedicatedCourse.id)}
          onToggleBookmark={() => handleToggleBookmark(dedicatedCourse.id)}
          onToggleStepComplete={handleToggleStepComplete}
          onBack={() => {
            setOpenCourseId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenAi={(ctx) => {
            setActiveLessonContext(ctx);
            setAiPanelOpen(true);
          }}
          onActiveContextChange={setActiveLessonContext}
          incomingSnippet={courseAiSnippet}
        />

        <AuthModal />

        {!aiPanelOpen && (
          <button
            type="button"
            onClick={() => setAiPanelOpen(true)}
            aria-label="Open DEMOX AI coding tutor"
            className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 p-3 sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-full bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/45 text-emerald-300 font-mono text-xs font-bold shadow-[0_10px_30px_-10px_rgba(16,185,129,0.5)] transition-all duration-150 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">DEMOX AI</span>
          </button>
        )}

        <DemoxAiPanel
          open={aiPanelOpen}
          onClose={() => setAiPanelOpen(false)}
          activeLanguageId={dedicatedCourse.id}
          activeLanguageName={dedicatedCourse.name}
          lessonContext={activeLessonContext}
          onTryCodeInEditor={handleLoadAiCodeIntoEditor}
        />
      </>
    );
  }

  return (
    <div
      id="top"
      className="min-h-screen flex flex-col ambient-canvas text-[#1D1D1F] dark:text-[#F5F5F7]"
    >
      <Header
        completedCount={completedStepIds.length}
        totalCount={totalLessons}
        onOpenEditor={() => scrollToId('editor')}
        onOpenAi={() => setAiPanelOpen(true)}
      />

      <LanguageQuickBar
        activeLanguageId={activeLanguageId}
        onSelectLanguage={handleQuickSelectLanguage}
        onOpenReference={handleOpenReference}
      />

      <main className="flex-1">
        {/* Hero Section: luminous Apple Store split layout */}
        <section className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold text-[#0071E3] dark:text-[#60A5FA] text-balance">
                  Interactive Coding Academy · Founded by {OWNER_INFO.name}
                </p>

                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[58px] font-semibold tracking-tight leading-[1.06] text-[#1D1D1F] dark:text-white text-balance">
                  Learn every major language and see your code live.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                  Explore 12 programming languages with clear W3Schools-style tutorials, searchable syntax references, and a real-time browser preview editor wrapped in calm frosted glass. Sign in anytime to sync progress and save code snippets.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToId('editor')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0071E3] hover:bg-[#0062C4] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0071E3]"
                  >
                    Open Live Editor
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#tutorials"
                    className="px-5 py-3 text-sm font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-white hover:bg-white/90 dark:hover:bg-slate-800/80 transition-colors whitespace-nowrap shrink-0"
                  >
                    Start Tutorials
                  </a>

                  <button
                    type="button"
                    onClick={() => setAiPanelOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-mono font-semibold rounded-full bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/45 text-emerald-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    DEMOX AI
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <div className="w-full min-h-[280px] sm:min-h-[380px] glass-panel rounded-3xl p-2">
                  <div className="w-full h-full rounded-[20px] overflow-hidden">
                    <SafeImage
                      src={HERO_IMG}
                      alt="Modern coding study desk with monitor showing clean code beside a live website layout preview"
                      className="w-full h-full object-cover"
                      fallbackTitle="DEMOX TURBAN Studio"
                      fallbackSubtitle="Live code editor & interactive tutorials"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column unboxed overview strip */}
            <div className="mt-14 pt-8 border-t border-black/8 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-white font-display tabular-nums">
                  {FULL_COURSES.length}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Core programming languages
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-white font-display tabular-nums">
                  {totalLessons}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Full lessons across 10-chapter tracks
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-white font-display">
                  Try it live
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Real-time preview, console &amp; SQL
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#1D1D1F] dark:text-white font-display">
                  Cloud sync
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Optional Google login &amp; snippets
                </p>
              </div>
            </div>
          </div>
        </section>

        <LiveEditor
          externalLoad={externalEditorLoad}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
        />

        <LanguageExplorer
          selectedLanguageId={activeLanguageId}
          bookmarkedLanguageIds={bookmarkedLanguageIds}
          onToggleBookmark={handleToggleBookmark}
          onOpenTutorial={handleOpenTutorial}
          onTryInEditor={handleTryInEditor}
          completedStepIds={completedStepIds}
        />

        <TutorialWorkspace
          activeLanguageId={activeLanguageId}
          sidebarModeRequest={sidebarModeRequest}
          bookmarkedLanguageIds={bookmarkedLanguageIds}
          onToggleBookmark={handleToggleBookmark}
          onSelectLanguage={setActiveLanguageId}
          completedStepIds={completedStepIds}
          onToggleStepComplete={handleToggleStepComplete}
          onLoadIntoEditor={handleLoadStepIntoEditor}
          onLoadReferenceExample={handleLoadReferenceExample}
          onOpenAiWithContext={(ctx) => {
            setActiveLessonContext(ctx);
            setAiPanelOpen(true);
          }}
        />

        <CodeViewerGuide />
      </main>

      <OwnerSupportFooter />
      <AuthModal />

      {/* Floating Hacker AI launcher for DEMOX AI */}
      {!aiPanelOpen && (
        <button
          type="button"
          onClick={() => setAiPanelOpen(true)}
          aria-label="Open DEMOX AI coding tutor"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 p-3 sm:pl-3.5 sm:pr-4 sm:py-2.5 rounded-full bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/45 text-emerald-300 font-mono text-xs font-bold shadow-[0_10px_30px_-10px_rgba(16,185,129,0.5)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-emerald-400"
        >
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">DEMOX AI</span>
        </button>
      )}

      <DemoxAiPanel
        open={aiPanelOpen}
        onClose={() => setAiPanelOpen(false)}
        activeLanguageId={activeLanguageObj.id}
        activeLanguageName={activeLanguageObj.name}
        lessonContext={activeLessonContext}
        onTryCodeInEditor={handleLoadAiCodeIntoEditor}
      />
    </div>
  );
}
