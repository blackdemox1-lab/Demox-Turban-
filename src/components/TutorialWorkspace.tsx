import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Play,
  Search,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { LanguageItem, TutorialStep } from '../data/curriculum';
import { FULL_COURSES } from '../data/fullCourses';
import { CourseChapter, CourseLesson, LessonContextInfo } from '../data/courseTypes';
import {
  buildLessonContext,
  countAllCourseLessons,
  flattenCourseLessons,
  getStructuredCourse,
} from '../data/courses';
import { filterReferenceEntries } from '../data/references';
import { CourseAccordionSidebar } from './CourseAccordionSidebar';

export type TutorialSidebarMode = 'lessons' | 'reference';

interface TutorialWorkspaceProps {
  activeLanguageId: string;
  sidebarModeRequest?: { key: number; mode: TutorialSidebarMode } | null;
  bookmarkedLanguageIds: string[];
  onToggleBookmark: (languageId: string) => void;
  onSelectLanguage: (id: string) => void;
  completedStepIds: string[];
  onToggleStepComplete: (stepId: string) => void;
  onLoadIntoEditor: (language: LanguageItem, step: TutorialStep) => void;
  onLoadReferenceExample: (language: LanguageItem, exampleCode: string) => void;
  onOpenAiWithContext: (context: LessonContextInfo) => void;
}

