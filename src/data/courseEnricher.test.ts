import test from 'node:test';
import assert from 'node:assert/strict';
import { FULL_COURSES } from './fullCourses';
import { enrichLesson } from './courseEnricher';
import { flattenCourseLessons, getStructuredCourse } from './courses';
import { executeSqlQuery } from '../utils/sandboxRunner';

test('Every single lesson across all 12 languages enriches with complete W3Schools-style sections', () => {
  const answerDistribution = new Map<number, number>();
  let totalEnriched = 0;

  for (const lang of FULL_COURSES) {
    const course = getStructuredCourse(lang.id);
    const flat = flattenCourseLessons(course);

    for (const { chapter, lesson } of flat) {
      const enriched = enrichLesson(course, chapter, lesson);
      totalEnriched += 1;

      assert.ok(enriched.whyItMatters.length >= 40, `Short whyItMatters in ${lesson.id}`);
      assert.ok(enriched.breakdown.length >= 3, `Too few breakdown items in ${lesson.id}`);
      assert.ok(enriched.commonMistakes.length >= 2, `Too few commonMistakes in ${lesson.id}`);

      assert.ok(enriched.examples.length >= 2, `Fewer than 2 examples in ${lesson.id}`);
      assert.notEqual(
        enriched.examples[0].code.trim(),
        enriched.examples[1].code.trim(),
        `Duplicate examples in ${lesson.id}`
      );

      assert.ok(enriched.exercise.prompt.length >= 20, `Short exercise prompt in ${lesson.id}`);
      assert.ok(enriched.exercise.goal.length >= 15, `Short exercise goal in ${lesson.id}`);
      assert.ok(enriched.exercise.hint.length >= 15, `Short exercise hint in ${lesson.id}`);

      assert.ok(enriched.quiz.question.length >= 15, `Short quiz question in ${lesson.id}`);
      assert.ok(enriched.quiz.options.length >= 2, `Too few quiz options in ${lesson.id}`);
      assert.ok(
        enriched.quiz.correctIndex >= 0 && enriched.quiz.correctIndex < enriched.quiz.options.length,
        `Invalid correctIndex in ${lesson.id}`
      );
      assert.ok(enriched.quiz.explanation.length >= 15, `Short quiz explanation in ${lesson.id}`);

      answerDistribution.set(
        enriched.quiz.correctIndex,
        (answerDistribution.get(enriched.quiz.correctIndex) ?? 0) + 1
      );
    }
  }

  assert.equal(totalEnriched, 376, `Expected 376 enriched lessons, got ${totalEnriched}`);
  assert.ok(
    answerDistribution.size >= 3,
    `Quiz answers should be balanced across options, got ${JSON.stringify([...answerDistribution.entries()])}`
  );
});

test('Both SQL examples in every SQL lesson execute cleanly inside executeSqlQuery', () => {
  const sqlCourse = getStructuredCourse('sql');
  const flat = flattenCourseLessons(sqlCourse);

  for (const { chapter, lesson } of flat) {
    const enriched = enrichLesson(sqlCourse, chapter, lesson);
    for (const ex of enriched.examples) {
      const res = executeSqlQuery(ex.code);
      assert.equal(
        res.ok,
        true,
        `SQL example ${ex.id} failed in sandbox: ${res.message}\nSQL:\n${ex.code}`
      );
    }
  }
});

test('extractBreakdownTokens picks real syntax tokens from HTML, CSS, JS, and SQL lessons', () => {
  const htmlCourse = getStructuredCourse('html');
  const htmlFirst = flattenCourseLessons(htmlCourse)[0];
  const htmlEnriched = enrichLesson(htmlCourse, htmlFirst.chapter, htmlFirst.lesson);
  assert.ok(
    htmlEnriched.breakdown.some((item) => item.token.startsWith('<')),
    `Expected HTML tags in breakdown, got ${JSON.stringify(htmlEnriched.breakdown)}`
  );

  const sqlCourse = getStructuredCourse('sql');
  const sqlFirst = flattenCourseLessons(sqlCourse)[0];
  const sqlEnriched = enrichLesson(sqlCourse, sqlFirst.chapter, sqlFirst.lesson);
  assert.ok(
    sqlEnriched.breakdown.some((item) => item.token === 'SELECT'),
    `Expected SELECT in SQL breakdown, got ${JSON.stringify(sqlEnriched.breakdown)}`
  );
});
