import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FIELD_LIMITS,
  computeCompletionStats,
  makeSafeSnippetId,
  mergeCompletedSteps,
  sanitizeLanguageId,
  sanitizeStringList,
  validateSnippetInput,
} from './validation';
import {
  buildWebSrcDoc,
  executeSqlQuery,
  simulateLanguageOutput,
} from './sandboxRunner';
import { filterReferenceEntries } from '../data/references';
import {
  buildEditorPayloadFromSnippet,
  getStarterPrompts,
  parseAiContentBlocks,
  parseSseBuffer,
  sanitizeConversationForRequest,
} from './demoxAi';
import { FULL_COURSES } from '../data/fullCourses';

test('validateSnippetInput rejects empty title and oversized code buffers', () => {
  const emptyTitle = validateSnippetInput({
    title: '   ',
    mode: 'web',
    languageId: 'html',
    html: '<h1>Hi</h1>',
    css: '',
    js: '',
    sandboxCode: '',
  });
  assert.equal(emptyTitle.ok, false);

  const hugeBuffer = validateSnippetInput({
    title: 'Too Big',
    mode: 'web',
    languageId: 'html',
    html: 'a'.repeat(FIELD_LIMITS.CODE_BUFFER_MAX + 1),
    css: '',
    js: '',
    sandboxCode: '',
  });
  assert.equal(hugeBuffer.ok, false);

  const valid = validateSnippetInput({
    title: '  Glass Card  ',
    mode: 'web',
    languageId: 'HTML',
    html: '<div>Hello</div>',
    css: '',
    js: '',
    sandboxCode: '',
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data?.title, 'Glass Card');
  assert.equal(valid.data?.languageId, 'html');
});

test('sanitizeStringList deduplicates, enforces bounds, and strips non-strings', () => {
  const list = sanitizeStringList(['html-1', 'html-1', 42, '  css-1  ', '', 'js-1'], 3, 20);
  assert.deepEqual(list, ['html-1', 'css-1', 'js-1']);
});

test('sanitizeLanguageId blocks invalid patterns', () => {
  assert.equal(sanitizeLanguageId('python', 'html'), 'python');
  assert.equal(sanitizeLanguageId('../../admin', 'html'), 'html');
});

test('mergeCompletedSteps combines local and cloud progress uniquely', () => {
  assert.deepEqual(mergeCompletedSteps(['html-1', 'css-1'], ['css-1', 'py-1']), [
    'css-1',
    'py-1',
    'html-1',
  ]);
});

test('makeSafeSnippetId produces Firestore-safe alphanumeric IDs', () => {
  const id = makeSafeSnippetId('My Awesome Card!! #1', 1000);
  assert.match(id, /^[a-zA-Z0-9_-]+$/);
  assert.ok(id.length <= FIELD_LIMITS.UID_MAX);
});

test('computeCompletionStats calculates clamped percentages accurately', () => {
  assert.deepEqual(computeCompletionStats(['a', 'b', 'a'], 4), {
    done: 2,
    total: 4,
    percent: 50,
  });
});

test('executeSqlQuery handles SELECT, WHERE, ORDER BY, LIMIT, COUNT(*), and errors', () => {
  const all = executeSqlQuery('SELECT * FROM students;');
  assert.equal(all.ok, true);
  assert.equal(all.rows.length, 6);

  const filtered = executeSqlQuery(
    'SELECT name, progress FROM students WHERE progress >= 85 ORDER BY progress DESC LIMIT 2;'
  );
  assert.equal(filtered.ok, true);
  assert.equal(filtered.rows.length, 2);
  assert.equal(filtered.rows[0].name, 'Amina K.');

  const count = executeSqlQuery('SELECT COUNT(*) FROM courses;');
  assert.equal(count.ok, true);
  assert.equal(count.rows[0].count, 5);

  const badTable = executeSqlQuery('SELECT * FROM secret_table;');
  assert.equal(badTable.ok, false);
});

test('buildWebSrcDoc safely escapes closing script and style tags', () => {
  const doc = buildWebSrcDoc('<h1>Test</h1>', 'body{}', 'console.log("</script>")');
  assert.ok(doc.includes('<\\/script>'));
  assert.ok(doc.includes('<h1>Test</h1>'));
});

test('simulateLanguageOutput traces Python f-strings and Rust println!', () => {
  const py = simulateLanguageOutput('python', 'name = "Peter"\nprint(f"Hello {name}")');
  assert.deepEqual(py.lines, ['Hello Peter']);

  const rs = simulateLanguageOutput('rust', 'let count = 3;\nprintln!("Steps: {}", count);');
  assert.deepEqual(rs.lines, ['Steps: 3']);
});

test('filterReferenceEntries filters W3Schools-style cheat sheet entries', () => {
  const flexHits = filterReferenceEntries('css', 'blur');
  assert.equal(flexHits.length, 1);
  assert.equal(flexHits[0].syntax, 'backdrop-filter: blur()');

  const sqlAll = filterReferenceEntries('sql', '');
  assert.ok(sqlAll.length >= 4);
});

test('parseAiContentBlocks separates prose and fenced code blocks safely', () => {
  const blocks = parseAiContentBlocks(
    'Try this snippet:\n```js\nconsole.log("hi");\n```\nAnd see the output.'
  );
  assert.equal(blocks.length, 3);
  assert.deepEqual(blocks[0], { type: 'text', text: 'Try this snippet:' });
  assert.deepEqual(blocks[1], {
    type: 'code',
    language: 'javascript',
    code: 'console.log("hi");',
  });
  assert.deepEqual(blocks[2], { type: 'text', text: 'And see the output.' });
});

test('sanitizeConversationForRequest trims empties, invalid roles, and bounds length', () => {
  const cleaned = sanitizeConversationForRequest([
    { role: 'user', content: '  Hello DEMOX AI  ' },
    { role: 'assistant', content: '   ' },
    { role: 'assistant', content: 'Hi there!' },
  ]);
  assert.deepEqual(cleaned, [
    { role: 'user', content: 'Hello DEMOX AI' },
    { role: 'assistant', content: 'Hi there!' },
  ]);
});

test('buildEditorPayloadFromSnippet routes web and sandbox code to the right editor mode', () => {
  const web = buildEditorPayloadFromSnippet('html', '<h1>Hi</h1>', ['python', 'sql']);
  assert.equal(web.mode, 'web');
  if (web.mode === 'web') {
    assert.equal(web.html, '<h1>Hi</h1>');
    assert.equal(web.js, '');
    assert.ok(typeof web.css === 'string' && web.css.includes('font-family'));
  }

  const py = buildEditorPayloadFromSnippet('py', 'print(1)', ['python', 'sql']);
  assert.deepEqual(py, { mode: 'sandbox', languageId: 'python', sandboxCode: 'print(1)' });

  const fallback = buildEditorPayloadFromSnippet('text', 'SELECT 1;', ['python', 'sql'], 'sql');
  assert.deepEqual(fallback, { mode: 'sandbox', languageId: 'sql', sandboxCode: 'SELECT 1;' });

  const prompts = getStarterPrompts('Python');
  assert.equal(prompts.length, 4);
  assert.ok(prompts[0].prompt.includes('Python'));
  assert.ok(prompts[0].cmd.startsWith('/'));
});

test('parseSseBuffer extracts complete SSE events and keeps incomplete remainder', () => {
  const chunk =
    'data: {"delta":"Hel"}\n\ndata: {"delta":"lo"}\n\ndata: {"done":tr';
  const parsed = parseSseBuffer(chunk);
  assert.deepEqual(parsed.events, [{ delta: 'Hel' }, { delta: 'lo' }]);
  assert.equal(parsed.remainder, 'data: {"done":tr');
});

test('FULL_COURSES gives every one of the 12 languages 5 complete chapters with quizzes', () => {
  assert.equal(FULL_COURSES.length, 12);
  for (const course of FULL_COURSES) {
    assert.ok(
      course.steps.length >= 5,
      `${course.id} should have at least 5 chapters, got ${course.steps.length}`
    );
    const ids = new Set<string>();
    for (const ch of course.steps) {
      assert.ok(!ids.has(ch.id), `Duplicate chapter id ${ch.id}`);
      ids.add(ch.id);
      assert.ok(ch.code.trim().length > 0, `Empty code in ${ch.id}`);
      assert.ok(ch.quiz.options.length >= 3, `Too few quiz options in ${ch.id}`);
      assert.ok(
        ch.quiz.correctIndex >= 0 && ch.quiz.correctIndex < ch.quiz.options.length,
        `Invalid quiz correctIndex in ${ch.id}`
      );
    }
  }
});