export const TutorialWorkspace: React.FC<TutorialWorkspaceProps> = ({
  activeLanguageId,
  sidebarModeRequest,
  bookmarkedLanguageIds,
  onToggleBookmark,
  onSelectLanguage,
  completedStepIds,
  onToggleStepComplete,
  onLoadIntoEditor,
  onLoadReferenceExample,
  onOpenAiWithContext,
}) => {
  const language = FULL_COURSES.find((l) => l.id === activeLanguageId) || FULL_COURSES[0];
  const course = useMemo(() => getStructuredCourse(language.id), [language.id]);
  const flatLessons = useMemo(() => flattenCourseLessons(course), [course]);

  const [activeLessonId, setActiveLessonId] = useState<string>(
    flatLessons[0]?.lesson.id ?? ''
  );
  const [expandedChapterIds, setExpandedChapterIds] = useState<string[]>(() =>
    course.chapters[0] ? [course.chapters[0].id] : []
  );
  const [sidebarMode, setSidebarMode] = useState<TutorialSidebarMode>('lessons');
  const [refQuery, setRefQuery] = useState('');
  const [copiedSyntax, setCopiedSyntax] = useState<string | null>(null);

  useEffect(() => {
    const first = flatLessons[0];
    if (first) {
      setActiveLessonId(first.lesson.id);
      setExpandedChapterIds([first.chapter.id]);
    }
    setRefQuery('');
  }, [activeLanguageId]);

  useEffect(() => {
    if (!sidebarModeRequest) return;
    setSidebarMode(sidebarModeRequest.mode);
  }, [sidebarModeRequest]);

  const activeEntry = useMemo(
    () => flatLessons.find((f) => f.lesson.id === activeLessonId) ?? flatLessons[0],
    [flatLessons, activeLessonId]
  );

  const chapter = activeEntry.chapter;
  const lesson = activeEntry.lesson;
  const globalIndex = activeEntry.globalIndex;
  const isCompleted = completedStepIds.includes(lesson.id);
  const isBookmarked = bookmarkedLanguageIds.includes(language.id);

  const totalLessonsAll = useMemo(() => countAllCourseLessons(), []);
  const overallDone = completedStepIds.length;
  const overallPct = Math.round((Math.min(overallDone, totalLessonsAll) / Math.max(1, totalLessonsAll)) * 100);

  const filteredRefs = useMemo(
    () => filterReferenceEntries(language.id, refQuery),
    [language.id, refQuery]
  );

  const lessonContext = useMemo(
    () => buildLessonContext(course, chapter, lesson),
    [course, chapter, lesson]
  );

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
  };

  const handleLoadCurrentIntoEditor = () => {
    const adaptedStep: TutorialStep = {
      id: lesson.id,
      title: lesson.title,
      summary: lesson.explanation,
      code: lesson.code,
      lineNotes: lesson.lineNotes ?? [],
      tip: lesson.proRules[0],
      quiz: lesson.quiz ?? language.steps[0].quiz,
      webPreset: lesson.webPreset,
    };
    onLoadIntoEditor(language, adaptedStep);
  };

  const handleCopySyntax = async (syntax: string) => {
    try {
      await navigator.clipboard.writeText(syntax);
      setCopiedSyntax(syntax);
      window.setTimeout(() => setCopiedSyntax(null), 1500);
    } catch {
      setCopiedSyntax(null);
    }
  };

  return (
    <section id="tutorials" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white text-balance">
              Full 10-chapter courses &amp; quick reference
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Expand any chapter in the sidebar tree, search across 50+ lessons per core language, study the 3 key rules, and launch working code directly in the live editor.
            </p>
          </div>

          <div className="w-full lg:w-64 shrink-0 glass-subtle rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300 mb-2 tabular-nums">
              <span>Overall progress</span>
              <span>
                {Math.min(overallDone, totalLessonsAll)}/{totalLessonsAll} ({overallPct}%)
              </span>
            </div>
            <div className="h-2 w-full bg-black/8 dark:bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0071E3] rounded-full transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${Math.max(0.02, Math.min(overallDone, totalLessonsAll) / Math.max(1, totalLessonsAll))})`,
                }}
              />
            </div>
          </div>
        </div>

        {/* W3Schools-style Layout: Accordion Sidebar + Active Lesson Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside
            aria-label={`${language.name} tutorial menu`}
            className="lg:col-span-4 xl:col-span-3 glass-panel rounded-3xl p-4 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/8 dark:border-white/10">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Active syllabus</p>
                <h3 className="text-base font-semibold text-[#1D1D1F] dark:text-white truncate">
                  {language.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onToggleBookmark(language.id)}
                aria-label={
                  isBookmarked ? `Remove ${language.name} bookmark` : `Bookmark ${language.name}`
                }
                aria-pressed={isBookmarked}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  isBookmarked
                    ? 'bg-[#0071E3]/15 text-[#0071E3] dark:text-[#60A5FA]'
                    : 'text-slate-400 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            </div>

            <label className="sr-only" htmlFor="tutorial-language-select">
              Choose tutorial language
            </label>
            <select
              id="tutorial-language-select"
              value={language.id}
              onChange={(e) => onSelectLanguage(e.target.value)}
              className="w-full px-3 py-2 text-xs font-semibold rounded-xl glass-subtle text-[#1D1D1F] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            >
              {FULL_COURSES.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.name} ({lang.extension})
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/8">
              <button
                type="button"
                onClick={() => setSidebarMode('lessons')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  sidebarMode === 'lessons'
                    ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                Syllabus ({course.chapters.length})
              </button>
              <button
                type="button"
                onClick={() => setSidebarMode('reference')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  sidebarMode === 'reference'
                    ? 'bg-white dark:bg-slate-800 text-[#1D1D1F] dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#1D1D1F] dark:hover:text-white'
                }`}
              >
                Reference
              </button>
            </div>

            {sidebarMode === 'lessons' ? (
              <CourseAccordionSidebar
                course={course}
                activeLessonId={lesson.id}
                completedStepIds={completedStepIds}
                expandedChapterIds={expandedChapterIds}
                onToggleChapter={handleToggleChapter}
                onSelectLesson={handleSelectLesson}
              />
            ) : (
              <div className="space-y-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={refQuery}
                    onChange={(e) => setRefQuery(e.target.value)}
                    placeholder={`Search ${language.shortLabel} syntax...`}
                    aria-label={`Search ${language.name} reference`}
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl glass-subtle text-[#1D1D1F] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
                  />
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Showing {filteredRefs.length} quick-reference entries in the panel to the right.
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-black/8 dark:border-white/10">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Run locally
              </p>
              <code className="block mt-1.5 px-3 py-2 text-[11px] bg-slate-900/90 text-slate-100 rounded-xl font-mono overflow-x-auto">
                {language.runCommand}
              </code>
            </div>
          </aside>

          {/* Main Lesson / Reference Stage */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {sidebarMode === 'reference' ? (
              <div className="glass-panel rounded-3xl overflow-hidden">
                <div className="px-6 py-5 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#0071E3] dark:text-[#60A5FA]">
                      Quick Reference · {language.name}
                    </p>
                    <h3 className="text-xl font-semibold text-[#1D1D1F] dark:text-white mt-0.5">
                      Common syntax &amp; live examples
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSidebarMode('lessons')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-100 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Back to syllabus
                  </button>
                </div>

                {filteredRefs.length === 0 ? (
                  <div className="p-12 text-center text-sm text-slate-600 dark:text-slate-300">
                    No reference entries matched &ldquo;{refQuery}&rdquo;.
                  </div>
                ) : (
                  <div className="divide-y divide-black/6 dark:divide-white/8">
                    {filteredRefs.map((entry) => (
                      <div
                        key={entry.syntax}
                        className="p-5 sm:p-6 flex flex-col gap-3 hover:bg-white/40 dark:hover:bg-white/5 transition-colors"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <code className="text-sm font-mono font-semibold text-[#0071E3] dark:text-[#60A5FA]">
                              {entry.syntax}
                            </code>
                            <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                              {entry.summary}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => void handleCopySyntax(entry.syntax)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full glass-subtle text-[#1D1D1F] dark:text-slate-200 hover:bg-white/90 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                            >
                              {copiedSyntax === entry.syntax ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copy
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => onLoadReferenceExample(language, entry.example)}
                              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#0071E3] hover:bg-[#0062C4] text-white transition-colors cursor-pointer"
                            >
                              <Play className="w-3 h-3" />
                              Try it Yourself
                            </button>
                          </div>
                        </div>

                        <pre className="p-3.5 rounded-2xl bg-[#0F172A] text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto code-scroll">
                          {entry.example}
                        </pre>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-panel rounded-3xl overflow-hidden">
                <div className="px-6 py-5 border-b border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA] uppercase tracking-wide">
                      {language.name} · Ch {chapter.number}: {chapter.title} · Lesson{' '}
                      {globalIndex + 1} of {flatLessons.length}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] dark:text-white mt-0.5">
                      {lesson.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenAiWithContext(lessonContext)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-semibold text-emerald-300 bg-[#07140E] hover:bg-[#0D2419] border border-emerald-500/40 rounded-full transition-colors cursor-pointer"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Ask Demox AI
                    </button>

                    <button
                      type="button"
                      onClick={handleLoadCurrentIntoEditor}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0071E3] hover:bg-[#0062C4] rounded-full transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      Open in Live Editor
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed max-w-3xl">
                    {lesson.explanation}
                  </p>

                  <div className="rounded-2xl glass-subtle p-4 space-y-2.5 border border-[#0071E3]/15">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0071E3] dark:text-[#60A5FA]">
                      <ShieldCheck className="w-4 h-4" />
                      3 Key Syntax &amp; Engineering Rules
                    </div>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-[#1D1D1F] dark:text-slate-100">
                      {lesson.proRules.map((rule, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="w-5 h-5 rounded-full bg-[#0071E3]/12 text-[#0071E3] dark:text-[#60A5FA] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                            {rIdx + 1}
                          </span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <pre className="p-4 sm:p-5 rounded-2xl bg-[#0B1120] text-slate-100 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto code-scroll">
                    <code>{lesson.code}</code>
                  </pre>

                  <div className="pt-4 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={globalIndex === 0}
                      onClick={() => {
                        const prev = flatLessons[globalIndex - 1];
                        if (prev) handleSelectLesson(prev.chapter, prev.lesson);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full glass-subtle disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStepComplete(lesson.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                        isCompleted
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          : 'glass-subtle text-[#1D1D1F] dark:text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      {isCompleted ? 'Completed' : 'Mark lesson complete'}
                    </button>

                    <button
                      type="button"
                      disabled={globalIndex >= flatLessons.length - 1}
                      onClick={() => {
                        const next = flatLessons[globalIndex + 1];
                        if (next) handleSelectLesson(next.chapter, next.lesson);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full bg-[#1D1D1F] dark:bg-[#0071E3] text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Next
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
