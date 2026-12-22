import React, { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, BookOpen, Play, Search } from 'lucide-react';
import {
  DifficultyLevel,
  LanguageCategory,
  LanguageItem,
} from '../data/curriculum';
import { FULL_COURSES } from '../data/fullCourses';
import { flattenCourseLessons, getStructuredCourse } from '../data/courses';

interface LanguageExplorerProps {
  selectedLanguageId: string;
  bookmarkedLanguageIds: string[];
  onToggleBookmark: (languageId: string) => void;
  onOpenTutorial: (language: LanguageItem) => void;
  onTryInEditor: (language: LanguageItem) => void;
  completedStepIds: string[];
}

const CATEGORIES: LanguageCategory[] = [
  'All',
  'Web',
  'Data & Backend',
  'Systems',
  'Mobile & Scripting',
];

export const LanguageExplorer: React.FC<LanguageExplorerProps> = ({
  selectedLanguageId,
  bookmarkedLanguageIds,
  onToggleBookmark,
  onOpenTutorial,
  onTryInEditor,
  completedStepIds,
}) => {
  const [category, setCategory] = useState<LanguageCategory>('All');
  const [difficulty, setDifficulty] = useState<'All' | DifficultyLevel>('All');
  const [query, setQuery] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FULL_COURSES.filter((lang) => {
      if (onlyBookmarks && !bookmarkedLanguageIds.includes(lang.id)) return false;
      if (category !== 'All' && lang.category !== category) return false;
      if (difficulty !== 'All' && lang.difficulty !== difficulty) return false;
      if (q) {
        const hay = `${lang.name} ${lang.tagline} ${lang.description} ${lang.usedFor.join(' ')} ${lang.extension}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [category, difficulty, query, onlyBookmarks, bookmarkedLanguageIds]);

  return (
    <section id="languages" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] dark:text-white text-balance">
              Explore all 12 programming languages
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Structured like a fast developer handbook: pick any language to open its step-by-step tutorial, bookmark favorites to your account, or launch a live snippet immediately.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search languages..."
              aria-label="Search programming languages"
              className="w-full pl-10 pr-4 py-2.5 text-sm glass-subtle rounded-full text-[#1D1D1F] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
            />
          </div>
        </div>

        {/* Interactive Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-black/8 dark:border-white/10">
          <div
            className="flex flex-wrap items-center gap-1 p-1 glass-subtle rounded-full w-fit"
            role="tablist"
            aria-label="Filter languages by category"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#0071E3] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#1D1D1F] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <button
              type="button"
              onClick={() => setOnlyBookmarks((b) => !b)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-colors whitespace-nowrap cursor-pointer ${
                onlyBookmarks
                  ? 'bg-[#0071E3]/12 border-[#0071E3]/40 text-[#0071E3] dark:text-[#60A5FA]'
                  : 'glass-subtle border-transparent text-slate-700 dark:text-slate-300 hover:text-[#0071E3]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarks ? 'fill-current' : ''}`} />
              Saved ({bookmarkedLanguageIds.length})
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="difficulty-filter" className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Level:
              </label>
              <select
                id="difficulty-filter"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'All' | DifficultyLevel)}
                className="px-3 py-1.5 text-xs font-medium glass-subtle rounded-full text-[#1D1D1F] dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              >
                <option value="All">All levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
        </div>

        {/* Frosted Languages Grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel py-16 text-center rounded-3xl">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {onlyBookmarks
                ? 'No bookmarked languages match your filter yet.'
                : `No languages matched "${query}".`}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setDifficulty('All');
                setOnlyBookmarks(false);
              }}
              className="mt-3 text-sm font-semibold text-[#0071E3] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((lang) => {
              const isSelected = lang.id === selectedLanguageId;
              const isBookmarked = bookmarkedLanguageIds.includes(lang.id);
              const structured = getStructuredCourse(lang.id);
              const allLessons = flattenCourseLessons(structured);
              const doneCount = allLessons.filter(({ lesson }) =>
                completedStepIds.includes(lesson.id)
              ).length;
              const pct = allLessons.length
                ? Math.round((doneCount / allLessons.length) * 100)
                : 0;
              return (
                <article
                  key={lang.id}
                  className={`glass-panel flex flex-col justify-between p-6 rounded-3xl transition-transform duration-200 hover:-translate-y-0.5 ${
                    isSelected ? 'ring-2 ring-[#0071E3]/60' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {lang.category}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          {lang.difficulty}
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{lang.extension}</span>
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold text-[#1D1D1F] dark:text-white">
                          {lang.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(lang.id)}
                        aria-label={isBookmarked ? `Remove ${lang.name} bookmark` : `Bookmark ${lang.name}`}
                        aria-pressed={isBookmarked}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                          isBookmarked
                            ? 'bg-[#0071E3]/14 text-[#0071E3] dark:text-[#60A5FA]'
                            : 'text-slate-400 hover:text-[#1D1D1F] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lang.description}
                    </p>

                    <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-[#1D1D1F] dark:text-slate-200">Uses:</span>{' '}
                      {lang.usedFor.join(' · ')}
                    </p>

                    {/* Thin completion bar */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5 tabular-nums">
                        <span>{structured.chapters.length} chapters · {allLessons.length} lessons</span>
                        <span>
                          {doneCount}/{allLessons.length} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#0071E3] rounded-full transition-transform duration-300 origin-left"
                          style={{ transform: `scaleX(${Math.max(0.02, doneCount / Math.max(1, allLessons.length))})` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/8 dark:border-white/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onTryInEditor(lang)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] dark:text-slate-200 hover:text-[#0071E3] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Try it Yourself
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenTutorial(lang)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Learn
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
