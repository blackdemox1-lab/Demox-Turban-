import { FULL_COURSES } from '../fullCourses';
import { LanguageItem } from '../curriculum';
import {
  CourseChapter,
  CourseLesson,
  LessonContextInfo,
  StructuredCourse,
} from '../courseTypes';
import { HTML_COURSE } from './htmlCourse';
import { CSS_COURSE } from './cssCourse';
import { JS_COURSE } from './jsCourse';
import { PYTHON_COURSE } from './pythonCourse';
import { SQL_COURSE } from './sqlCourse';
import { CPP_COURSE } from './cppCourse';
import { JAVA_COURSE } from './javaCourse';

export const CORE_STRUCTURED_COURSES: Record<string, StructuredCourse> = {
  html: HTML_COURSE,
  css: CSS_COURSE,
  javascript: JS_COURSE,
  python: PYTHON_COURSE,
  sql: SQL_COURSE,
  cpp: CPP_COURSE,
  java: JAVA_COURSE,
};

function wrapFallbackCourse(lang: LanguageItem): StructuredCourse {
  return {
    languageId: lang.id,
    name: lang.name,
    chapters: lang.steps.map((step, idx) => ({
      id: `${lang.id}-ch-${idx + 1}`,
      number: idx + 1,
      title: step.title,
      summary: step.summary,
      lessons: [
        {
          id: step.id,
          title: step.title,
          explanation: step.summary,
          proRules: [
            step.tip,
            `Use clean ${lang.name} syntax saved with ${lang.extension} files.`,
            `Run locally with: ${lang.runCommand}`,
          ],
          code: step.code,
          lineNotes: step.lineNotes,
          tip: step.tip,
          quiz: step.quiz,
          webPreset: step.webPreset,
        },
      ],
    })),
  };
}

export const STRUCTURED_COURSES: Record<string, StructuredCourse> = FULL_COURSES.reduce<
  Record<string, StructuredCourse>
>((acc, lang) => {
  acc[lang.id] = CORE_STRUCTURED_COURSES[lang.id] ?? wrapFallbackCourse(lang);
  return acc;
}, {});

export function getStructuredCourse(languageId: string): StructuredCourse {
  return STRUCTURED_COURSES[languageId] ?? STRUCTURED_COURSES.html;
}

export function flattenCourseLessons(course: StructuredCourse): Array<{
  chapter: CourseChapter;
  lesson: CourseLesson;
  chapterIndex: number;
  lessonIndex: number;
  globalIndex: number;
}> {
  const flat: Array<{
    chapter: CourseChapter;
    lesson: CourseLesson;
    chapterIndex: number;
    lessonIndex: number;
    globalIndex: number;
  }> = [];
  let globalIndex = 0;

  course.chapters.forEach((chapter, chapterIndex) => {
    chapter.lessons.forEach((lesson, lessonIndex) => {
      flat.push({ chapter, lesson, chapterIndex, lessonIndex, globalIndex });
      globalIndex += 1;
    });
  });

  return flat;
}

export function countLanguageLessons(languageId: string): number {
  const course = getStructuredCourse(languageId);
  return course.chapters.reduce((sum, ch) => sum + ch.lessons.length, 0);
}

export function countAllCourseLessons(): number {
  return FULL_COURSES.reduce((sum, lang) => sum + countLanguageLessons(lang.id), 0);
}

export function findLessonLocation(
  course: StructuredCourse,
  lessonId: string
): { chapterIndex: number; lessonIndex: number; chapter: CourseChapter; lesson: CourseLesson } | null {
  for (let cIdx = 0; cIdx < course.chapters.length; cIdx += 1) {
    const chapter = course.chapters[cIdx];
    const lIdx = chapter.lessons.findIndex((l) => l.id === lessonId);
    if (lIdx !== -1) {
      return { chapterIndex: cIdx, lessonIndex: lIdx, chapter, lesson: chapter.lessons[lIdx] };
    }
  }
  return null;
}

export function buildLessonContext(
  course: StructuredCourse,
  chapter: CourseChapter,
  lesson: CourseLesson
): LessonContextInfo {
  return {
    languageId: course.languageId,
    languageName: course.name,
    chapterNumber: chapter.number,
    chapterTitle: chapter.title,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
  };
}

export interface FilteredChapterResult {
  chapter: CourseChapter;
  chapterMatches: boolean;
  lessons: CourseLesson[];
}

export function searchCurriculumChapters(
  course: StructuredCourse,
  rawQuery: string
): FilteredChapterResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    return course.chapters.map((chapter) => ({
      chapter,
      chapterMatches: false,
      lessons: chapter.lessons,
    }));
  }

  const results: FilteredChapterResult[] = [];
  for (const chapter of course.chapters) {
    const chLabel = `chapter ${chapter.number} ${chapter.title} ${chapter.summary}`.toLowerCase();
    const chapterMatches = chLabel.includes(q);
    const matchingLessons = chapter.lessons.filter((lesson) => {
      const hay = `${lesson.title} ${lesson.explanation} ${lesson.proRules.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (chapterMatches) {
      results.push({
        chapter,
        chapterMatches: true,
        lessons: matchingLessons.length > 0 ? matchingLessons : chapter.lessons,
      });
    } else if (matchingLessons.length > 0) {
      results.push({
        chapter,
        chapterMatches: false,
        lessons: matchingLessons,
      });
    }
  }

  return results;
}

export function matchLanguagesByQuery(
  languages: LanguageItem[],
  rawQuery: string
): LanguageItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return languages;

  return languages.filter((lang) => {
    const hay = `${lang.id} ${lang.name} ${lang.shortLabel} ${lang.extension} ${lang.tagline} ${lang.category}`.toLowerCase();
    return hay.includes(q);
  });
}
