import { QuizQuestion } from './curriculum';
import {
  CourseChapter,
  CourseLesson,
  CourseWebPreset,
  EnrichedCourseLesson,
  LessonBreakdownItem,
  LessonCodeExample,
  LessonExercise,
  StructuredCourse,
} from './courseTypes';

/** Deterministic integer hash so quiz option order is stable across renders. */
function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Language-specific real-world motivation shown in the lesson introduction. */
function buildWhyItMatters(
  languageId: string,
  chapter: CourseChapter,
  lesson: CourseLesson
): string {
  const domainMap: Record<string, string> = {
    html: `In production web apps, mastering "${lesson.title}" ensures browsers, search engines, and assistive screen readers interpret your document accurately while keeping layouts resilient across devices.`,
    css: `Real design systems depend on "${lesson.title}" so interfaces stay balanced, accessible, and responsive from compact phones to widescreen displays without brittle overrides.`,
    javascript: `Modern interactive web apps and Node.js services rely on "${lesson.title}" to keep user interactions snappy, state predictable, and asynchronous workflows bug-free.`,
    typescript: `Growing engineering teams use "${lesson.title}" to catch structural mistakes in the editor before code ever ships to production.`,
    python: `Automation scripts, APIs, and data pipelines rely on "${lesson.title}" to keep code concise, readable, and easy for teammates to maintain.`,
    sql: `Backend services and analytics dashboards depend on "${lesson.title}" to retrieve exactly the rows needed—fast, safely, and without wasting database memory.`,
    java: `Large enterprise backends and Android services use "${lesson.title}" to enforce strict contracts, clear structure, and reliable runtime behavior.`,
    c: `Systems software, embedded devices, and runtime engines depend on "${lesson.title}" to keep memory layout transparent and execution blazingly fast.`,
    cpp: `High-performance games, browsers, and real-time systems rely on "${lesson.title}" to combine expressive abstractions with zero-overhead execution.`,
    rust: `Reliability-critical software uses "${lesson.title}" so the compiler guarantees memory safety and eliminates common runtime crashes before deployment.`,
    go: `Cloud APIs and distributed services rely on "${lesson.title}" for clean readability, fast builds, and predictable concurrent execution.`,
    php: `Server-rendered web platforms and APIs use "${lesson.title}" to handle HTTP requests, template rendering, and form workflows clearly and safely.`,
  };

  const base =
    domainMap[languageId] ??
    `In real-world projects, "${lesson.title}" helps you write clear, predictable, and maintainable code inside the ${chapter.title} stage of your learning path.`;

  return `${base} You are applying this inside Chapter ${chapter.number}: ${chapter.title} — ${chapter.summary}`;
}

