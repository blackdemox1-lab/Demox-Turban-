import { QuizQuestion } from './curriculum';

export interface CourseLineNote {
  line: number;
  note: string;
}

export interface CourseWebPreset {
  html: string;
  css: string;
  js: string;
}

export interface LessonCodeExample {
  id: string;
  label: string;
  title: string;
  description: string;
  code: string;
  webPreset?: CourseWebPreset;
}

export interface LessonBreakdownItem {
  token: string;
  meaning: string;
}

export interface LessonExercise {
  prompt: string;
  hint: string;
  goal: string;
}

export interface CourseLesson {
  id: string;
  title: string;
  explanation: string;
  proRules: [string, string, string];
  code: string;
  whyItMatters?: string;
  breakdown?: LessonBreakdownItem[];
  commonMistakes?: string[];
  examples?: LessonCodeExample[];
  exercise?: LessonExercise;
  lineNotes?: CourseLineNote[];
  tip?: string;
  quiz?: QuizQuestion;
  webPreset?: CourseWebPreset;
}

export interface EnrichedCourseLesson extends CourseLesson {
  whyItMatters: string;
  breakdown: LessonBreakdownItem[];
  commonMistakes: string[];
  examples: LessonCodeExample[];
  exercise: LessonExercise;
  quiz: QuizQuestion;
}

export interface CourseChapter {
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: CourseLesson[];
}

export interface StructuredCourse {
  languageId: string;
  name: string;
  chapters: CourseChapter[];
}

export interface LessonContextInfo {
  languageId: string;
  languageName: string;
  chapterNumber: number;
  chapterTitle: string;
  lessonId: string;
  lessonTitle: string;
}
