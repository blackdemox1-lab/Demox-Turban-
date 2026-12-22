import { StructuredCourse } from '../courseTypes';

export const JS_COURSE: StructuredCourse = {
  languageId: 'javascript',
  name: 'JavaScript',
  chapters: [
    {
      id: 'js-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Master modern ES6+ variables, primitive types, operators, and strict comparisons.',
      lessons: [
        {
          id: 'js-1-1',
          title: 'const, let & Block Scope',
          explanation: 'Modern JavaScript uses const by default for bindings that should not be reassigned and let when a value changes. Both are block-scoped, avoiding the leaking bugs caused by legacy var.',
          proRules: [
            'Always declare with const unless you explicitly need to reassign the variable.',
            'Avoid var entirely in modern ES6+ codebases.',
            'Remember const freezes the variable reference, not nested object properties.',
          ],
          code: `const brand = "Demox Turban";
let lessonsCompleted = 1;
lessonsCompleted += 1;
console.log(brand, "lessons:", lessonsCompleted);`,
        },
        {
          id: 'js-1-2',
          title: 'Primitive Types & typeof',
          explanation: 'JavaScript primitives—string, number, boolean, undefined, null, symbol, and bigint—are immutable values. Knowing typeof quirks (like typeof null === "object") prevents subtle bugs.',
          proRules: [
            'Check for null explicitly using value === null.',
            'Distinguish undefined (not yet assigned) from null (intentionally empty).',
            'Use Number.isNaN() instead of global isNaN() for reliable numeric checks.',
          ],
          code: `const name = "Amina";
const score = 95;
const active = true;
const empty = null;
console.log(typeof name, typeof score, typeof active, empty === null);`,
        },
        {
          id: 'js-1-3',
          title: 'Template Literals',
          explanation: 'Backtick strings (`...`) allow clean variable interpolation with ${expression} and native multi-line strings without messy + concatenation.',
          proRules: [
            'Prefer template literals over string + variable concatenation.',
            'Keep expressions inside ${...} short and readable.',
            'Never inject unsanitized user template strings directly into innerHTML.',
          ],
          code: `const user = "Peter";
const chapter = 1;
const msg = \`Welcome \${user}! Starting chapter \${chapter} of JavaScript.\`;
console.log(msg);`,
        },
        {
          id: 'js-1-4',
          title: 'Strict Equality (===)',
          explanation: 'Loose equality (==) silently converts types ("5" == 5 is true), hiding bugs. Strict equality (===) checks both type and value with zero surprises.',
          proRules: [
            'Always use === and !== instead of == and !=.',
            'Explicitly convert types with Number() or String() before comparing.',
            'Understand truthy vs falsy values ("", 0, null, undefined, NaN, false).',
          ],
          code: `console.log("5" === 5);
console.log(Number("5") === 5);
console.log(Boolean(""), Boolean("hello"));`,
        },
        {
          id: 'js-1-5',
          title: 'Nullish Coalescing & Optional Chaining',
          explanation: 'Optional chaining (?.) safely reads nested properties that might be null or undefined, while nullish coalescing (??) applies defaults only for null/undefined—never overwriting 0 or "".',
          proRules: [
            'Use ?? instead of || whenever 0, false, or "" are valid values.',
            'Use ?. to eliminate defensive nested if (a && a.b && a.b.c) pyramids.',
            'Combine both for safe API response extraction.',
          ],
          code: `const profile = { name: "Sam", stats: { streak: 0 } };
console.log("Streak:", profile.stats?.streak ?? 1);
console.log("City:", profile.address?.city ?? "Kampala");`,
        },
      ],
    },
    {
      id: 'js-ch2',
      number: 2,
      title: 'Control Flow & Loops',
      summary: 'Direct program logic with clean conditionals, guards, switches, and modern loops.',
      lessons: [
        {
          id: 'js-2-1',
          title: 'if / else & Guard Clauses',
          explanation: 'Early return guard clauses handle edge cases first and keep the main happy path flat, eliminating deeply nested if/else pyramids.',
          proRules: [
            'Return early on invalid or empty input inside functions.',
            'Always wrap if bodies in curly braces for clarity.',
            'Limit else-if chains; switch to lookup objects when mapping keys.',
          ],
          code: `function grade(score) {
  if (score < 0 || score > 100) return "Invalid";
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  return "Keep practicing";
}
console.log(grade(92), grade(78), grade(-5));`,
        },
        {
          id: 'js-2-2',
          title: 'Ternary Operator',
          explanation: 'The conditional operator (cond ? a : b) concisely picks between two expressions inline, ideal for formatting labels and UI states.',
          proRules: [
            'Never nest ternaries more than one level deep.',
            'Use if/else statements when branches perform side effects.',
            'Keep both branches brief and easy to scan.',
          ],
          code: `const done = true;
const label = done ? "Completed" : "In Progress";
console.log("Status:", label);`,
        },
        {
          id: 'js-2-3',
          title: 'Switch & Lookup Maps',
          explanation: 'A switch statement handles discrete values cleanly, while a plain object or Map lookup replaces verbose switch blocks when returning values.',
          proRules: [
            'Always include a default case in switch statements.',
            'Remember break (or return) to prevent accidental fall-through.',
            'Prefer Record/Object lookup tables for simple key -> value mapping.',
          ],
          code: `const ROLE_PERMS = {
  admin: "all",
  editor: "write",
  viewer: "read",
};
const role = "editor";
console.log("Access:", ROLE_PERMS[role] ?? "none");`,
        },
        {
          id: 'js-2-4',
          title: 'for...of Loops',
          explanation: 'for...of iterates cleanly over values of arrays, strings, Maps, and Sets without managing manual index counters or off-by-one bugs.',
          proRules: [
            'Use for...of for clean readable iteration with break/continue support.',
            'Use for...in only for object keys (or prefer Object.entries()).',
            'Declare the loop variable with const whenever it is not reassigned.',
          ],
          code: `const topics = ["HTML", "CSS", "JS"];
for (const topic of topics) {
  console.log("Studying:", topic);
}`,
        },
        {
          id: 'js-2-5',
          title: 'while Loops & Termination',
          explanation: 'while repeats as long as a condition holds true—perfect when you do not know the iteration count ahead of time, like retrying or draining a queue.',
          proRules: [
            'Guarantee state changes toward the exit condition inside every iteration.',
            'Add safety max-iteration counters for external retry loops.',
            'Prefer for/array methods when iterating known collections.',
          ],
          code: `let attempts = 0;
while (attempts < 3) {
  attempts += 1;
  console.log("Attempt #", attempts);
}`,
        },
      ],
    },
    {
      id: 'js-ch3',
      number: 3,
      title: 'Functions & Scope',
      summary: 'Write composable arrow functions, defaults, closures, and pure helpers.',
      lessons: [
        {
          id: 'js-3-1',
          title: 'Arrow Functions',
          explanation: 'Arrow functions offer concise syntax and lexically inherit `this` from the enclosing scope, making them ideal for array callbacks and React handlers.',
          proRules: [
            'Wrap returned object literals in parentheses: () => ({ id: 1 }).',
            'Use named function declarations for top-level hoisted helpers.',
            'Keep callback arrows short and single-purpose.',
          ],
          code: `const double = (n) => n * 2;
const makeUser = (name) => ({ name, active: true });
console.log(double(12), makeUser("Grace"));`,
        },
        {
          id: 'js-3-2',
          title: 'Default & Rest Parameters',
          explanation: 'Default parameters assign fallback values when an argument is omitted or undefined. Rest syntax (...args) collects extra arguments into a real array.',
          proRules: [
            'Put required parameters first and defaulted parameters last.',
            'Prefer object destructuring for functions taking 3+ options.',
            'Use rest (...nums) instead of the legacy arguments object.',
          ],
          code: `function sumAll(label = "Total", ...nums) {
  const total = nums.reduce((acc, n) => acc + n, 0);
  return \`\${label}: \${total}\`;
}
console.log(sumAll("Score", 10, 20, 30));`,
        },
        {
          id: 'js-3-3',
          title: 'Pure Functions',
          explanation: 'A pure function always returns the same output for identical inputs and mutates zero external state—making testing, caching, and debugging dramatically easier.',
          proRules: [
            'Avoid mutating input arrays or objects directly; return new copies.',
            'Isolate side effects (fetch, DOM, storage) at the edges of your app.',
            'Write small pure helpers you can unit-test in milliseconds.',
          ],
          code: `function addDiscount(price, pct) {
  return Number((price * (1 - pct / 100)).toFixed(2));
}
console.log(addDiscount(100, 15));`,
        },
        {
          id: 'js-3-4',
          title: 'Closures in Practice',
          explanation: 'A closure happens when an inner function remembers variables from the outer function where it was created—enabling private counters, memoizers, and event factories.',
          proRules: [
            'Use closures to encapsulate private mutable state cleanly.',
            'Avoid accidentally holding huge DOM trees inside long-lived closures.',
            'Verify loop closures use let/const so each iteration gets its own binding.',
          ],
          code: `function createCounter(start = 0) {
  let count = start;
  return () => ++count;
}
const nextId = createCounter(10);
console.log(nextId(), nextId(), nextId());`,
        },
        {
          id: 'js-3-5',
          title: 'Higher-Order Functions',
          explanation: 'Functions that accept or return other functions let you compose reusable logic like logging wrappers, filters, or debouncers.',
          proRules: [
            'Pass callbacks explicitly instead of duplicating loop boilerplate.',
            'Name wrapper functions clearly so stack traces stay readable.',
            'Keep function chains shallow for newcomer clarity.',
          ],
          code: `const withPrefix = (prefix) => (msg) => \`[\${prefix}] \${msg}\`;
const logInfo = withPrefix("DEMOX");
console.log(logInfo("Lesson loaded"));`,
        },
      ],
    },
    {
      id: 'js-ch4',
      number: 4,
      title: 'Arrays & Functional Pipelines',
      summary: 'Transform, filter, search, and aggregate collections immutably.',
      lessons: [
        {
          id: 'js-4-1',
          title: 'map & filter',
          explanation: 'map transforms every element into a new array of the same length, while filter keeps only elements matching a predicate test—both leaving the original array untouched.',
          proRules: [
            'Never use map() just for side effects—use for...of or forEach() instead.',
            'Chain filter() before map() to avoid transforming discarded items.',
            'Always return a value explicitly inside block-bodied map callbacks.',
          ],
          code: `const scores = [55, 82, 91, 68, 95];
const honors = scores.filter((s) => s >= 80).map((s) => \`\${s}%\`);
console.log("Honors:", honors);`,
        },
        {
          id: 'js-4-2',
          title: 'reduce Aggregation',
          explanation: 'reduce folds an entire array down into one value—a sum, lookup object, or grouped summary—using an accumulator passed between steps.',
          proRules: [
            'Always supply an explicit initial accumulator value (0, {}, []).',
            'Keep reduce callbacks simple; reach for for...of if logic turns complex.',
            'Avoid mutating external variables inside reduce.',
          ],
          code: `const cart = [
  { item: "Book", price: 18 },
  { item: "Course", price: 42 },
];
const total = cart.reduce((sum, entry) => sum + entry.price, 0);
console.log("Total USD:", total);`,
        },
        {
          id: 'js-4-3',
          title: 'find, some & every',
          explanation: 'Use find() for the first matching item, some() to check if any element matches, and every() to verify all elements satisfy a rule—each short-circuits as soon as it knows the answer.',
          proRules: [
            'Prefer some()/every() over filter().length > 0 because they exit early.',
            'Always handle undefined returned by find() when nothing matches.',
            'Use includes() for simple primitive membership checks.',
          ],
          code: `const users = [{ name: "Amina", done: true }, { name: "David", done: false }];
console.log("Any done:", users.some((u) => u.done));
console.log("All done:", users.every((u) => u.done));
console.log("First pending:", users.find((u) => !u.done)?.name);`,
        },
        {
          id: 'js-4-4',
          title: 'Safe Sorting (toSorted / copy)',
          explanation: 'Array.prototype.sort() mutates the original array AND sorts numbers alphabetically by default! Always clone first ([...arr]) and pass a numeric comparator.',
          proRules: [
            'Clone with [...arr] before calling sort() (or use ES2023 toSorted()).',
            'Always pass (a, b) => a - b when sorting numbers.',
            'Use a.localeCompare(b) for internationalized string sorting.',
          ],
          code: `const nums = [100, 5, 22, 9];
const sorted = [...nums].sort((a, b) => a - b);
console.log("Original:", nums, "Sorted:", sorted);`,
        },
        {
          id: 'js-4-5',
          title: 'Spread & Destructuring',
          explanation: 'Spread (...) copies and merges arrays immutably, while destructuring unpacks values cleanly into named constants in a single statement.',
          proRules: [
            'Use spread to add/update items without calling push()/splice() on React state.',
            'Supply defaults while destructuring optional values.',
            'Use Object/Array cloning carefully—spread performs a shallow copy.',
          ],
          code: `const base = ["HTML", "CSS"];
const full = [...base, "JavaScript"];
const [first, ...rest] = full;
console.log("First:", first, "Rest:", rest);`,
        },
      ],
    },
    {
      id: 'js-ch5',
      number: 5,
      title: 'Objects, Maps & Sets',
      summary: 'Model structured records, deduplicate lists, and manage object references cleanly.',
      lessons: [
        {
          id: 'js-5-1',
          title: 'Object Destructuring & Shorthand',
          explanation: 'Property shorthand ({ name }) and object destructuring ({ name, role = "student" }) make configuration objects and API payloads concise and readable.',
          proRules: [
            'Rename destructured keys clearly ({ id: userId }) to prevent shadowing.',
            'Avoid mutating object parameters—return merged copies { ...obj, updated: true }.',
            'Use Object.hasOwn(obj, key) instead of obj.hasOwnProperty(key).',
          ],
          code: `const name = "Sarah";
const track = "JavaScript";
const student = { name, track, level: 2 };
const { name: learner, level } = student;
console.log(learner, "Level", level);`,
        },
        {
          id: 'js-5-2',
          title: 'Object.keys / values / entries',
          explanation: 'Convert plain objects into iterable arrays with Object.entries() so you can transform dictionaries cleanly using map, filter, and for...of.',
          proRules: [
            'Use Object.entries() + Object.fromEntries() to filter or transform objects.',
            'Avoid assuming insertion order when keys are integer strings.',
            'Keep dynamic dictionary keys sanitized before bracket lookup.',
          ],
          code: `const progress = { html: 100, css: 80, js: 60 };
for (const [lang, pct] of Object.entries(progress)) {
  console.log(\`\${lang.toUpperCase()}: \${pct}%\`);
}`,
        },
        {
          id: 'js-5-3',
          title: 'Deduplicating with Set',
          explanation: 'A Set stores unique values with fast O(1) lookup via .has(). Converting an array through new Set(arr) removes duplicates in one line.',
          proRules: [
            'Use Set for completed-ID trackers, tags, and visited nodes.',
            'Convert back to array via [...set] when serializing to JSON.',
            'Remember Set equality checks object references, not deep content.',
          ],
          code: `const ids = ["html-1", "css-1", "html-1", "js-1"];
const unique = [...new Set(ids)];
console.log("Unique count:", unique.length, unique);`,
        },
        {
          id: 'js-5-4',
          title: 'Map for Dynamic Dictionaries',
          explanation: 'Unlike plain objects, Map accepts any key type (objects, numbers, strings), prevents prototype pollution collisions, and tracks exact .size natively.',
          proRules: [
            'Prefer Map when adding/deleting arbitrary user-supplied keys dynamically.',
            'Read .size directly instead of counting Object.keys().length.',
            'Use plain objects when serializing straight to JSON.',
          ],
          code: `const scores = new Map();
scores.set("Amina", 98);
scores.set("Peter", 94);
console.log("Count:", scores.size, "Amina:", scores.get("Amina"));`,
        },
        {
          id: 'js-5-5',
          title: 'JSON Serialization',
          explanation: 'JSON.stringify converts JS values into text for storage or network requests, and JSON.parse restores them. Always guard JSON.parse inside try/catch for untrusted data.',
          proRules: [
            'Wrap JSON.parse() in try/catch whenever reading localStorage or external input.',
            'Remember JSON strips functions, undefined values, and converts Dates to strings.',
            'Use JSON.stringify(obj, null, 2) for readable debug formatting.',
          ],
          code: `const data = { course: "JS", chapters: 10 };
const raw = JSON.stringify(data);
const parsed = JSON.parse(raw);
console.log("Parsed:", parsed.course, parsed.chapters);`,
        },
      ],
    },
    {
      id: 'js-ch6',
      number: 6,
      title: 'DOM & Browser Events',
      summary: 'Select, create, and update page elements safely with event delegation.',
      lessons: [
        {
          id: 'js-6-1',
          title: 'Selecting DOM Nodes Safely',
          explanation: 'querySelector() and querySelectorAll() accept any CSS selector and return matching DOM nodes cleanly. Always verify an element exists before updating it.',
          proRules: [
            'Cache frequently accessed DOM elements instead of re-querying inside loops.',
            'Convert querySelectorAll NodeLists with Array.from() or spread when calling map().',
            'Use textContent rather than innerHTML for plain user strings.',
          ],
          code: `const app = document.getElementById("app");
if (app) {
  app.textContent = "DOM updated safely via textContent!";
  console.log("Updated #app:", app.textContent);
}`,
        },
        {
          id: 'js-6-2',
          title: 'Creating Elements Safely',
          explanation: 'Building elements via document.createElement() and assigning textContent guarantees special characters like <script> render harmlessly as literal text.',
          proRules: [
            'Prefer createElement() + textContent over string-building innerHTML.',
            'Batch multiple appends with DocumentFragment when adding dozens of nodes.',
            'Keep styling cleanly in CSS classes via classList.add().',
          ],
          code: `const app = document.getElementById("app");
if (app) {
  const btn = document.createElement("button");
  btn.textContent = "Click Counter (0)";
  btn.style.cssText = "padding:8px 14px;border-radius:8px;border:0;background:#0071e3;color:#fff;cursor:pointer;";
  let count = 0;
  btn.addEventListener("click", () => {
    count += 1;
    btn.textContent = \`Click Counter (\${count})\`;
    console.log("Clicks:", count);
  });
  app.innerHTML = "";
  app.appendChild(btn);
}`,
        },
        {
          id: 'js-6-3',
          title: 'classList Toggling',
          explanation: 'element.classList exposes clean methods—add, remove, toggle, and contains—to switch CSS state classes without string-splitting className.',
          proRules: [
            'Toggle visual themes or active states through classes instead of inline style overrides.',
            'Pass the second boolean argument to classList.toggle("open", isOpen) for deterministic sync.',
            'Pair state classes with ARIA attributes where relevant.',
          ],
          code: `const app = document.getElementById("app");
if (app) {
  app.classList.add("ready", "highlighted");
  app.classList.toggle("highlighted");
  console.log("Has ready:", app.classList.contains("ready"));
}`,
        },
        {
          id: 'js-6-4',
          title: 'Event Delegation',
          explanation: 'Instead of attaching 100 click listeners to 100 list items, attach one listener to their parent container and inspect event.target.closest("button").',
          proRules: [
            'Use event.target.closest(selector) so clicks on nested icons still match.',
            'Store item IDs inside data-* attributes.',
            'Always call event.preventDefault() on handled form submits.',
          ],
          code: `const app = document.getElementById("app");
if (app) {
  app.innerHTML = '<div id="menu"><button data-lang="HTML">HTML</button> <button data-lang="JS">JS</button></div>';
  app.querySelector("#menu")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-lang]");
    if (btn) console.log("Picked:", btn.dataset.lang);
  });
  console.log("Delegation ready — click a button above!");
}`,
        },
        {
          id: 'js-6-5',
          title: 'Debouncing Rapid Events',
          explanation: 'Typing or window resizing fires dozens of events per second. Debouncing delays execution until the user pauses, keeping search boxes and previews snappy.',
          proRules: [
            'Clear the previous timer ID via clearTimeout before scheduling the next one.',
            'Use 180–300ms for live search inputs and code preview refreshes.',
            'Clean up active timers when components unmount.',
          ],
          code: `function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
const save = debounce((val) => console.log("Saved:", val), 50);
save("a");
save("ab");
save("abc");`,
        },
      ],
    },
    {
      id: 'js-ch7',
      number: 7,
      title: 'Asynchronous JavaScript',
      summary: 'Coordinate timers, Promises, async/await, parallel fetching, and cancellation.',
      lessons: [
        {
          id: 'js-7-1',
          title: 'Promises & States',
          explanation: 'A Promise represents a future value in one of three states: pending, fulfilled, or rejected. Chaining .then() and .catch() flattens nested callback pyramids.',
          proRules: [
            'Always attach a .catch() handler (or try/catch in async) to prevent unhandled rejections.',
            'Return the next Promise inside .then() to chain cleanly.',
            'Never wrap an already-Promise API inside new Promise().',
          ],
          code: `const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

delay(30, "Data ready").then((res) => console.log(res));`,
        },
        {
          id: 'js-7-2',
          title: 'async / await & Error Handling',
          explanation: 'async/await reads like synchronous top-to-bottom code while remaining completely non-blocking under the hood. Wrap awaited work inside try/catch/finally.',
          proRules: [
            'Reset loading indicators inside finally so errors never lock the UI.',
            'Avoid awaiting independent operations one-by-one when they can run concurrently.',
            'Throw descriptive Error instances rather than bare strings.',
          ],
          code: `async function loadLesson() {
  try {
    const title = await Promise.resolve("Async Mastery");
    console.log("Loaded:", title);
  } catch (err) {
    console.error("Failed:", err.message);
  }
}
loadLesson();`,
        },
        {
          id: 'js-7-3',
          title: 'Promise.all & allSettled',
          explanation: 'Promise.all runs independent promises in parallel and fails fast if any rejects; Promise.allSettled waits for every promise and reports individual statuses.',
          proRules: [
            'Use Promise.all for required parallel requests to cut total wait time.',
            'Use Promise.allSettled when partial failures are acceptable.',
            'Keep batch sizes reasonable to respect API rate limits.',
          ],
          code: `Promise.all([
  Promise.resolve("HTML"),
  Promise.resolve("CSS"),
  Promise.resolve("JS"),
]).then((langs) => console.log("Ready:", langs.join(", ")));`,
        },
        {
          id: 'js-7-4',
          title: 'AbortController Cancellation',
          explanation: 'When users switch tabs or type a new search query while a request is still in flight, AbortController cancels stale fetches so old responses never overwrite new UI.',
          proRules: [
            'Pass signal: controller.signal to fetch().',
            'Ignore AbortError in catch blocks—it represents intentional cancellation.',
            'Abort active requests inside cleanup hooks.',
          ],
          code: `const controller = new AbortController();
controller.signal.addEventListener("abort", () => {
  console.log("Request safely aborted");
});
controller.abort();`,
        },
        {
          id: 'js-7-5',
          title: 'Microtasks vs Macrotasks',
          explanation: 'Promise callbacks run in the microtask queue immediately after the current call stack clears—before setTimeout macrotasks—explaining exact console output ordering.',
          proRules: [
            'Never rely on setTimeout(..., 0) to guarantee exact execution order.',
            'Avoid blocking the main thread with heavy synchronous loops.',
            'Understand event loop order when debugging UI flicker or race conditions.',
          ],
          code: `console.log("1: sync start");
setTimeout(() => console.log("3: macrotask timeout"), 0);
Promise.resolve().then(() => console.log("2: microtask promise"));`,
        },
      ],
    },
    {
      id: 'js-ch8',
      number: 8,
      title: 'Modules & Classes',
      summary: 'Organize scalable apps with ES modules, encapsulation, and clean class design.',
      lessons: [
        {
          id: 'js-8-1',
          title: 'Classes & Constructors',
          explanation: 'ES6 classes provide clean syntactic sugar over prototypes for grouping state and methods together with clear constructors and readable inheritance.',
          proRules: [
            'Prefer plain objects + pure functions unless instances genuinely carry behavior.',
            'Initialize all instance properties inside the constructor.',
            'Keep classes small and focused on one clear responsibility.',
          ],
          code: `class Course {
  constructor(name, chapters) {
    this.name = name;
    this.chapters = chapters;
  }
  summary() {
    return \`\${this.name} (\${this.chapters} chapters)\`;
  }
}
const js = new Course("JavaScript", 10);
console.log(js.summary());`,
        },
        {
          id: 'js-8-2',
          title: 'Private Class Fields (#)',
          explanation: 'Prefixing a field with # enforces genuine engine-level privacy—external code cannot read or mutate internal state directly.',
          proRules: [
            'Use #private fields for sensitive counters, tokens, or invariants.',
            'Expose narrow getter or action methods instead of leaking internal arrays.',
            'Return cloned arrays from getters so callers cannot mutate private lists.',
          ],
          code: `class ProgressTracker {
  #done = new Set();
  complete(id) { this.#done.add(id); }
  get count() { return this.#done.size; }
}
const tracker = new ProgressTracker();
tracker.complete("js-1-1");
console.log("Completed:", tracker.count);`,
        },
        {
          id: 'js-8-3',
          title: 'Inheritance & super',
          explanation: 'extends lets a specialized subclass reuse base logic, calling super() inside its constructor before referencing `this`.',
          proRules: [
            'Prefer composition over deep inheritance hierarchies.',
            'Always call super() before reading or writing `this` in a subclass constructor.',
            'Override methods cleanly without breaking the parent contract.',
          ],
          code: `class Lesson {
  constructor(title) { this.title = title; }
  describe() { return \`Lesson: \${this.title}\`; }
}
class LabLesson extends Lesson {
  describe() { return \`[LAB] \${super.describe()}\`; }
}
console.log(new LabLesson("Async Fetch").describe());`,
        },
        {
          id: 'js-8-4',
          title: 'Named vs Default Exports',
          explanation: 'Named exports encourage consistent naming across files and enable better autocomplete and tree-shaking; reserve default exports for a module’s single main symbol.',
          proRules: [
            'Prefer named exports for utility modules and data libraries.',
            'Avoid circular imports between tightly coupled modules.',
            'Re-export clean public APIs from an index.ts barrel file.',
          ],
          code: `// Simulated module contract
const mathUtils = {
  clamp: (n, min, max) => Math.min(max, Math.max(min, n)),
};
console.log("Clamped 140:", mathUtils.clamp(140, 0, 100));`,
        },
        {
          id: 'js-8-5',
          title: 'Custom Error Classes',
          explanation: 'Extending Error lets catch blocks distinguish validation issues from network failures cleanly using instanceof.',
          proRules: [
            'Set this.name explicitly inside custom Error subclasses.',
            'Never swallow caught errors silently without handling or logging.',
            'Surface friendly plain-English messages to end users.',
          ],
          code: `class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}
try {
  throw new ValidationError("Email is required");
} catch (err) {
  console.log(err.name, "->", err.message);
}`,
        },
      ],
    },
    {
      id: 'js-ch9',
      number: 9,
      title: 'Browser APIs & Performance',
      summary: 'Persist preferences, format dates/currency with Intl, and write fast runtime code.',
      lessons: [
        {
          id: 'js-9-1',
          title: 'localStorage Safe Wrapper',
          explanation: 'localStorage persists small string key/value preferences across browser reloads. Always wrap reads and writes in try/catch because private modes or quotas can throw.',
          proRules: [
            'Never store passwords, secrets, or sensitive PII in localStorage.',
            'Version storage keys (e.g. app_prefs_v1) so future schema updates stay safe.',
            'Gracefully fall back to in-memory defaults if storage throws.',
          ],
          code: `try {
  localStorage.setItem("demox_demo", JSON.stringify({ theme: "dark" }));
  const loaded = JSON.parse(localStorage.getItem("demox_demo") || "{}");
  console.log("Stored theme:", loaded.theme);
} catch {
  console.log("Storage unavailable in sandbox");
}`,
        },
        {
          id: 'js-9-2',
          title: 'Intl Currency & Date Formatting',
          explanation: 'The built-in Intl API formats currencies, dates, and relative times correctly for every locale without shipping heavy date formatting libraries.',
          proRules: [
            'Use Intl.NumberFormat for prices and percentages.',
            'Use Intl.DateTimeFormat instead of manual string slicing.',
            'Respect undefined locale to honor the user’s browser language.',
          ],
          code: `const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
}).format(1299.5);
console.log("Formatted:", money);`,
        },
        {
          id: 'js-9-3',
          title: 'URL & URLSearchParams',
          explanation: 'Use the native URL and URLSearchParams constructors to parse and build query strings safely—automatically handling escaping without fragile regexes.',
          proRules: [
            'Never assemble query strings via raw string concatenation.',
            'Validate redirect URLs against allowed origins before navigating.',
            'Use searchParams.get() with explicit fallback defaults.',
          ],
          code: `const params = new URLSearchParams({ lang: "js", chapter: "9" });
console.log("Query:", params.toString(), "Lang:", params.get("lang"));`,
        },
        {
          id: 'js-9-4',
          title: 'Regular Expressions Basics',
          explanation: 'Regex concisely validates formats like usernames or extracts tokens. Always test edge cases and keep expressions readable to avoid catastrophic backtracking.',
          proRules: [
            'Use ^ and $ anchors when validating entire strings.',
            'Reset lastIndex or avoid reusing global (/g) regex objects across calls.',
            'Prefer built-in string methods (.includes, .startsWith) when regex is overkill.',
          ],
          code: `const slugRegex = /^[a-z0-9-]+$/;
console.log("Valid slug:", slugRegex.test("demox-turban-2026"));
console.log("Invalid slug:", slugRegex.test("Bad Slug!"));`,
        },
        {
          id: 'js-9-5',
          title: 'Algorithmic Time Complexity',
          explanation: 'Replacing nested O(n²) array scans (.includes inside a loop) with a Set O(n) lookup speeds up data processing dramatically as lists grow.',
          proRules: [
            'Convert lookup lists into a Set or Map before looping large datasets.',
            'Measure performance with real data before micro-optimizing tiny loops.',
            'Keep data transformations easy to read first, fast second.',
          ],
          code: `const completed = new Set(["js-1-1", "js-1-2", "js-1-3"]);
const syllabus = ["js-1-1", "js-1-2", "js-1-4"];
const pending = syllabus.filter((id) => !completed.has(id));
console.log("Pending:", pending);`,
        },
      ],
    },
    {
      id: 'js-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Build a reactive mini Task Store with immutable updates, filtering, and persistence.',
      lessons: [
        {
          id: 'js-10-1',
          title: 'Capstone: State Schema',
          explanation: 'Model tasks as plain immutable objects with unique IDs, trimmed titles, completion booleans, and predictable helper constructors.',
          proRules: [
            'Validate input strings before creating state entries.',
            'Keep state shape minimal and serializable to JSON.',
            'Use pure reducer-style helper functions.',
          ],
          code: `function createTask(id, title) {
  const clean = title.trim();
  if (!clean) throw new Error("Title cannot be empty");
  return { id, title: clean, done: false };
}
console.log(createTask("t1", "  Finish JS Track  "));`,
        },
        {
          id: 'js-10-2',
          title: 'Capstone: Immutable Toggle',
          explanation: 'Toggle task completion by returning a new mapped array with one replaced object copy—the exact pattern behind React and Redux.',
          proRules: [
            'Never mutate task.done = !task.done inside state arrays.',
            'Return unmodified references for unaffected siblings.',
            'Confirm updates via strict equality tests.',
          ],
          code: `const tasks = [
  { id: "1", title: "Read", done: false },
  { id: "2", title: "Code", done: false },
];
const toggle = (list, id) =>
  list.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
console.log(toggle(tasks, "2"));`,
        },
        {
          id: 'js-10-3',
          title: 'Capstone: Search & Filter',
          explanation: 'Combine case-insensitive substring matching with status filtering into one pure selector helper that powers instant search bars.',
          proRules: [
            'Trim and lowercase the search query once outside the filter loop.',
            'Return the full list cleanly when the query is empty.',
            'Support filtering by All / Active / Completed.',
          ],
          code: `const items = [
  { title: "Learn Grid", done: true },
  { title: "Learn Async JS", done: false },
];
const filterTasks = (list, q) => {
  const term = q.trim().toLowerCase();
  return term ? list.filter((i) => i.title.toLowerCase().includes(term)) : list;
};
console.log(filterTasks(items, "async"));`,
        },
        {
          id: 'js-10-4',
          title: 'Capstone: Progress Summary',
          explanation: 'Derive completion counts and clamped percentages on the fly from state rather than duplicating stale counters.',
          proRules: [
            'Compute derived values from the single source of truth.',
            'Guard against division by zero on empty lists.',
            'Round display percentages predictably.',
          ],
          code: `function getStats(list) {
  const total = list.length;
  const done = list.filter((t) => t.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { done, total, pct };
}
console.log(getStats([{ done: true }, { done: true }, { done: false }]));`,
        },
        {
          id: 'js-10-5',
          title: 'Capstone: Live Mini App',
          explanation: 'Wire the pure task engine directly to DOM buttons in the preview pane to create a complete, interactive mini application right inside the browser.',
          proRules: [
            'Keep rendering logic cleanly separated from state updates.',
            'Use textContent for user-entered labels.',
            'Always provide immediate visual confirmation after every click.',
          ],
          code: `const app = document.getElementById("app");
if (app) {
  let done = 1;
  const total = 3;
  const render = () => {
    app.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = \`Progress: \${done}/\${total} (\${Math.round((done / total) * 100)}%)\`;
    const b = document.createElement("button");
    b.textContent = done < total ? "Complete Next Task" : "Reset";
    b.style.cssText = "padding:8px 14px;background:#0071e3;color:#fff;border:0;border-radius:8px;cursor:pointer;";
    b.onclick = () => { done = done < total ? done + 1 : 0; render(); console.log("Done:", done); };
    app.append(p, b);
  };
  render();
}`,
        },
      ],
    },
  ],
};
