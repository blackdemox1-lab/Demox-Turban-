import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, Search, X } from 'lucide-react';
import { CourseChapter, CourseLesson, StructuredCourse } from '../data/courseTypes';
import { searchCurriculumChapters } from '../data/courses';

interface CourseAccordionSidebarProps {
  course: StructuredCourse;
  activeLessonId: string;
  completedStepIds: string[];
  expandedChapterIds: string[];
  onToggleChapter: (chapterId: string) => void;
  onSelectLesson: (chapter: CourseChapter, lesson: CourseLesson) => void;
  fillHeight?: boolean;
}

export const CourseAccordionSidebar: React.FC<CourseAccordionSidebarProps> = ({
  course,
  activeLessonId,
  completedStepIds,
  expandedChapterIds,
  onToggleChapter,
  onSelectLesson,
  fillHeight = false,
}) => {
  const [query, setQuery] = useState('');

  const filteredChapters = useMemo(
    () => searchCurriculumChapters(course, query),
    [course, query]
  );

  const isSearching = query.trim().length > 0;
  const totalMatches = filteredChapters.reduce((sum, item) => sum + item.lessons.length, 0);

  return (
    <div className={fillHeight ? 'flex flex-col flex-1 min-h-0 space-y-3' : 'space-y-3'}>
      {/* Instant sidebar search */}
      <div className="relative shrink-0">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Filter ${course.name} lessons...`}
          aria-label={`Search ${course.name} chapters and lessons`}
          className="w-full pl-8 pr-8 py-2 rounded-xl bg-white/80 dark:bg-slate-900/75 border border-black/10 dark:border-white/10 text-xs text-[#1D1D1F] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
        />
        {isSearching && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear lesson search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {isSearching && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1 tabular-nums shrink-0">
          {totalMatches} {totalMatches === 1 ? 'lesson' : 'lessons'} found across{' '}
          {filteredChapters.length} {filteredChapters.length === 1 ? 'chapter' : 'chapters'}
        </p>
      )}

      {/* Collapsible Chapter -> Lesson Tree */}
      <nav
        aria-label={`${course.name} syllabus tree`}
        className={`overflow-y-auto code-scroll space-y-1.5 pr-1 ${
          fillHeight ? 'flex-1 min-h-0' : 'max-h-[540px]'
        }`}
      >
        {filteredChapters.length === 0 ? (
          <div className="py-8 px-3 text-center text-xs text-slate-500 dark:text-slate-400">
            No chapters or lessons matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          filteredChapters.map(({ chapter, lessons }) => {
            const expanded = isSearching || expandedChapterIds.includes(chapter.id);
            const chDoneCount = chapter.lessons.filter((l) =>
              completedStepIds.includes(l.id)
            ).length;
            const chComplete =
              chapter.lessons.length > 0 && chDoneCount === chapter.lessons.length;
            const hasActiveLesson = chapter.lessons.some((l) => l.id === activeLessonId);

            return (
              <div
                key={chapter.id}
                className={`rounded-2xl border transition-colors ${
                  hasActiveLesson
                    ? 'border-[#0071E3]/30 bg-[#0071E3]/[0.04] dark:bg-[#0071E3]/[0.08]'
                    : 'border-black/6 dark:border-white/8 bg-white/40 dark:bg-slate-900/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleChapter(chapter.id)}
                  aria-expanded={expanded}
                  aria-controls={`panel-${chapter.id}`}
                  className="w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 rounded-2xl hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0071E3] dark:text-[#60A5FA]">
                        Chapter {chapter.number}
                      </span>
                      {chComplete && (
                        <CheckCircle2
                          className="w-3 h-3 text-emerald-500 shrink-0"
                          aria-label="Chapter completed"
                        />
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[#1D1D1F] dark:text-slate-100 leading-snug truncate">
                      {chapter.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      {chDoneCount}/{chapter.lessons.length}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Smooth Accordion Body */}
                <div
                  id={`panel-${chapter.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="px-2 pb-2 pt-0.5 space-y-0.5">
                      {lessons.map((lesson, idx) => {
                        const isActive = lesson.id === activeLessonId;
                        const isDone = completedStepIds.includes(lesson.id);

                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => onSelectLesson(chapter, lesson)}
                              aria-current={isActive ? 'page' : undefined}
                              className={`w-full text-left px-2.5 py-2 rounded-xl flex items-start gap-2 text-xs transition-colors cursor-pointer ${
                                isActive
                                  ? 'bg-[#0071E3] text-white font-semibold shadow-sm'
                                  : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/8'
                              }`}
                            >
                              {isDone ? (
                                <CheckCircle2
                                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                    isActive ? 'text-white' : 'text-emerald-500'
                                  }`}
                                />
                              ) : (
                                <Circle
                                  className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                    isActive ? 'text-white/80' : 'text-slate-400'
                                  }`}
                                />
                              )}
                              <span className="leading-snug min-w-0">
                                <span
                                  className={`mr-1 tabular-nums ${
                                    isActive ? 'text-white/80' : 'text-slate-400'
                                  }`}
                                >
                                  {chapter.number}.{idx + 1}
                                </span>
                                {lesson.title}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );
};
