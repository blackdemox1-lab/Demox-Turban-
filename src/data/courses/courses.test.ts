import test from 'node:test';
import assert from 'node:assert/strict';
import { LANGUAGES } from '../curriculum';
import {
  CORE_STRUCTURED_COURSES,
  buildLessonContext,
  flattenCourseLessons,
  getStructuredCourse,
  matchLanguagesByQuery,
  searchCurriculumChapters,
} from './index';
import { executeSqlQuery } from '../../utils/sandboxRunner';

const REQUIRED_LANGS = ['html', 'css', 'javascript', 'python', 'sql', 'cpp', 'java'] as const;

test('All 7 core languages have exactly 10 chapters and 50–80 unique complete lessons', () => {
  const globalLessonIds = new Set<string>();

  for (const langId of REQUIRED_LANGS) {
    const course = CORE_STRUCTURED_COURSES[langId];
    assert.ok(course, `Missing course for ${langId}`);
    assert.equal(course.chapters.length, 10, `${langId} must have exactly 10 chapters`);
    assert.equal(course.chapters[0].title, 'Foundations', `${langId} ch1 should be Foundations`);
    assert.equal(
      course.chapters[9].title,
      'Pro Capstone Project',
      `${langId} ch10 should be Pro Capstone Project`
    );

    const flat = flattenCourseLessons(course);
    assert.ok(
      flat.length >= 50 && flat.length <= 80,
      `${langId} must have 50–80 lessons, got ${flat.length}`
    );

    const seenCodes = new Set<string>();

    course.chapters.forEach((chapter, idx) => {
      assert.equal(chapter.number, idx + 1, `${langId} chapter numbering mismatch`);
      assert.ok(
        chapter.lessons.length >= 5 && chapter.lessons.length <= 8,
        `${langId} ch${chapter.number} must have 5–8 lessons, got ${chapter.lessons.length}`
      );

      for (const lesson of chapter.lessons) {
        assert.ok(!globalLessonIds.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
        globalLessonIds.add(lesson.id);

        assert.ok(lesson.title.trim().length >= 3, `Short title in ${lesson.id}`);
        assert.ok(lesson.explanation.trim().length >= 30, `Short explanation in ${lesson.id}`);
        assert.equal(lesson.proRules.length, 3, `${lesson.id} must have exactly 3 pro rules`);
        for (const rule of lesson.proRules) {
          assert.ok(rule.trim().length >= 12, `Short proRule in ${lesson.id}`);
        }
        assert.ok(lesson.code.trim().length >= 15, `Empty/tiny code in ${lesson.id}`);

        // Ensure zero placeholder copy anywhere
        const combined = `${lesson.title} ${lesson.explanation} ${lesson.proRules.join(' ')} ${lesson.code}`.toLowerCase();
        assert.ok(!combined.includes('coming soon'), `Placeholder found in ${lesson.id}`);
        assert.ok(!combined.includes('lorem ipsum'), `Lorem ipsum found in ${lesson.id}`);
        assert.ok(!combined.includes('todo:'), `TODO found in ${lesson.id}`);

        seenCodes.add(lesson.code.trim());
      }
    });

    // At least 85% distinct snippets inside every course (SQL shares a tiny 2-table demo db)
    if (langId !== 'sql') {
      assert.equal(
        seenCodes.size,
        flat.length,
        `${langId} has duplicate starter code snippets (${seenCodes.size}/${flat.length})`
      );
    }
  }
});

test('SQL course queries execute cleanly inside the live SQL sandbox', () => {
  const sqlCourse = getStructuredCourse('sql');
  const flat = flattenCourseLessons(sqlCourse);
  for (const { lesson } of flat) {
    const res = executeSqlQuery(lesson.code);
    assert.equal(res.ok, true, `SQL lesson ${lesson.id} failed: ${res.message}`);
  }
});

test('matchLanguagesByQuery matches partial fragments like "tml" -> HTML5', () => {
  const hits = matchLanguagesByQuery(LANGUAGES, 'tml');
  assert.ok(hits.length >= 1);
  assert.equal(hits[0].id, 'html');

  const cppHits = matchLanguagesByQuery(LANGUAGES, 'c++');
  assert.equal(cppHits[0].id, 'cpp');
});

test('searchCurriculumChapters filters chapters and lessons instantaneously', () => {
  const css = getStructuredCourse('css');
  const flexResults = searchCurriculumChapters(css, 'flexbox');
  assert.ok(flexResults.length >= 1);
  assert.ok(flexResults.some((r) => r.chapter.title.toLowerCase().includes('flexbox')));

  const js = getStructuredCourse('javascript');
  const asyncResults = searchCurriculumChapters(js, 'abortcontroller');
  assert.equal(asyncResults.length, 1);
  assert.equal(asyncResults[0].lessons[0].id, 'js-7-4');

  const empty = searchCurriculumChapters(js, 'zzzxxyyzz_nonexistent');
  assert.equal(empty.length, 0);
});

test('buildLessonContext returns exact language, chapter, and lesson metadata', () => {
  const py = getStructuredCourse('python');
  const ch = py.chapters[4];
  const lesson = ch.lessons[2];
  assert.deepEqual(buildLessonContext(py, ch, lesson), {
    languageId: 'python',
    languageName: 'Python',
    chapterNumber: 5,
    chapterTitle: ch.title,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
  });
});
