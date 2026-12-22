import { LANGUAGES, LanguageItem } from './curriculum';
import { EXTRA_WEB_COURSES } from './extraCoursesWeb';
import { EXTRA_SYSTEMS_COURSES } from './extraCoursesSystems';

const EXTRA_BY_LANGUAGE = {
  ...EXTRA_WEB_COURSES,
  ...EXTRA_SYSTEMS_COURSES,
};

export const FULL_COURSES: LanguageItem[] = LANGUAGES.map((lang) => {
  const extras = EXTRA_BY_LANGUAGE[lang.id] ?? [];
  return {
    ...lang,
    steps: [...lang.steps, ...extras],
  };
});

export function getCourseById(languageId: string): LanguageItem {
  return FULL_COURSES.find((lang) => lang.id === languageId) ?? FULL_COURSES[0];
}