/** Extract meaningful real syntax tokens/tags/properties directly from lesson code. */
function extractBreakdownTokens(
  languageId: string,
  code: string,
  lesson: CourseLesson
): LessonBreakdownItem[] {
  const items: LessonBreakdownItem[] = [];
  const seen = new Set<string>();

  const pushUnique = (token: string, meaning: string) => {
    const key = token.trim().toLowerCase();
    if (!key || seen.has(key) || items.length >= 4) return;
    seen.add(key);
    items.push({ token: token.trim(), meaning });
  };

  if (languageId === 'html') {
    const tagMeanings: Record<string, string> = {
      html: 'Root element wrapping the entire document; include a lang attribute.',
      head: 'Stores machine metadata such as charset, viewport, and page title.',
      body: 'Holds all visible page content rendered to the user.',
      meta: 'Declares document metadata like UTF-8 encoding and mobile scaling.',
      title: 'Sets the browser tab title and primary search-result headline.',
      main: 'Marks the primary unique content region of the page.',
      header: 'Groups introductory content, logo, or top navigation links.',
      nav: 'Identifies a major block of navigation links for accessibility.',
      section: 'Groups thematically related content, typically with a heading.',
      article: 'Wraps self-contained content such as a card, post, or lesson.',
      aside: 'Holds secondary or tangential content like sidebars or notes.',
      footer: 'Contains closing metadata, links, or legal notices.',
      form: 'Collects and submits user input with built-in validation support.',
      label: 'Connects readable text directly to an input control.',
      input: 'Accepts user data using types like text, email, or number.',
      button: 'Triggers an interactive action cleanly via click or keyboard.',
      dialog: 'Renders a native accessible modal or non-modal overlay.',
      details: 'Creates a native collapsible disclosure widget with zero JS.',
      summary: 'Provides the clickable heading for a <details> accordion.',
      table: 'Displays structured two-dimensional data with rows and headers.',
      thead: 'Wraps header rows of a semantic HTML table.',
      tbody: 'Wraps the main data rows of a semantic HTML table.',
      figure: 'Associates media (image, chart, code) with a caption.',
      figcaption: 'Adds a visible, descriptive caption inside a <figure>.',
      img: 'Embeds an image; always include a meaningful alt attribute.',
      a: 'Creates a hyperlink using the href attribute.',
      ul: 'Builds an unordered bulleted list of related items.',
      ol: 'Builds an ordered numbered sequence of steps.',
      h1: 'Main page heading defining the top-level document outline.',
      h2: 'Section heading directly nested under the page <h1>.',
      p: 'Paragraph block for readable body prose.',
      code: 'Marks inline computer code or technical identifiers.',
      svg: 'Embeds scalable vector graphics directly in the document.',
    };
    const tagMatches = code.matchAll(/<([a-z][a-z0-9-]*)\b/gi);
    for (const m of tagMatches) {
      const tag = m[1].toLowerCase();
      if (tagMeanings[tag]) {
        pushUnique(`<${tag}>`, tagMeanings[tag]);
      }
    }
    if (/\baria-[a-z-]+/i.test(code)) {
      const aria = code.match(/aria-[a-z-]+/i)?.[0] ?? 'aria-label';
      pushUnique(aria, 'Provides accessible state or labels to screen readers.');
    }
    if (/\bdata-[a-z-]+/i.test(code)) {
      const dataAttr = code.match(/data-[a-z-]+/i)?.[0] ?? 'data-*';
      pushUnique(dataAttr, 'Stores custom semantic metadata safely on HTML elements.');
    }
  } else if (languageId === 'css') {
    const propMeanings: Record<string, string> = {
      display: 'Defines how the box participates in layout (flex, grid, block).',
      'grid-template-columns': 'Sets explicit or responsive track widths inside CSS Grid.',
      'justify-content': 'Aligns items along the main horizontal/inline axis.',
      'align-items': 'Aligns items vertically along the cross axis.',
      gap: 'Adds uniform spacing between flex or grid children without margins.',
      padding: 'Creates breathing room inside an element border.',
      margin: 'Controls outer spacing separating adjacent elements.',
      'border-radius': 'Rounds element corners consistently across a design system.',
      'box-shadow': 'Adds soft elevation depth around a surface container.',
      'font-size': 'Controls readable type scale using rem, px, or clamp().',
      color: 'Sets foreground text color; verify 4.5:1 contrast ratio.',
      background: 'Paints the surface fill, gradient, or layered backdrop.',
      'background-color': 'Sets a solid surface fill color behind content.',
      transition: 'Smoothly animates state changes like hover or focus.',
      transform: 'Moves, scales, or rotates cleanly on the GPU compositor.',
      position: 'Controls normal, sticky, relative, or absolute placement.',
      'z-index': 'Defines stacking order for positioned overlays and modals.',
      overflow: 'Controls clipping or scrolling when content exceeds bounds.',
      'max-width': 'Prevents containers or prose lines from stretching too wide.',
      '--': 'Custom CSS variable reused across components and themes.',
    };
    const propMatches = code.matchAll(/^\s*(--[a-z0-9-]+|[a-z-]+)\s*:/gim);
    for (const m of propMatches) {
      const prop = m[1].toLowerCase();
      if (prop.startsWith('--')) {
        pushUnique(prop, 'Custom property token reusable with var() across your styles.');
      } else if (propMeanings[prop]) {
        pushUnique(prop, propMeanings[prop]);
      }
    }
    if (/@media\b/i.test(code)) {
      pushUnique('@media', 'Adapts layout rules responsively to viewport size or user preferences.');
    }
    if (/@container\b/i.test(code)) {
      pushUnique('@container', 'Styles a component based on its parent container size.');
    }
  } else if (languageId === 'sql') {
    const sqlTerms: Array<[RegExp, string, string]> = [
      [/\bSELECT\b/i, 'SELECT', 'Chooses which columns or computed expressions to return.'],
      [/\bFROM\b/i, 'FROM', 'Specifies the source table queried by the database engine.'],
      [/\bWHERE\b/i, 'WHERE', 'Filters out rows that do not satisfy the condition.'],
      [/\bORDER\s+BY\b/i, 'ORDER BY', 'Sorts the result set ascending (ASC) or descending (DESC).'],
      [/\bLIMIT\b/i, 'LIMIT', 'Caps how many rows come back to keep previews fast and safe.'],
      [/\bAS\b/i, 'AS', 'Assigns a readable alias to a selected column or expression.'],
      [/\bCOUNT\b/i, 'COUNT()', 'Aggregates the number of matching rows in a query.'],
      [/\bGROUP\s+BY\b/i, 'GROUP BY', 'Buckets rows sharing identical values for aggregation.'],
      [/\bJOIN\b/i, 'JOIN', 'Combines related rows across tables using matching keys.'],
    ];
    for (const [regex, token, meaning] of sqlTerms) {
      if (regex.test(code)) pushUnique(token, meaning);
    }
  } else if (languageId === 'javascript' || languageId === 'typescript') {
    const jsTerms: Array<[RegExp, string, string]> = [
      [/\bconst\b/, 'const', 'Declares a block-scoped binding that cannot be reassigned.'],
      [/\blet\b/, 'let', 'Declares a block-scoped variable whose value may change.'],
      [/\basync\b/, 'async / await', 'Writes asynchronous promises in readable top-to-bottom steps.'],
      [/=>/, '=> (arrow function)', 'Compact function syntax that preserves lexical this.'],
      [/\bclass\b/, 'class', 'Blueprints reusable objects with methods and encapsulated state.'],
      [/\btry\b/, 'try / catch', 'Handles runtime errors gracefully instead of crashing the flow.'],
      [/\.map\(/, '.map()', 'Transforms every array item into a brand-new array cleanly.'],
      [/\.filter\(/, '.filter()', 'Returns a new array keeping only items passing a predicate.'],
      [/\.reduce\(/, '.reduce()', 'Folds an array down into a single computed summary value.'],
      [/\bfetch\(/, 'fetch()', 'Requests remote HTTP data asynchronously and returns a Promise.'],
      [/console\.log\(/, 'console.log()', 'Prints runtime values to inspect logic inside the console.'],
      [/\binterface\b/, 'interface', 'Defines the exact property contract an object must satisfy.'],
      [/\btype\b/, 'type', 'Names a reusable type alias, union, or utility constraint.'],
    ];
    for (const [regex, token, meaning] of jsTerms) {
      if (regex.test(code)) pushUnique(token, meaning);
    }
  } else if (languageId === 'python') {
    const pyTerms: Array<[RegExp, string, string]> = [
      [/\bdef\b/, 'def', 'Defines a reusable named function with clear parameters.'],
      [/\bclass\b/, 'class', 'Declares a blueprint grouping data attributes and methods.'],
      [/\breturn\b/, 'return', 'Sends the computed result back to the function caller.'],
      [/\bfor\b/, 'for ... in', 'Iterates directly over items of any sequence or iterable.'],
      [/\bif\b/, 'if / else', 'Branches execution based on a truthy or falsy condition.'],
      [/\bwith\b/, 'with', 'Opens resources safely and guarantees automatic cleanup.'],
      [/\btry\b/, 'try / except', 'Catches specific exceptions without silencing real bugs.'],
      [/f["']/, 'f"..."', 'Formats variables cleanly inline with Python f-strings.'],
      [/\bprint\(/, 'print()', 'Displays values in standard output to verify behavior.'],
      [/\bimport\b/, 'import', 'Loads standard library or third-party modules into scope.'],
    ];
    for (const [regex, token, meaning] of pyTerms) {
      if (regex.test(code)) pushUnique(token, meaning);
    }
  } else if (languageId === 'cpp' || languageId === 'c') {
    const cTerms: Array<[RegExp, string, string]> = [
      [/#include/, '#include', 'Imports header declarations needed for types and I/O.'],
      [/\bstd::cout\b/, 'std::cout', 'Writes formatted output to the standard console stream.'],
      [/\bstd::vector\b/, 'std::vector', 'Dynamically sized contiguous array with automatic cleanup.'],
      [/\bstd::string\b/, 'std::string', 'Safe managed text string with bounds-aware operations.'],
      [/\bconst\b/, 'const', 'Prevents accidental mutation so compilers verify safety.'],
      [/\bauto\b/, 'auto', 'Lets the compiler deduce the exact static type automatically.'],
      [/\bclass\b|\bstruct\b/, 'struct / class', 'Groups related fields and invariants into one custom type.'],
      [/\bprintf\(/, 'printf()', 'Prints formatted values directly to standard output.'],
      [/\bint\s+main\(/, 'int main()', 'Program entry point returning 0 on clean exit.'],
    ];
    for (const [regex, token, meaning] of cTerms) {
      if (regex.test(code)) pushUnique(token, meaning);
    }
  } else if (languageId === 'java') {
    const javaTerms: Array<[RegExp, string, string]> = [
      [/\bpublic\s+class\b/, 'public class', 'Defines the top-level JVM class matching the filename.'],
      [/System\.out\.println/, 'System.out.println()', 'Prints a line of output to standard stdout.'],
      [/\brecord\b/, 'record', 'Declares a concise immutable data carrier class in modern Java.'],
      [/\bfinal\b/, 'final', 'Locks a reference or variable so it cannot be reassigned.'],
      [/\bList<|\bArrayList/, 'List / ArrayList', 'Ordered dynamic collection backed by Java generics.'],
      [/\bMap<|\bHashMap/, 'Map / HashMap', 'Key-value dictionary offering fast constant-time lookups.'],
      [/\.stream\(/, '.stream()', 'Processes collections declaratively with filter and map steps.'],
      [/\btry\s*\(/, 'try-with-resources', 'Closes files or streams automatically when exiting the block.'],
    ];
    for (const [regex, token, meaning] of javaTerms) {
      if (regex.test(code)) pushUnique(token, meaning);
    }
  }

  // Always guarantee at least 3 meaningful breakdown items using the lesson's own rules if needed
  if (items.length < 3) {
    lesson.proRules.forEach((rule, idx) => {
      pushUnique(`Rule ${idx + 1}`, rule);
    });
  }

  return items.slice(0, 4);
}

/** Language-specific common beginner pitfalls to avoid. */
function buildCommonMistakes(languageId: string, lesson: CourseLesson): string[] {
  const mistakeLibrary: Record<string, [string, string, string]> = {
    html: [
      `Using generic <div> elements everywhere instead of the semantic tags taught in "${lesson.title}"—which hurts screen readers and SEO.`,
      'Forgetting to close non-void tags in exact reverse nesting order, causing broken layout trees.',
      'Relying on inline visual spacing or heading sizes instead of keeping structure in HTML and presentation in CSS.',
    ],
    css: [
      `Hardcoding fixed pixel widths that overflow on 390px mobile screens when applying "${lesson.title}".`,
      'Overusing !important to override earlier rules instead of simplifying selector specificity.',
      'Setting light text or faint borders without checking WCAG AA contrast in both light and dark modes.',
    ],
    javascript: [
      `Mutating shared arrays or objects directly inside "${lesson.title}" instead of creating clean copies.`,
      'Forgetting to handle rejected Promises or null/undefined values before accessing properties.',
      'Using var instead of const (or let when reassignment is truly required), leaking scope across blocks.',
    ],
    typescript: [
      `Falling back to "any" around "${lesson.title}", which silently disables compile-time type checking.`,
      'Assuming external JSON matches your type without narrowing or validating runtime fields first.',
      'Writing overly wide union types instead of modeling exact valid states.',
    ],
    python: [
      `Mixing inconsistent indentation spaces inside "${lesson.title}", causing IndentationError or logic bugs.`,
      'Using mutable default arguments (like def f(items=[]):) instead of defaulting to None.',
      'Catching bare except: blocks that hide real programming errors instead of specific exception types.',
    ],
    sql: [
      `Wrapping text literals in double quotes instead of single quotes ('value') inside "${lesson.title}".`,
      'Omitting WHERE or LIMIT on large tables, accidentally scanning or returning far too many rows.',
      'Concatenating raw user input into SQL strings instead of using parameterized queries ($1 / ?).',
    ],
    java: [
      `Comparing String values with == instead of .equals() when practicing "${lesson.title}".`,
      'Ignoring potential null references before calling methods or unboxing wrapper types.',
      'Swallowing exceptions inside empty catch blocks instead of logging or rethrowing context.',
    ],
    c: [
      `Accessing arrays out of bounds or forgetting null terminators when working through "${lesson.title}".`,
      'Forgetting to initialize local variables before reading their values.',
      'Ignoring compiler warnings (-Wall -Wextra) that highlight subtle undefined behavior.',
    ],
    cpp: [
      `Using raw owning new/delete pointers instead of RAII containers or smart pointers in "${lesson.title}".`,
      'Passing large std::string or std::vector objects by value instead of const reference (const T&).',
      'Mixing signed and unsigned integers in loop conditions without explicit bounds checks.',
    ],
    rust: [
      `Fighting the borrow checker with unnecessary .clone() calls instead of structuring borrows cleanly in "${lesson.title}".`,
      'Calling .unwrap() in production paths rather than matching Option/Result or propagating errors with ?.',
      'Ignoring unused-variable or dead-code warnings that reveal logic oversights.',
    ],
    go: [
      `Ignoring returned error values (using _) instead of checking if err != nil in "${lesson.title}".`,
      'Launching goroutines without a clear shutdown or synchronization mechanism (context / WaitGroup).',
      'Exporting internal struct fields unnecessarily by capitalizing names that should stay private.',
    ],
    php: [
      `Echoing untrusted user strings directly into HTML instead of escaping with htmlspecialchars() in "${lesson.title}".`,
      'Using loose == comparisons where strict === prevents unexpected type juggling bugs.',
      'Forgetting to validate required request fields before processing form submissions.',
    ],
  };

  return (
    mistakeLibrary[languageId] ?? [
      `Skipping edge-case checks while practicing "${lesson.title}".`,
      'Writing overly long blocks instead of small, testable, well-named units.',
      'Copy-pasting snippets without reading what each line accomplishes.',
    ]
  );
}

/** Add concise beginner-friendly header comments without breaking sandbox execution. */
function commentStarterCode(languageId: string, code: string, label: string): string {
  const trimmed = code.trim();
  if (languageId === 'html') {
    if (trimmed.startsWith('<!DOCTYPE') || trimmed.startsWith('<!doctype')) {
      return `${trimmed}\n<!-- ${label} -->`;
    }
    return `<!-- ${label} -->\n${trimmed}`;
  }
  if (languageId === 'css') {
    return `/* ${label} */\n${trimmed}`;
  }
  if (languageId === 'sql') {
    return `-- ${label}\n${trimmed}`;
  }
  if (languageId === 'python') {
    return `# ${label}\n${trimmed}`;
  }
  return `// ${label}\n${trimmed}`;
}

/** Generate a genuinely distinct, runnable real-world SQL query guaranteed valid in executeSqlQuery. */
function buildRealWorldSqlExample(chapter: CourseChapter, lesson: CourseLesson): string {
  const raw = lesson.code.toLowerCase();
  const usesCourses = raw.includes('from courses');
  const idx = hashString(lesson.id);

  if (usesCourses) {
    const courseQueries = [
      `-- Real-world catalog view: sort courses by lesson depth\nSELECT title, category, level, lessons FROM courses ORDER BY lessons DESC LIMIT 4;`,
      `-- Real-world filter: beginner-friendly tracks for onboarding\nSELECT title, category, lessons FROM courses WHERE level = 'Beginner' ORDER BY lessons DESC;`,
      `-- Real-world filter: intensive courses with 40+ lessons\nSELECT title, level, lessons FROM courses WHERE lessons >= 40 ORDER BY lessons ASC;`,
      `-- Real-world summary: top Web track courses\nSELECT title, level, lessons FROM courses WHERE category = 'Web' ORDER BY lessons DESC LIMIT 3;`,
    ];
    return courseQueries[idx % courseQueries.length];
  }

  const studentQueries = [
    `-- Real-world dashboard: leaderboard of top learners\nSELECT name, track, progress, city FROM students ORDER BY progress DESC LIMIT 4;`,
    `-- Real-world alert: learners below 80% who need follow-up\nSELECT name, track, progress FROM students WHERE progress < 80 ORDER BY progress ASC;`,
    `-- Real-world cohort filter: Kampala learners by progress\nSELECT name, track, progress FROM students WHERE city = 'Kampala' ORDER BY progress DESC;`,
    `-- Real-world report: Web track completion progress\nSELECT name, progress, city FROM students WHERE track = 'Web' ORDER BY progress DESC;`,
  ];
  return studentQueries[idx % studentQueries.length];
}

/** Build a distinct real-world Example 2 tailored to the lesson's language & actual code. */
function buildRealWorldExample(
  languageId: string,
  chapter: CourseChapter,
  lesson: CourseLesson
): LessonCodeExample {
  const safeTitle = lesson.title.replace(/[<>&"]/g, (ch) => {
    if (ch === '<') return '&lt;';
    if (ch === '>') return '&gt;';
    if (ch === '&') return '&amp;';
    return '&quot;';
  });
  const plainTitle = lesson.title.replace(/["\\]/g, '');

  if (languageId === 'sql') {
    const sqlCode = buildRealWorldSqlExample(chapter, lesson);
    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Production Query Pattern: ${lesson.title}`,
      description:
        'A realistic dashboard-style query showing explicit column selection, clear sorting, and bounded results against the live sample database.',
      code: sqlCode,
    };
  }

  if (languageId === 'html') {
    const isFullDoc = /^\s*<!doctype/i.test(lesson.code);
    const wrappedHtml = isFullDoc
      ? `<!-- Real-world accessible landing block inspired by ${safeTitle} -->\n<article aria-labelledby="demo-heading" style="font-family: system-ui, sans-serif; padding: 18px; border: 1px solid #e2e8f0; border-radius: 14px; background: #ffffff; max-width: 520px;">\n  <p style="font-size: 12px; font-weight: 600; color: #0071e3; margin: 0 0 6px;">DEMOX TURBAN · Ch ${chapter.number}</p>\n  <h2 id="demo-heading" style="margin: 0 0 8px; font-size: 20px; color: #0f172a;">${safeTitle}</h2>\n  <p style="margin: 0 0 14px; color: #475569; line-height: 1.55;">Structured HTML5 documents let browsers, screen readers, and mobile layouts adapt cleanly with minimal code.</p>\n  <button type="button" style="background: #0071e3; color: #fff; border: 0; border-radius: 999px; padding: 8px 16px; font-weight: 600; cursor: pointer;">Continue Lesson</button>\n</article>`
      : `<!-- Real-world card wrapper with semantic structure & clear spacing -->\n<section aria-label="${safeTitle} real-world demo" class="real-world-card">\n  <header class="rw-header">\n    <h2>${safeTitle} in Practice</h2>\n    <p>Chapter ${chapter.number}: ${chapter.title}</p>\n  </header>\n  <div class="rw-body">\n${lesson.code
          .split('\n')
          .map((line) => `    ${line}`)
          .join('\n')}\n  </div>\n</section>`;

    const preset: CourseWebPreset = {
      html: wrappedHtml,
      css: `body {\n  font-family: system-ui, -apple-system, sans-serif;\n  margin: 0;\n  padding: 20px;\n  background: #f8fafc;\n  color: #0f172a;\n  line-height: 1.55;\n}\n.real-world-card {\n  background: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 24px -16px rgba(15, 23, 42, 0.25);\n}\n.rw-header h2 { margin: 0 0 4px; font-size: 18px; }\n.rw-header p { margin: 0 0 14px; font-size: 12px; color: #64748b; }\n.rw-body { border-top: 1px solid #f1f5f9; padding-top: 12px; }`,
      js: '',
    };

    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Accessible Component Pattern: ${lesson.title}`,
      description:
        'See how developers wrap the core markup inside semantic landmarks, accessible labels, and responsive spacing for real products.',
      code: wrappedHtml,
      webPreset: preset,
    };
  }

  if (languageId === 'css') {
    const rwCss = `/* Real-world responsive theme wrapper for ${safeTitle} */\n:root {\n  --surface: #ffffff;\n  --ink: #0f172a;\n  --accent: #0071e3;\n  --radius: 14px;\n}\n\nbody {\n  margin: 0;\n  padding: 20px;\n  font-family: system-ui, -apple-system, sans-serif;\n  background: #f8fafc;\n  color: var(--ink);\n}\n\n${lesson.code.trim()}\n\n/* Accessible focus state for keyboard users */\n:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  * { transition-duration: 0.01ms !important; }\n}`;

    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Themed & Accessible CSS: ${lesson.title}`,
      description:
        'Combines the lesson rule with CSS custom properties, keyboard focus rings, and reduced-motion support used in production design systems.',
      code: rwCss,
      webPreset: {
        html: `<div class="demo-card" tabindex="0">\n  <h2>${safeTitle}</h2>\n  <p>Press Tab to see the accessible focus ring and resize to test responsiveness.</p>\n</div>`,
        css: rwCss,
        js: '',
      },
    };
  }

  if (languageId === 'javascript' || languageId === 'typescript') {
    const rwJs = `// Real-world wrapper: run ${plainTitle} safely with clear console output\nfunction runLessonDemo(label) {\n  console.log("Running:", label);\n  try {\n${lesson.code
      .trim()
      .split('\n')
      .map((line) => `    ${line}`)
      .join('\n')}\n    console.log("Status: Completed without errors");\n  } catch (err) {\n    console.error("Handled error:", err.message);\n  }\n}\n\nrunLessonDemo(${JSON.stringify(lesson.title)});`;

    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Error-Safe Function Wrapper: ${lesson.title}`,
      description:
        'Wraps the core logic inside a reusable function with try/catch error handling and structured console logging.',
      code: rwJs,
      webPreset: {
        html: `<div id="app" style="font-family: system-ui, sans-serif; padding: 20px; color: #0f172a;">\n  <h3 style="margin:0 0 6px;">${safeTitle}</h3>\n  <p style="margin:0; font-size:13px; color:#475569;">Check the live console output below for step-by-step logs.</p>\n</div>`,
        css: 'body { margin: 0; background: #f8fafc; }',
        js: rwJs,
      },
    };
  }

  if (languageId === 'python') {
    const rwPy = `# Real-world pattern: organize "${plainTitle}" with clear entry logging\nprint("Starting demo: ${plainTitle}")\n\n${lesson.code.trim()}\n\n# In production, wrap reusable logic in a function and test edge cases\nprint("Finished demo cleanly")`;
    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Structured Script Workflow: ${lesson.title}`,
      description:
        'Adds clear execution markers and follows Python conventions for maintainable automation scripts and backend jobs.',
      code: rwPy,
    };
  }

  if (languageId === 'java') {
    const rwJava = `// Real-world Java pattern: clear status logging around ${plainTitle}\nSystem.out.println("=== ${plainTitle} ===");\n${lesson.code.trim()}\nSystem.out.println("Completed cleanly.");`;
    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Service-Style Execution: ${lesson.title}`,
      description:
        'Shows how enterprise Java services frame core logic with explicit section logging and readable structure.',
      code: rwJava,
    };
  }

  if (languageId === 'cpp' || languageId === 'c') {
    const rwCpp = `// Real-world systems pattern for ${safeTitle}\n// Always compile with strict warnings: -Wall -Wextra\n${lesson.code.trim()}`;
    return {
      id: `${lesson.id}-ex2`,
      label: 'Example 2 · Real-World Usage',
      title: `Warning-Free Systems Pattern: ${lesson.title}`,
      description:
        'Annotates the snippet with production compiler hygiene so subtle type or boundary bugs are caught at build time.',
      code: rwCpp,
    };
  }

  return {
    id: `${lesson.id}-ex2`,
    label: 'Example 2 · Real-World Usage',
    title: `Production-Ready Practice: ${lesson.title}`,
    description:
      'Demonstrates the lesson pattern with clear intent comments suitable for team code reviews.',
    code: commentStarterCode(
      languageId,
      lesson.code,
      `Real-world application: ${safeTitle} (Chapter ${chapter.number})`
    ),
  };
}

/** Synthesize a balanced 4-option multiple-choice Quick Check quiz from the lesson's real rules. */
function buildQuickCheckQuiz(
  languageName: string,
  lesson: CourseLesson
): QuizQuestion {
  if (lesson.quiz && lesson.quiz.options.length >= 2) {
    return lesson.quiz;
  }

  const ruleIndex = hashString(lesson.id) % 3;
  const correctRule = lesson.proRules[ruleIndex];

  const distractorsPool = [
    `Skip readability conventions in ${languageName} whenever a snippet is under 50 lines.`,
    'Ignore validation, accessibility, and edge cases until after users report issues.',
    'Repeat identical hardcoded values across files instead of using clear structure.',
    'Avoid comments, naming clarity, and error checks to reduce total character count.',
    'Disable warnings and rely on guesswork instead of inspecting actual output.',
  ];

  const seed = hashString(`${lesson.id}-quiz`);
  const pickedDistractors: string[] = [];
  for (let i = 0; i < distractorsPool.length && pickedDistractors.length < 3; i += 1) {
    const candidate = distractorsPool[(seed + i) % distractorsPool.length];
    if (candidate !== correctRule) {
      pickedDistractors.push(candidate);
    }
  }

  const targetCorrectIndex = seed % 4;
  const options = [...pickedDistractors];
  options.splice(targetCorrectIndex, 0, correctRule);

  return {
    question: `Which statement follows best practice for "${lesson.title}" in ${languageName}?`,
    options,
    correctIndex: targetCorrectIndex,
    explanation: `Correct! ${correctRule} This prevents common bugs and keeps your ${languageName} code maintainable.`,
  };
}

/** Build a concrete, action-oriented Try-It practice exercise for the current lesson. */
function buildExercise(languageId: string, lesson: CourseLesson): LessonExercise {
  const customMap: Record<string, { prompt: string; goal: string }> = {
    html: {
      prompt: `In the Live Sandbox above, customize the text inside "${lesson.title}" and add one extra semantic element (such as a <p>, <figcaption>, or aria-label) to reinforce meaning.`,
      goal: 'Click "Run Code" and verify the updated element renders clearly in the preview pane.',
    },
    css: {
      prompt: `Edit the CSS values in "${lesson.title}" (spacing, color, border-radius, or grid/flex alignment) to see how layout and contrast respond live.`,
      goal: 'Confirm text stays crisp and nothing overflows when you tweak the values.',
    },
    javascript: {
      prompt: `Extend the "${lesson.title}" script with an extra console.log() checking a second sample input or edge case.`,
      goal: 'Click "Run Code" and inspect both outputs in the live console below the preview.',
    },
    sql: {
      prompt: `Modify the query for "${lesson.title}" to return a different subset of columns or adjust ORDER BY / LIMIT against the sample students or courses table.`,
      goal: 'Click "Run Code" and confirm the SQL Query Output table updates with your requested rows.',
    },
    python: {
      prompt: `Change one input value in "${lesson.title}" and add a print() line describing what changed.`,
      goal: 'Click "Run Code" and verify the simulated console reflects your update.',
    },
  };

  const specific = customMap[languageId] ?? {
    prompt: `Load Example 1 or Example 2 into the Live Sandbox, modify a variable name or output message in "${lesson.title}", and run it again.`,
    goal: 'Observe how changing the code alters the live output and compare against the 3 syntax rules.',
  };

  return {
    prompt: specific.prompt,
    goal: specific.goal,
    hint: `Start by reviewing rule #1: ${lesson.proRules[0]}`,
  };
}

/** Return a fully enriched W3Schools-style lesson guaranteed to have zero empty sections. */
export function enrichLesson(
  course: StructuredCourse,
  chapter: CourseChapter,
  lesson: CourseLesson
): EnrichedCourseLesson {
  const example1: LessonCodeExample = {
    id: `${lesson.id}-ex1`,
    label: 'Example 1 · Basic Usage',
    title: `Core Pattern: ${lesson.title}`,
    description: lesson.explanation,
    code: commentStarterCode(course.languageId, lesson.code, `Basic usage: ${lesson.title}`),
    webPreset: lesson.webPreset,
  };

  const examples: LessonCodeExample[] =
    lesson.examples && lesson.examples.length >= 2
      ? lesson.examples
      : [example1, buildRealWorldExample(course.languageId, chapter, lesson)];

  return {
    ...lesson,
    whyItMatters: lesson.whyItMatters ?? buildWhyItMatters(course.languageId, chapter, lesson),
    breakdown:
      lesson.breakdown && lesson.breakdown.length > 0
        ? lesson.breakdown
        : extractBreakdownTokens(course.languageId, lesson.code, lesson),
    commonMistakes:
      lesson.commonMistakes && lesson.commonMistakes.length >= 2
        ? lesson.commonMistakes
        : buildCommonMistakes(course.languageId, lesson),
    examples,
    exercise: lesson.exercise ?? buildExercise(course.languageId, lesson),
    quiz: buildQuickCheckQuiz(course.name, lesson),
  };
}
