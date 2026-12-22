import { TutorialStep } from './curriculum';

export const EXTRA_WEB_COURSES: Record<string, TutorialStep[]> = {
  html: [
    {
      id: 'html-3',
      title: 'Images, Links & Media Attributes',
      summary: 'Connect pages together with anchor tags and display accessible images with descriptive alt text and safe sizing.',
      code: `<section class="media-card">
  <h2>Featured Project</h2>
  <img src="https://placehold.co/320x160/0071e3/ffffff?text=DEMOX+HTML" alt="DEMOX HTML banner preview" width="320" height="160" />
  <p>Always add <strong>alt</strong> text so screen readers describe images clearly.</p>
  <a href="#top">Jump to top</a>
</section>`,
      lineNotes: [
        { line: 1, note: '<section> groups related content with a heading.' },
        { line: 3, note: '<img> embeds an image; alt describes it if it cannot load or for assistive tech.' },
        { line: 4, note: '<strong> marks important words semantically.' },
        { line: 5, note: '<a> links to another page or an in-page section ID.' },
      ],
      tip: 'Always include width and height on images to prevent layout shift while pages load.',
      quiz: {
        question: 'Which attribute on <img> describes the image for screen readers?',
        options: ['alt', 'title-only', 'caption', 'href'],
        correctIndex: 0,
        explanation: 'The alt attribute provides fallback text for accessibility and broken image links.',
      },
      webPreset: {
        html: `<section class="media-card">\n  <h2>Featured Project</h2>\n  <div class="banner">DEMOX HTML5</div>\n  <p>Always pair images and links with clear, descriptive text.</p>\n  <a href="#preview" onclick="event.preventDefault(); console.log('Opened project link')">Open project</a>\n</section>`,
        css: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f5f5f7; }\n.media-card { background: white; padding: 20px; border-radius: 14px; border: 1px solid #d1d5db; max-width: 360px; }\n.banner { height: 110px; border-radius: 10px; background: linear-gradient(135deg, #0071e3, #0ea5e9); color: white; display: grid; place-items: center; font-weight: 700; font-size: 20px; }\na { color: #0071e3; font-weight: 600; text-decoration: none; }`,
        js: `console.log("Chapter 3 media card loaded.");`,
      },
    },
    {
      id: 'html-4',
      title: 'Tables & Structured Data',
      summary: 'Present rows and columns clearly using semantic <table>, <thead>, <tbody>, <tr>, <th>, and <td> tags.',
      code: `<table>
  <thead>
    <tr>
      <th>Language</th>
      <th>Level</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML5</td>
      <td>Beginner</td>
    </tr>
    <tr>
      <td>Python</td>
      <td>Beginner</td>
    </tr>
  </tbody>
</table>`,
      lineNotes: [
        { line: 1, note: '<table> wraps tabular data only — never use it for page layouts.' },
        { line: 2, note: '<thead> groups column headers separately from body rows.' },
        { line: 4, note: '<th> defines a bold header cell recognized by screen readers.' },
        { line: 9, note: '<tr> starts a table row and <td> holds each data value.' },
      ],
      tip: 'Use CSS border-collapse: collapse to make table borders crisp and single-pixel.',
      quiz: {
        question: 'Which tag represents a column header cell inside a table?',
        options: ['<td>', '<th>', '<trh>', '<head>'],
        correctIndex: 1,
        explanation: '<th> marks a header cell so browsers and assistive tech associate it with its column.',
      },
      webPreset: {
        html: `<table>\n  <thead>\n    <tr><th>Language</th><th>Track</th><th>Difficulty</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>HTML5</td><td>Web</td><td>Beginner</td></tr>\n    <tr><td>CSS3</td><td>Web</td><td>Beginner</td></tr>\n    <tr><td>SQL</td><td>Data</td><td>Beginner</td></tr>\n  </tbody>\n</table>`,
        css: `body { font-family: system-ui, sans-serif; padding: 24px; }\ntable { width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; }\nth, td { text-align: left; padding: 10px 14px; border-bottom: 1px solid #e2e8f0; }\nth { background: #f1f5f9; font-weight: 700; }`,
        js: `console.log("Rendered structured HTML table.");`,
      },
    },
    {
      id: 'html-5',
      title: 'Semantic Layout & Accessibility Capstone',
      summary: 'Assemble a complete accessible landing layout combining <header>, <nav>, <main>, <article>, and <footer>.',
      code: `<header>
  <h1>My Portfolio</h1>
  <nav aria-label="Main">
    <a href="#work">Work</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
<main>
  <article id="work">
    <h2>First Web App</h2>
    <p>Built with clean semantic HTML5 landmarks.</p>
  </article>
</main>
<footer><p>Built by a DEMOX TURBAN learner.</p></footer>`,
      lineNotes: [
        { line: 1, note: '<header> holds the brand title and navigation links.' },
        { line: 3, note: 'aria-label helps screen readers distinguish multiple <nav> bars.' },
        { line: 9, note: '<article> wraps a self-contained piece of content.' },
        { line: 14, note: '<footer> holds closing copyright or contact info.' },
      ],
      tip: 'Test every page with the Tab key only — users should be able to reach every link and button.',
      quiz: {
        question: 'Which HTML5 landmark wraps self-contained content like a blog post or project card?',
        options: ['<article>', '<span>', '<div>', '<meta>'],
        correctIndex: 0,
        explanation: '<article> communicates that the content makes sense on its own if shared or reused.',
      },
      webPreset: {
        html: `<header class="site-head">\n  <strong>My Portfolio</strong>\n  <nav aria-label="Main"><a href="#work">Work</a> <a href="#contact">Contact</a></nav>\n</header>\n<main class="wrap">\n  <article id="work">\n    <h1>Hello, Web!</h1>\n    <p>You completed the full HTML5 course structure.</p>\n  </article>\n</main>\n<footer id="contact" class="site-foot">Built in DEMOX TURBAN</footer>`,
        css: `body { margin: 0; font-family: system-ui, sans-serif; color: #1d1d1f; }\n.site-head { display: flex; justify-content: space-between; align-items: center; padding: 14px 20px; background: #0f172a; color: white; }\n.site-head a { color: #93c5fd; margin-left: 12px; text-decoration: none; font-size: 14px; }\n.wrap { padding: 32px 20px; }\n.site-foot { padding: 14px 20px; background: #f1f5f9; font-size: 12px; color: #475569; }`,
        js: `console.log("HTML5 capstone ready!");`,
      },
    },
  ],
  css: [
    {
      id: 'css-3',
      title: 'CSS Grid Page Layouts',
      summary: 'Build two-dimensional responsive card grids effortlessly using display: grid and repeat(auto-fit, ...).',
      code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 14px;
}
.tile {
  padding: 20px;
  border-radius: 12px;
  background: #0071e3;
  color: white;
}`,
      lineNotes: [
        { line: 2, note: 'display: grid enables rows and columns in one container.' },
        { line: 3, note: 'auto-fit + minmax() automatically wraps cards cleanly on phones.' },
        { line: 4, note: 'gap creates uniform spacing between columns and rows.' },
      ],
      tip: 'Use Flexbox for single-row bars and CSS Grid for full card galleries or dashboards.',
      quiz: {
        question: 'Which CSS unit shares remaining free space evenly in CSS Grid?',
        options: ['fr', 'pt', 'em', 'vw'],
        correctIndex: 0,
        explanation: 'The fractional unit (fr) divides leftover container width proportionally.',
      },
      webPreset: {
        html: `<div class="grid">\n  <div class="tile">Card 1</div>\n  <div class="tile">Card 2</div>\n  <div class="tile">Card 3</div>\n  <div class="tile">Card 4</div>\n</div>`,
        css: `body { font-family: system-ui, sans-serif; padding: 20px; background: #f5f5f7; }\n.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; }\n.tile { background: #0071e3; color: white; padding: 24px 12px; border-radius: 12px; font-weight: 700; text-align: center; }`,
        js: `console.log("CSS Grid rendered.");`,
      },
    },
    {
      id: 'css-4',
      title: 'Colors, Variables & Frosted Glass',
      summary: 'Define reusable custom properties in :root and craft Apple-style translucent frosted surfaces with backdrop-filter.',
      code: `:root {
  --accent: #0071e3;
}
.glass-box {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.85);
  border-radius: 18px;
}`,
      lineNotes: [
        { line: 2, note: '--accent stores a reusable color variable accessed with var(--accent).' },
        { line: 5, note: 'Semi-transparent rgba() lets background colors glow through.' },
        { line: 6, note: 'backdrop-filter: blur() creates the frosted glass blur effect.' },
      ],
      tip: 'Always verify text contrast on translucent surfaces so readability stays high.',
      quiz: {
        question: 'Which CSS property blurs whatever sits behind a semi-transparent element?',
        options: ['backdrop-filter', 'filter-blur', 'opacity', 'box-shadow'],
        correctIndex: 0,
        explanation: 'backdrop-filter: blur() blurs the content behind an element without blurring its text.',
      },
      webPreset: {
        html: `<div class="backdrop">\n  <div class="glass-box">\n    <h2>Frosted Glass</h2>\n    <p>Smooth translucent blur powered by CSS.</p>\n  </div>\n</div>`,
        css: `body { margin: 0; font-family: system-ui, sans-serif; }\n.backdrop { min-height: 220px; display: grid; place-items: center; background: linear-gradient(135deg, #2563eb, #06b6d4, #6366f1); padding: 20px; }\n.glass-box { background: rgba(255,255,255,0.68); backdrop-filter: blur(18px); padding: 24px 28px; border-radius: 18px; border: 1px solid rgba(255,255,255,0.85); color: #0f172a; }\nh2 { margin: 0 0 6px; }`,
        js: `console.log("Glass surface active.");`,
      },
    },
    {
      id: 'css-5',
      title: 'Transitions & Responsive Media Queries',
      summary: 'Make interfaces respond gracefully to every screen size and add silky hover transitions.',
      code: `.btn {
  padding: 12px 20px;
  background: #0071e3;
  color: white;
  border: none;
  border-radius: 999px;
  transition: transform 0.15s ease, background 0.15s ease;
}
.btn:hover {
  background: #005bb5;
  transform: translateY(-2px);
}
@media (max-width: 600px) {
  .btn { width: 100%; }
}`,
      lineNotes: [
        { line: 7, note: 'transition animates property changes smoothly instead of snapping.' },
        { line: 11, note: 'transform: translateY(-2px) lifts the button subtly on hover.' },
        { line: 13, note: '@media applies full-width button styling on narrow mobile screens.' },
      ],
      tip: 'Prefer animating transform and opacity for smooth 60fps performance.',
      quiz: {
        question: 'Which CSS rule lets you apply styles only on small mobile viewports?',
        options: ['@media', '@keyframes', '@import', '@font-face'],
        correctIndex: 0,
        explanation: '@media queries adapt layouts conditionally based on viewport width and device features.',
      },
      webPreset: {
        html: `<button class="btn" onclick="console.log('Clicked responsive button!')">Hover &amp; Click Me</button>`,
        css: `body { font-family: system-ui, sans-serif; padding: 32px; display: grid; place-items: center; }\n.btn { padding: 12px 24px; background: #0071e3; color: white; border: none; border-radius: 999px; font-weight: 600; cursor: pointer; transition: transform 0.15s ease, background 0.15s ease; }\n.btn:hover { background: #005bb5; transform: translateY(-2px); }\n@media (max-width: 500px) { .btn { width: 100%; } }`,
        js: `console.log("Hover the button to see the smooth lift.");`,
      },
    },
  ],
  javascript: [
    {
      id: 'js-3',
      title: 'Arrays, Loops & Transform Methods',
      summary: 'Store ordered lists and process them cleanly with .map(), .filter(), and for...of loops.',
      code: `const scores = [45, 78, 92, 61, 88];
const passed = scores.filter((s) => s >= 70);
const labels = passed.map((s) => s + "%");
console.log("Passed:", labels.join(", "));`,
      lineNotes: [
        { line: 1, note: 'const declares an array holding multiple numeric values.' },
        { line: 2, note: '.filter() keeps only items where the arrow callback returns true.' },
        { line: 3, note: '.map() transforms every item into a new formatted array.' },
        { line: 4, note: '.join(", ") turns the array into a readable string.' },
      ],
      tip: 'Use .map() and .filter() instead of mutating original arrays so bugs are easier to spot.',
      quiz: {
        question: 'Which array method returns a new array containing only items that match a condition?',
        options: ['.filter()', '.push()', '.sort()', '.join()'],
        correctIndex: 0,
        explanation: '.filter() creates a new array keeping only elements whose test returns true.',
      },
      webPreset: {
        html: `<div class="out"><h3>Passing Scores</h3><p id="res">Loading...</p></div>`,
        css: `body { font-family: system-ui, sans-serif; padding: 24px; }\n.out { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px; }`,
        js: `const scores = [45, 78, 92, 61, 88];\nconst passed = scores.filter((s) => s >= 70);\ndocument.getElementById("res").textContent = passed.map((s) => s + "%").join(", ");\nconsole.log("Passing count:", passed.length);`,
      },
    },
    {
      id: 'js-4',
      title: 'Objects & Clean Functions',
      summary: 'Bundle related data inside objects and write reusable arrow functions with default parameters.',
      code: `const learner = { name: "Peter", track: "JavaScript", points: 120 };
function addPoints(user, bonus = 25) {
  return user.name + " now has " + (user.points + bonus) + " pts";
}
console.log(addPoints(learner));`,
      lineNotes: [
        { line: 1, note: 'Objects store named key/value pairs describing one entity.' },
        { line: 2, note: 'bonus = 25 provides a safe default when no second argument is passed.' },
        { line: 3, note: 'return sends the computed result back to the caller.' },
      ],
      tip: 'Destructuring like const { name, track } = learner keeps code concise and readable.',
      quiz: {
        question: 'What keyword sends a value back out of a JavaScript function?',
        options: ['return', 'send', 'export', 'break'],
        correctIndex: 0,
        explanation: 'return exits the function and hands the resulting value to whoever called it.',
      },
      webPreset: {
        html: `<p id="status" style="font-family: system-ui; padding: 20px; font-weight: 600;"></p>`,
        css: `body { margin: 0; background: #f5f5f7; }`,
        js: `const learner = { name: "Amina", points: 120 };\nfunction reward(user, bonus = 30) { return user.name + ": " + (user.points + bonus) + " pts"; }\nconst msg = reward(learner);\ndocument.getElementById("status").textContent = msg;\nconsole.log(msg);`,
      },
    },
    {
      id: 'js-5',
      title: 'Async Logic & Promises',
      summary: 'Handle delayed work cleanly using async/await and try/catch error safety.',
      code: `function delayGreeting(name) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Welcome, " + name + "!"), 300);
  });
}
async function run() {
  const msg = await delayGreeting("Coder");
  console.log(msg);
}
run();`,
      lineNotes: [
        { line: 2, note: 'A Promise represents a value that will finish in the future.' },
        { line: 6, note: 'async allows using await inside the function.' },
        { line: 7, note: 'await pauses cleanly until the Promise resolves.' },
      ],
      tip: 'Always wrap await fetch(...) calls inside try/catch to handle offline errors gracefully.',
      quiz: {
        question: 'Which keyword must appear on a function declaration before using await inside it?',
        options: ['async', 'defer', 'awaitable', 'promise'],
        correctIndex: 0,
        explanation: 'Only async functions (or ES module top-level) can pause with await.',
      },
      webPreset: {
        html: `<button id="go">Run Async Greeting</button><p id="msg"></p>`,
        css: `body { font-family: system-ui, sans-serif; padding: 24px; }\nbutton { padding: 10px 16px; border-radius: 8px; border: 0; background: #0071e3; color: white; font-weight: 600; cursor: pointer; }`,
        js: `const delay = (ms) => new Promise((r) => setTimeout(r, ms));\ndocument.getElementById("go").addEventListener("click", async () => {\n  const out = document.getElementById("msg");\n  out.textContent = "Loading...";\n  await delay(400);\n  out.textContent = "Async task completed!";\n  console.log("Done!");\n});`,
      },
    },
  ],
  typescript: [
    {
      id: 'ts-2',
      title: 'Interfaces & Object Shapes',
      summary: 'Define strict contracts for user records, API payloads, and component props with interface.',
      code: `interface Course {
  id: string;
  title: string;
  chapters: number;
}
const htmlCourse: Course = { id: "html", title: "HTML5", chapters: 5 };
console.log(htmlCourse.title, htmlCourse.chapters);`,
      lineNotes: [
        { line: 1, note: 'interface declares the exact properties an object must contain.' },
        { line: 6, note: 'TypeScript flags an error immediately if a field is missing or mistyped.' },
      ],
      tip: 'Use readonly on IDs and optional ? on fields that might be omitted.',
      quiz: {
        question: 'What happens if an object typed as Course omits a required property?',
        options: ['TypeScript reports a compile error', 'It deletes the property silently', 'It converts it to a string', 'Nothing happens'],
        correctIndex: 0,
        explanation: 'TypeScript catches missing required properties before your app ever runs.',
      },
    },
    {
      id: 'ts-3',
      title: 'Union Types & Narrowing',
      summary: 'Restrict variables to exact allowed values using union types like "web" | "sandbox" and narrow them safely.',
      code: `type Mode = "web" | "sandbox";
function describe(mode: Mode): string {
  if (mode === "web") return "Live HTML/CSS/JS preview";
  return "Code sandbox console";
}
console.log(describe("web"));`,
      lineNotes: [
        { line: 1, note: 'Union types limit values strictly to listed options.' },
        { line: 3, note: 'Comparing mode narrows its type inside the if branch.' },
      ],
      tip: 'Prefer literal unions over loose strings for status flags and modes.',
      quiz: {
        question: 'Which symbol combines multiple possible types into a union?',
        options: ['|', '&', '||', '=>'],
        correctIndex: 0,
        explanation: 'The single pipe | defines a union type in TypeScript (e.g., string | number).',
      },
    },
    {
      id: 'ts-4',
      title: 'Generics for Reusable Code',
      summary: 'Write type-safe helpers that work across any data type without losing autocomplete.',
      code: `function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}
console.log(firstItem(["HTML", "CSS", "JS"]));
console.log(firstItem([10, 20, 30]));`,
      lineNotes: [
        { line: 1, note: '<T> is a type parameter that adapts to whatever array type you pass.' },
        { line: 2, note: 'Returning T | undefined safely reflects empty arrays.' },
      ],
      tip: 'Generics eliminate repetitive copy-pasted functions and remove the need for any.',
      quiz: {
        question: 'Why do TypeScript developers use generics like <T>?',
        options: ['To keep reusable code strictly typed', 'To disable all type checks', 'To slow down builds', 'To replace JSON'],
        correctIndex: 0,
        explanation: 'Generics preserve full type information for any type passed into a function or container.',
      },
    },
    {
      id: 'ts-5',
      title: 'Utility Types & Safe App Logic',
      summary: 'Leverage built-in helpers like Partial<T>, Pick<T>, and Record<K, V> to model updates cleanly.',
      code: `interface Profile {
  name: string;
  level: number;
}
function updateProfile(base: Profile, patch: Partial<Profile>): Profile {
  return { ...base, ...patch };
}
console.log(updateProfile({ name: "Peter", level: 1 }, { level: 5 }).level);`,
      lineNotes: [
        { line: 5, note: 'Partial<Profile> makes every property optional for safe updates.' },
        { line: 6, note: 'Object spread combines old and updated fields immutably.' },
      ],
      tip: 'Avoid the any type — reach for unknown or specific utility types instead.',
      quiz: {
        question: 'What does Partial<T> do to an interface T?',
        options: ['Makes all properties optional', 'Deletes half of its fields', 'Makes fields readonly', 'Converts values to strings'],
        correctIndex: 0,
        explanation: 'Partial<T> marks every property in T optional, ideal for update patches.',
      },
    },
  ],
  python: [
    {
      id: 'py-3',
      title: 'Lists, Loops & Comprehensions',
      summary: 'Store collections in lists, loop cleanly with for, and transform data concisely.',
      code: `languages = ["HTML", "Python", "SQL", "Rust"]
for lang in languages:
    print(f"Learning: {lang}")
upper_langs = [x.upper() for x in languages]
print(f"Total: {len(upper_langs)}")`,
      lineNotes: [
        { line: 1, note: 'Lists store ordered items inside square brackets.' },
        { line: 2, note: 'for loops iterate through each item without manual index counters.' },
        { line: 4, note: 'List comprehensions build transformed lists in one clean line.' },
      ],
      tip: 'Consistent 4-space indentation defines code blocks in Python.',
      quiz: {
        question: 'Which Python function returns how many items are in a list?',
        options: ['len()', 'size()', 'countAll()', 'length()'],
        correctIndex: 0,
        explanation: 'len(my_list) returns the exact item count for lists, strings, dicts, and sets.',
      },
    },
    {
      id: 'py-4',
      title: 'Functions & Default Arguments',
      summary: 'Organize reusable logic using def, return values, and default parameters.',
      code: `def greet(name, course="Python"):
    return f"Welcome {name} to {course}!"

msg = greet("Amina")
print(msg)
print(greet("Peter", "AI"))`,
      lineNotes: [
        { line: 1, note: 'def starts a function definition; course="Python" is a default.' },
        { line: 2, note: 'return outputs a formatted f-string value.' },
      ],
      tip: 'Write short single-purpose functions so your scripts stay easy to test.',
      quiz: {
        question: 'Which keyword begins a function definition in Python?',
        options: ['def', 'func', 'function', 'fn'],
        correctIndex: 0,
        explanation: 'Python uses def followed by the function name and colon.',
      },
    },
    {
      id: 'py-5',
      title: 'Dictionaries & Error Handling',
      summary: 'Model structured records with dictionaries and guard risky steps using try/except.',
      code: `student = {"name": "Peter", "score": 95}
print(f"Student: {student['name']}")
print(f"Grade: {student['score']}")
try:
    ratio = 100 / 5
    print(f"Ratio: {ratio}")
except ZeroDivisionError:
    print("Cannot divide by zero")`,
      lineNotes: [
        { line: 1, note: 'Dictionaries map unique keys to values inside curly braces.' },
        { line: 4, note: 'try wraps code that might raise a runtime error.' },
        { line: 7, note: 'except catches specific exceptions cleanly instead of crashing.' },
      ],
      tip: 'Use student.get("email", "N/A") to avoid KeyError when a key might be missing.',
      quiz: {
        question: 'Which block catches errors raised inside a try block in Python?',
        options: ['except', 'catch', 'rescue', 'handle'],
        correctIndex: 0,
        explanation: 'Python pairs try: with except: to handle exceptions safely.',
      },
    },
  ],
  sql: [
    {
      id: 'sql-2',
      title: 'Filtering Rows with WHERE',
      summary: 'Narrow large tables down to exact records matching conditions, ranges, and comparisons.',
      code: `SELECT name, track, progress FROM students WHERE progress >= 85;`,
      lineNotes: [
        { line: 1, note: 'WHERE filters rows before returning them to the application.' },
      ],
      tip: 'Filter with WHERE early so queries return only the rows you actually need.',
      quiz: {
        question: 'Which SQL clause filters rows based on a condition?',
        options: ['WHERE', 'ORDER BY', 'GROUP BY', 'LIMIT'],
        correctIndex: 0,
        explanation: 'WHERE evaluates a boolean condition on each row to decide whether to include it.',
      },
    },
    {
      id: 'sql-3',
      title: 'Sorting & Limiting Results',
      summary: 'Rank leaderboards and latest records using ORDER BY DESC and LIMIT.',
      code: `SELECT name, progress FROM students ORDER BY progress DESC LIMIT 3;`,
      lineNotes: [
        { line: 1, note: 'ORDER BY progress DESC sorts highest first; LIMIT 3 takes the top 3.' },
      ],
      tip: 'Always pair LIMIT with ORDER BY so results come back in a predictable order.',
      quiz: {
        question: 'Which keyword sorts SQL query results from highest to lowest?',
        options: ['DESC', 'ASC', 'TOP', 'MAX'],
        correctIndex: 0,
        explanation: 'DESC stands for descending order (largest numbers or newest dates first).',
      },
    },
    {
      id: 'sql-4',
      title: 'Aggregates & COUNT(*)',
      summary: 'Compute totals and summary metrics right inside the database with COUNT(*).',
      code: `SELECT COUNT(*) FROM students WHERE progress >= 80;`,
      lineNotes: [
        { line: 1, note: 'COUNT(*) returns the number of rows matching the query.' },
      ],
      tip: 'Aggregate functions like COUNT, SUM, AVG, MIN, and MAX run fast inside SQL engines.',
      quiz: {
        question: 'What does SELECT COUNT(*) FROM courses return?',
        options: ['Total number of rows in courses', 'The first course title', 'All columns', 'The largest ID'],
        correctIndex: 0,
        explanation: 'COUNT(*) counts every row matching the FROM and WHERE clauses.',
      },
    },
    {
      id: 'sql-5',
      title: 'Querying Course Catalogs',
      summary: 'Combine SELECT columns, filtering, sorting, and caps to power real dashboards.',
      code: `SELECT title, category, lessons FROM courses WHERE lessons >= 1 ORDER BY lessons DESC LIMIT 5;`,
      lineNotes: [
        { line: 1, note: 'Combining SELECT, WHERE, ORDER BY, and LIMIT forms the core reporting query.' },
      ],
      tip: 'Select explicit column names instead of SELECT * in production APIs.',
      quiz: {
        question: 'Why do developers prefer listing column names instead of SELECT *?',
        options: ['Better speed and clarity', 'SELECT * deletes rows', 'It disables WHERE', 'It changes types'],
        correctIndex: 0,
        explanation: 'Fetching only needed columns reduces payload size and avoids breaking when schemas grow.',
      },
    },
  ],
};
