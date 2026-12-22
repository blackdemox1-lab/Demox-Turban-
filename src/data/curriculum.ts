export type LanguageCategory = 'All' | 'Web' | 'Systems' | 'Data & Backend' | 'Mobile & Scripting';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CodeLineExplanation {
  line: number;
  note: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  summary: string;
  code: string;
  lineNotes: CodeLineExplanation[];
  tip: string;
  quiz: QuizQuestion;
  webPreset?: {
    html: string;
    css: string;
    js: string;
  };
}

export interface LanguageItem {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<LanguageCategory, 'All'>;
  difficulty: DifficultyLevel;
  year: number;
  extension: string;
  paradigm: string;
  tagline: string;
  description: string;
  usedFor: string[];
  howToView: string;
  runCommand: string;
  sampleCode: string;
  steps: TutorialStep[];
}

export interface WebTemplate {
  id: string;
  name: string;
  description: string;
  html: string;
  css: string;
  js: string;
}

export const OWNER_INFO = {
  name: 'Mbuusi Peter',
  brand: 'DEMOX TURBAN',
  email: 'blackdemox1@gmail.com',
  role: 'Founder & Lead Educator',
  responseTime: 'Within 24 to 48 hours via email',
};

export const LANGUAGES: LanguageItem[] = [
  {
    id: 'html',
    name: 'HTML5',
    shortLabel: 'HTML',
    category: 'Web',
    difficulty: 'Beginner',
    year: 1993,
    extension: '.html',
    paradigm: 'Declarative Markup',
    tagline: 'The structural skeleton of every web page.',
    description:
      'HTML defines headings, paragraphs, buttons, images, forms, and semantic landmarks so browsers and screen readers understand your page.',
    usedFor: ['Websites', 'Email templates', 'Documentation', 'Web apps'],
    howToView: 'Right-click any page in your browser and choose View Page Source or press Ctrl+U / Cmd+Option+U.',
    runCommand: 'Open index.html directly in any browser',
    sampleCode: `<!DOCTYPE html>
<html lang="en">
  <body>
    <main class="card">
      <h1>Hello, DEMOX TURBAN</h1>
      <p>HTML gives every element meaning and structure.</p>
      <button onclick="alert('Structure works!')">Click Me</button>
    </main>
  </body>
</html>`,
    steps: [
      {
        id: 'html-1',
        title: 'Document Skeleton & Headings',
        summary: 'Every HTML page wraps visible content inside <body> and uses semantic tags like <main>, <h1>, and <p> to establish clear hierarchy.',
        code: `<main>
  <h1>Welcome to DEMOX TURBAN</h1>
  <p>Structure your content before styling it.</p>
  <a href="#learn">Start reading</a>
</main>`,
        lineNotes: [
          { line: 1, note: '<main> marks the primary content region for browsers and assistive tools.' },
          { line: 2, note: '<h1> is the single top-level page heading defining the topic.' },
          { line: 3, note: '<p> wraps body copy in a readable paragraph block.' },
          { line: 4, note: '<a> creates a clickable link using the href destination attribute.' },
        ],
        tip: 'Use only one <h1> per page, then step down logically to <h2> and <h3>.',
        quiz: {
          question: 'Which HTML tag defines the main unique content area of a page?',
          options: ['<main>', '<bold>', '<style>', '<line>'],
          correctIndex: 0,
          explanation: 'The semantic <main> element tells browsers and screen readers where primary content begins.',
        },
        webPreset: {
          html: `<main class="welcome-card">\n  <h1>Welcome to DEMOX TURBAN</h1>\n  <p>Edit this text directly to see the live browser update immediately.</p>\n  <a class="cta-link" href="#demo" onclick="event.preventDefault(); console.log('Link clicked!')">Explore lesson</a>\n</main>`,
          css: `body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n  color: #0f172a;\n}\n.welcome-card {\n  max-width: 420px;\n  padding: 28px;\n  background: white;\n  border: 1px solid #cbd5e1;\n  border-radius: 14px;\n}\nh1 { margin: 0 0 10px; font-size: 24px; }\np { margin: 0 0 18px; line-height: 1.6; color: #475569; }\n.cta-link {\n  display: inline-block;\n  padding: 10px 16px;\n  background: #1d4ed8;\n  color: white;\n  text-decoration: none;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 14px;\n}`,
          js: `console.log("HTML skeleton rendered cleanly.");`,
        },
      },
      {
        id: 'html-2',
        title: 'Lists, Forms & Accessibility',
        summary: 'Combine <label> with <input> so users can click the text label to focus the field and screen readers announce what to type.',
        code: `<form id="signup">
  <label for="email">Your email</label>
  <input id="email" type="email" placeholder="you@example.com" required />
  <button type="submit">Join tutorial</button>
</form>`,
        lineNotes: [
          { line: 1, note: '<form> groups related inputs so they can be validated and submitted together.' },
          { line: 2, note: 'The for="email" attribute links this label directly to the input with id="email".' },
          { line: 3, note: 'type="email" triggers built-in format checking and helpful mobile keyboards.' },
          { line: 4, note: 'type="submit" fires the form submit event when clicked or pressing Enter.' },
        ],
        tip: 'Never rely on placeholder text alone; always pair every input with a visible <label>.',
        quiz: {
          question: 'Which attribute connects a <label> to a specific <input>?',
          options: ['href', 'for (matching input id)', 'class', 'value'],
          correctIndex: 1,
          explanation: 'Matching the label "for" attribute to the input "id" enables click-to-focus and accessibility.',
        },
        webPreset: {
          html: `<form class="form-box" id="signup">\n  <h2>Lesson Reminder</h2>\n  <label for="email">Your email</label>\n  <input id="email" type="email" placeholder="student@example.com" required />\n  <button type="submit">Save reminder</button>\n  <p id="status"></p>\n</form>`,
          css: `body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f8fafc; }\n.form-box { width: 320px; padding: 24px; background: white; border: 1px solid #cbd5e1; border-radius: 12px; display: grid; gap: 10px; }\nh2 { margin: 0 0 4px; font-size: 20px; }\nlabel { font-size: 13px; font-weight: 600; color: #334155; }\ninput { padding: 10px 12px; border: 1px solid #94a3b8; border-radius: 8px; font-size: 14px; }\nbutton { padding: 10px; background: #0f172a; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }\n#status { margin: 4px 0 0; font-size: 13px; color: #059669; min-height: 18px; }`,
          js: `document.getElementById('signup').addEventListener('submit', (e) => {\n  e.preventDefault();\n  const email = document.getElementById('email').value;\n  document.getElementById('status').textContent = 'Ready for ' + email;\n  console.log('Form submitted for:', email);\n});`,
        },
      },
    ],
  },
  {
    id: 'css',
    name: 'CSS3',
    shortLabel: 'CSS',
    category: 'Web',
    difficulty: 'Beginner',
    year: 1996,
    extension: '.css',
    paradigm: 'Style Sheet Language',
    tagline: 'Visual layout, spacing, typography, and motion.',
    description:
      'CSS controls how HTML looks across phones, tablets, and desktops using Flexbox, Grid, responsive media queries, and clean color systems.',
    usedFor: ['Responsive layouts', 'Design systems', 'Animations', 'Dark mode themes'],
    howToView: 'Open DevTools (F12) and check the Styles and Computed Box Model panels to inspect every rule.',
    runCommand: 'Linked via <link rel="stylesheet" href="style.css">',
    sampleCode: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.card {
  padding: 20px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #ffffff;
}`,
    steps: [
      {
        id: 'css-1',
        title: 'Responsive CSS Grid Layout',
        summary: 'CSS Grid lets columns automatically wrap and resize cleanly across screens without manual breakpoint hacks.',
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}`,
        lineNotes: [
          { line: 2, note: 'display: grid activates two-dimensional row and column placement.' },
          { line: 3, note: 'auto-fit + minmax() packs as many 150px+ columns as fit comfortably.' },
          { line: 4, note: 'gap sets consistent breathing room between cards without outer margins.' },
        ],
        tip: 'Adjust container padding and gap together so nested spacing feels deliberate.',
        quiz: {
          question: 'Which CSS Grid function guarantees a column stays between a minimum and maximum size?',
          options: ['calc()', 'minmax()', 'clamp-grid()', 'stretch()'],
          correctIndex: 1,
          explanation: 'minmax(150px, 1fr) keeps each track at least 150px wide while sharing extra space evenly.',
        },
        webPreset: {
          html: `<section class="grid">\n  <article class="card"><h3>HTML</h3><p>Structure</p></article>\n  <article class="card"><h3>CSS</h3><p>Layout</p></article>\n  <article class="card"><h3>JS</h3><p>Logic</p></article>\n</section>`,
          css: `body { font-family: system-ui, sans-serif; margin: 0; padding: 28px; background: #f8fafc; }\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\n  gap: 16px;\n}\n.card {\n  padding: 20px;\n  background: white;\n  border: 1px solid #cbd5e1;\n  border-radius: 12px;\n  transition: transform 180ms ease, border-color 180ms ease;\n}\n.card:hover { transform: translateY(-2px); border-color: #1d4ed8; }\nh3 { margin: 0 0 4px; color: #0f172a; }\np { margin: 0; color: #64748b; font-size: 14px; }`,
          js: `console.log("Resize the preview width to watch CSS Grid reflow.");`,
        },
      },
      {
        id: 'css-2',
        title: 'Flexbox Alignment & Spacing',
        summary: 'Use Flexbox when arranging items along a single horizontal or vertical row, such as navigation bars or button groups.',
        code: `.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}`,
        lineNotes: [
          { line: 2, note: 'Turns direct children into flexible row items.' },
          { line: 3, note: 'Vertically centers items on the cross axis.' },
          { line: 4, note: 'Pushes the first and last items to opposite ends cleanly.' },
        ],
        tip: 'Prefer gap over margin-right on flex items so wrapping stays symmetrical.',
        quiz: {
          question: 'Which Flexbox property centers items vertically in a standard horizontal row?',
          options: ['justify-content', 'align-items', 'flex-wrap', 'place-text'],
          correctIndex: 1,
          explanation: 'align-items controls the cross axis, which is vertical when flex-direction is row.',
        },
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortLabel: 'JS',
    category: 'Web',
    difficulty: 'Beginner',
    year: 1995,
    extension: '.js',
    paradigm: 'Multi-paradigm, Event-driven',
    tagline: 'Interactivity and logic right inside every browser.',
    description:
      'JavaScript reacts to clicks, validates forms, fetches live API data, powers web apps, and runs servers with Node.js.',
    usedFor: ['Frontend interactivity', 'Single-page apps', 'Node.js APIs', 'Browser extensions'],
    howToView: 'Inspect network calls and console logs inside DevTools → Console tab (Ctrl+Shift+J).',
    runCommand: 'node app.js (or inside <script> tags)',
    sampleCode: `const languages = ["HTML", "CSS", "JavaScript", "Python"];

for (const lang of languages) {
  console.log(\`Learning: \${lang}\`);
}`,
    steps: [
      {
        id: 'js-1',
        title: 'Variables, Functions & DOM Clicks',
        summary: 'Store changing state in let variables and wire event listeners so clicking a button updates what appears on screen.',
        code: `let count = 0;
const label = document.getElementById("count");

function increment() {
  count += 1;
  label.textContent = count;
  console.log("Updated count:", count);
}`,
        lineNotes: [
          { line: 1, note: 'let creates a variable whose value can change over time.' },
          { line: 2, note: 'const grabs the HTML element reference once so it can be reused.' },
          { line: 4, note: 'A function bundles repeatable steps under a clear name.' },
          { line: 6, note: 'Updating textContent safely changes visible text without HTML injection.' },
        ],
        tip: 'Always prefer const by default and switch to let only when you reassign the variable.',
        quiz: {
          question: 'Which DOM property safely sets plain text inside an element?',
          options: ['innerHTML', 'textContent', 'evalText', 'document.write'],
          correctIndex: 1,
          explanation: 'textContent updates visible text directly without parsing untrusted HTML markup.',
        },
        webPreset: {
          html: `<div class="counter-box">\n  <p class="label">Practice Sessions</p>\n  <div id="count" class="number">0</div>\n  <div class="actions">\n    <button id="dec">-1</button>\n    <button id="reset">Reset</button>\n    <button id="inc" class="primary">+1</button>\n  </div>\n</div>`,
          css: `body { font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; background: #f1f5f9; }\n.counter-box { text-align: center; padding: 32px; background: white; border: 1px solid #cbd5e1; border-radius: 16px; width: 280px; }\n.label { margin: 0; font-size: 13px; color: #64748b; }\n.number { font-size: 56px; font-weight: 700; margin: 8px 0 20px; font-variant-numeric: tabular-nums; color: #0f172a; }\n.actions { display: flex; gap: 8px; justify-content: center; }\nbutton { padding: 10px 16px; border: 1px solid #cbd5e1; background: white; border-radius: 8px; font-weight: 600; cursor: pointer; }\n.primary { background: #1d4ed8; color: white; border-color: #1d4ed8; }`,
          js: `let count = 0;\nconst out = document.getElementById('count');\nconst render = () => {\n  out.textContent = count;\n  console.log('Count is now:', count);\n};\ndocument.getElementById('inc').addEventListener('click', () => { count++; render(); });\ndocument.getElementById('dec').addEventListener('click', () => { count--; render(); });\ndocument.getElementById('reset').addEventListener('click', () => { count = 0; render(); });`,
        },
      },
      {
        id: 'js-2',
        title: 'Transforming Arrays with .map() & .filter()',
        summary: 'Modern JavaScript avoids mutating original lists by returning clean new arrays using expressive helper methods.',
        code: `const scores = [45, 82, 91, 67, 74];
const passed = scores.filter((s) => s >= 70);
console.log("Passed:", passed);`,
        lineNotes: [
          { line: 1, note: 'Declares an ordered list (array) of numeric test scores.' },
          { line: 2, note: '.filter() keeps only the items where the condition returns true.' },
          { line: 3, note: 'Logs the resulting array [82, 91, 74] without altering scores.' },
        ],
        tip: 'Chain .filter() before .map() when narrowing down data and formatting the winners.',
        quiz: {
          question: 'What does [10, 25, 40].filter(n => n > 20) return?',
          options: ['[10]', '[25, 40]', 'true', '65'],
          correctIndex: 1,
          explanation: '.filter() returns a new array containing only items matching the predicate n > 20.',
        },
      },
    ],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    shortLabel: 'TS',
    category: 'Web',
    difficulty: 'Intermediate',
    year: 2012,
    extension: '.ts',
    paradigm: 'Statically Typed JS',
    tagline: 'JavaScript scaled safely with explicit types.',
    description:
      'TypeScript catches typos, missing properties, and mismatched arguments before your code ever runs in production.',
    usedFor: ['Large web apps', 'React & Next.js', 'Full-stack APIs', 'Developer tooling'],
    howToView: 'Hover any variable in VS Code to inspect its inferred or declared TypeScript type.',
    runCommand: 'npx tsc --noEmit && npx tsx app.ts',
    sampleCode: `interface Learner {
  name: string;
  lessonsDone: number;
}

const student: Learner = {
  name: "Amina",
  lessonsDone: 7
};

console.log(student.name + " completed " + student.lessonsDone + " lessons.");`,
    steps: [
      {
        id: 'ts-1',
        title: 'Defining Interfaces & Contracts',
        summary: 'Interfaces describe the exact shape an object must satisfy so teammates and editors catch errors instantly.',
        code: `interface Course {
  title: string;
  hours: number;
}

const webCourse: Course = { title: "Web Basics", hours: 6 };
console.log(webCourse.title, "-", webCourse.hours, "hrs");`,
        lineNotes: [
          { line: 1, note: 'Declares a reusable shape contract named Course.' },
          { line: 2, note: 'Requires title to be a string.' },
          { line: 3, note: 'Requires hours to be a number.' },
          { line: 6, note: 'TypeScript verifies webCourse includes both required fields with matching types.' },
        ],
        tip: 'Avoid using "any" whenever possible — explicit types make refactoring fearless.',
        quiz: {
          question: 'When does TypeScript check your type annotations?',
          options: ['While compiling / editing before runtime', 'Only after deployment', 'Inside CSS files', 'Only in Safari'],
          correctIndex: 0,
          explanation: 'TypeScript performs static checks during development and compilation, stripping types at runtime.',
        },
      },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    shortLabel: 'PY',
    category: 'Data & Backend',
    difficulty: 'Beginner',
    year: 1991,
    extension: '.py',
    paradigm: 'Multi-paradigm, Readable',
    tagline: 'Clean English-like syntax for scripting, data, and AI.',
    description:
      'Python is widely praised as the friendliest general-purpose language. It powers automation scripts, web servers, data science, and machine learning.',
    usedFor: ['Data analysis', 'Automation scripts', 'Django & FastAPI', 'Machine learning'],
    howToView: 'Read Python from top to bottom following indentation levels—four spaces define every block.',
    runCommand: 'python3 main.py',
    sampleCode: `name = "Mbuusi"
languages = ["Python", "SQL", "JavaScript"]

print(f"Welcome {name}!")
print(f"Ready to learn {len(languages)} languages.")`,
    steps: [
      {
        id: 'py-1',
        title: 'Readable Variables & f-Strings',
        summary: 'Python replaces curly braces with clean indentation and lets you embed variables directly inside strings using f"...".',
        code: `topic = "Python"
minutes = 20
print(f"Today we study {topic} for {minutes} minutes.")
print("Double time:", minutes * 2)`,
        lineNotes: [
          { line: 1, note: 'Assigns a string without needing let, const, or a type keyword.' },
          { line: 2, note: 'Stores an integer number.' },
          { line: 3, note: 'An f-string evaluates expressions inside { } directly into the sentence.' },
          { line: 4, note: 'print() accepts multiple comma-separated arguments and spaces them automatically.' },
        ],
        tip: 'Consistent 4-space indentation is mandatory in Python; never mix tabs and spaces.',
        quiz: {
          question: 'What marks a code block inside a function or loop in Python?',
          options: ['Curly braces { }', 'Consistent indentation', 'Semicolons ;', 'BEGIN / END keywords'],
          correctIndex: 1,
          explanation: 'Python relies on indentation (typically 4 spaces) to delimit nested blocks.',
        },
      },
      {
        id: 'py-2',
        title: 'Loops & Functions',
        summary: 'Group reusable logic with def and repeat actions effortlessly across lists using for loops.',
        code: `def greet(person):
    return f"Hello, {person}!"

names = ["Grace", "David", "Sam"]
for name in names:
    print(greet(name))`,
        lineNotes: [
          { line: 1, note: 'def declares a function named greet accepting one parameter.' },
          { line: 2, note: 'return sends the formatted greeting back to the caller.' },
          { line: 5, note: 'Loops over each element in names one at a time.' },
        ],
        tip: 'Use small functions that do one task well so your code reads like a clear outline.',
        quiz: {
          question: 'Which keyword defines a new function in Python?',
          options: ['function', 'func', 'def', 'fn'],
          correctIndex: 2,
          explanation: 'Python uses the short keyword "def" followed by the function name and colon.',
        },
      },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    shortLabel: 'SQL',
    category: 'Data & Backend',
    difficulty: 'Beginner',
    year: 1974,
    extension: '.sql',
    paradigm: 'Declarative Query Language',
    tagline: 'Ask precise questions of structured relational data.',
    description:
      'SQL (Structured Query Language) retrieves, filters, sorts, and aggregates rows inside PostgreSQL, MySQL, SQLite, and enterprise databases.',
    usedFor: ['Analytics reports', 'Backend storage', 'User records', 'Inventory systems'],
    howToView: 'Inspect query results as clean tabular rows and use EXPLAIN to see how the database searches them.',
    runCommand: 'sqlite3 app.db < query.sql',
    sampleCode: `SELECT name, track, progress
FROM students
WHERE progress >= 75
ORDER BY progress DESC;`,
    steps: [
      {
        id: 'sql-1',
        title: 'Selecting, Filtering & Sorting Rows',
        summary: 'You tell SQL what result you want—not how to loop—by combining SELECT, FROM, WHERE, and ORDER BY.',
        code: `SELECT name, track, progress
FROM students
WHERE progress >= 60
ORDER BY progress DESC;`,
        lineNotes: [
          { line: 1, note: 'Choose which columns to display (use * for all columns).' },
          { line: 2, note: 'Specify the table containing the records (students or courses).' },
          { line: 3, note: 'Filter rows to only those matching the condition.' },
          { line: 4, note: 'Sort highest progress first using DESC (or ASC for lowest first).' },
        ],
        tip: 'Try editing this query inside the Live Editor Sandbox—it runs live against our sample tables!',
        quiz: {
          question: 'Which SQL clause filters rows based on a condition?',
          options: ['SELECT', 'WHERE', 'ORDER BY', 'LIMIT'],
          correctIndex: 1,
          explanation: 'WHERE evaluates a boolean condition on each row before returning results.',
        },
      },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    shortLabel: 'JAVA',
    category: 'Data & Backend',
    difficulty: 'Intermediate',
    year: 1995,
    extension: '.java',
    paradigm: 'Object-Oriented, Compiled',
    tagline: 'Portable enterprise software and Android apps.',
    description:
      'Java runs on the JVM (Java Virtual Machine), giving teams strong typing, massive libraries, and rock-solid performance for large backends.',
    usedFor: ['Banking systems', 'Enterprise APIs', 'Android development', 'Cloud microservices'],
    howToView: 'Match every public class name to its exact filename (e.g., Main.java) and read from main().',
    runCommand: 'javac Main.java && java Main',
    sampleCode: `public class Main {
  public static void main(String[] args) {
    String brand = "DEMOX TURBAN";
    System.out.println("Hello from Java at " + brand);
  }
}`,
    steps: [
      {
        id: 'java-1',
        title: 'Classes & the main Entry Point',
        summary: 'Every standalone Java program starts inside a class method with the signature public static void main(String[] args).',
        code: `public class Main {
  public static void main(String[] args) {
    int lessons = 12;
    System.out.println("Total languages: " + lessons);
  }
}`,
        lineNotes: [
          { line: 1, note: 'Every piece of Java code lives inside a class definition.' },
          { line: 2, note: 'The JVM looks for main() as the exact starting line.' },
          { line: 3, note: 'Strongly typed integer declaration.' },
          { line: 4, note: 'Prints a line of output to the standard console.' },
        ],
        tip: 'Java requires semicolons (;) at the end of every statement.',
        quiz: {
          question: 'Where does execution begin in a standard Java program?',
          options: ['The first import line', 'public static void main(String[] args)', 'The last class', 'start()'],
          correctIndex: 1,
          explanation: 'The JVM invokes the static main method as the program entry point.',
        },
      },
    ],
  },
  {
    id: 'c',
    name: 'C',
    shortLabel: 'C',
    category: 'Systems',
    difficulty: 'Intermediate',
    year: 1972,
    extension: '.c',
    paradigm: 'Procedural, Low-Level',
    tagline: 'Close-to-the-metal speed powering operating systems.',
    description:
      'C gives you direct control over memory and hardware. Learning C reveals how computers actually store variables, arrays, and function calls.',
    usedFor: ['Operating systems', 'Embedded microcontrollers', 'Database engines', 'Compilers'],
    howToView: 'Trace C code carefully through header includes (#include), pointers, and return codes from main().',
    runCommand: 'gcc main.c -o app && ./app',
    sampleCode: `#include <stdio.h>

int main(void) {
  int year = 2026;
  printf("Systems programming in C (%d)\\n", year);
  return 0;
}`,
    steps: [
      {
        id: 'c-1',
        title: 'Headers, printf & Return Codes',
        summary: 'Import standard input/output tools with #include <stdio.h> and return 0 from main() to signal successful execution.',
        code: `#include <stdio.h>

int main(void) {
  int score = 95;
  printf("Score: %d\\n", score);
  return 0;
}`,
        lineNotes: [
          { line: 1, note: 'Imports the declaration for printf so C can print to the terminal.' },
          { line: 3, note: 'Entry point returning an integer exit code to the operating system.' },
          { line: 5, note: '%d formats an integer placeholder and \\n starts a new line.' },
          { line: 6, note: 'Returning 0 tells the terminal the program succeeded without errors.' },
        ],
        tip: 'Always compile with warnings enabled (gcc -Wall -Wextra) to catch subtle bugs early.',
        quiz: {
          question: 'What does return 0 typically mean at the end of main() in C?',
          options: ['The program failed', 'The program finished successfully', 'Memory ran out', 'Zero lines ran'],
          correctIndex: 1,
          explanation: 'By Unix and C convention, exit code 0 signals clean success.',
        },
      },
    ],
  },
  {
    id: 'cpp',
    name: 'C++',
    shortLabel: 'C++',
    category: 'Systems',
    difficulty: 'Advanced',
    year: 1985,
    extension: '.cpp',
    paradigm: 'Multi-paradigm, Systems',
    tagline: 'Game engines, robotics, and ultra-fast software.',
    description:
      'C++ builds on C with object-oriented classes, templates, and zero-overhead abstractions trusted for real-time 3D graphics and high-frequency computing.',
    usedFor: ['Game engines', 'Web browsers', 'Robotics', 'Audio/video codecs'],
    howToView: 'Inspect namespaces like std:: and header/implementation pairs (.hpp and .cpp).',
    runCommand: 'g++ -std=c++20 main.cpp -o app && ./app',
    sampleCode: `#include <iostream>

int main() {
  std::cout << "Hello from modern C++!" << std::endl;
  return 0;
}`,
    steps: [
      {
        id: 'cpp-1',
        title: 'Streams & the Standard Namespace',
        summary: 'Modern C++ uses type-safe output streams (std::cout) instead of format placeholders like %d.',
        code: `#include <iostream>

int main() {
  int fps = 60;
  std::cout << "Target frame rate: " << fps << std::endl;
  return 0;
}`,
        lineNotes: [
          { line: 1, note: 'Includes C++ input/output stream definitions.' },
          { line: 5, note: 'The << operator sends values sequentially into std::cout.' },
        ],
        tip: 'Prefer std::vector and std::string over raw manual arrays for safer memory handling.',
        quiz: {
          question: 'Which standard object outputs text to the console in C++?',
          options: ['System.print', 'std::cout', 'console.out', 'io.write'],
          correctIndex: 1,
          explanation: 'std::cout represents the standard character output stream in <iostream>.',
        },
      },
    ],
  },
  {
    id: 'rust',
    name: 'Rust',
    shortLabel: 'RS',
    category: 'Systems',
    difficulty: 'Advanced',
    year: 2015,
    extension: '.rs',
    paradigm: 'Memory-Safe Systems',
    tagline: 'C-level speed with compile-time memory safety.',
    description:
      'Rust prevents null pointer bugs and data races at compile time using its ownership and borrow checker, with famously clear compiler messages.',
    usedFor: ['CLI tools', 'WebAssembly', 'High-reliability backends', 'Blockchain & systems'],
    howToView: 'Read Rust compiler messages like a friendly tutor—they highlight exact lines and suggest fixes.',
    runCommand: 'cargo run',
    sampleCode: `fn main() {
    let creator = "Mbuusi Peter";
    println!("Built safely in Rust — {}", creator);
}`,
    steps: [
      {
        id: 'rust-1',
        title: 'Immutability by Default & println!',
        summary: 'Variables in Rust cannot change unless explicitly marked mut, making state changes easier to spot and review.',
        code: `fn main() {
    let language = "Rust";
    println!("Studying {} with memory safety.", language);
}`,
        lineNotes: [
          { line: 1, note: 'fn declares the entry point function main.' },
          { line: 2, note: 'Variables are immutable by default; add "mut" to make one editable.' },
          { line: 3, note: 'The ! indicates println! is a Rust macro that checks formatting at compile time.' },
        ],
        tip: 'Trust the compiler errors—they teach ownership step by step.',
        quiz: {
          question: 'What keyword makes a variable mutable (editable) in Rust?',
          options: ['var', 'edit', 'mut', 'open'],
          correctIndex: 2,
          explanation: 'Use "let mut name = ..." when a binding needs to change later.',
        },
      },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    shortLabel: 'GO',
    category: 'Data & Backend',
    difficulty: 'Intermediate',
    year: 2009,
    extension: '.go',
    paradigm: 'Concurrent, Compiled',
    tagline: 'Simple, fast cloud services and scalable APIs.',
    description:
      'Go (Golang) emphasizes crystal-clear readability, lightning-fast builds, and built-in concurrency using lightweight goroutines.',
    usedFor: ['Cloud APIs', 'DevOps tools', 'Distributed servers', 'CLI utilities'],
    howToView: 'Go enforces one official formatting style via gofmt, so every Go repository looks immediately familiar.',
    runCommand: 'go run main.go',
    sampleCode: `package main

import "fmt"

func main() {
    fmt.Println("Fast, readable Go services.")
}`,
    steps: [
      {
        id: 'go-1',
        title: 'Packages, Imports & Formatting',
        summary: 'Every runnable Go file starts with package main and imports only the packages it actually uses.',
        code: `package main

import "fmt"

func main() {
    topic := "Concurrency"
    fmt.Println("Learning Go:", topic)
}`,
        lineNotes: [
          { line: 1, note: 'Marks this file as an executable program rather than a library.' },
          { line: 3, note: 'Imports the fmt package for formatted text output.' },
          { line: 6, note: ':= declares and infers the variable type in one concise step.' },
        ],
        tip: 'Go treats unused imports as compile errors to keep codebases clean.',
        quiz: {
          question: 'What shorthand operator declares and infers a variable inside a Go function?',
          options: ['=>', ':=', '::', 'let='],
          correctIndex: 1,
          explanation: 'The short variable declaration operator := infers the type automatically.',
        },
      },
    ],
  },
  {
    id: 'php',
    name: 'PHP',
    shortLabel: 'PHP',
    category: 'Mobile & Scripting',
    difficulty: 'Beginner',
    year: 1995,
    extension: '.php',
    paradigm: 'Server-Side Scripting',
    tagline: 'Dynamic server-rendered websites and CMS platforms.',
    description:
      'PHP powers a huge portion of the web, including Laravel applications, WordPress sites, and quick server-rendered form handlers.',
    usedFor: ['Dynamic websites', 'WordPress themes', 'Laravel APIs', 'Form processing'],
    howToView: 'PHP executes on the server and sends plain HTML to the browser, so View Source shows the final HTML output.',
    runCommand: 'php -S localhost:8000',
    sampleCode: `<?php
$site = "DEMOX TURBAN";
echo "Welcome to " . $site . "!";
?>`,
    steps: [
      {
        id: 'php-1',
        title: 'Server Tags, Variables & echo',
        summary: 'PHP scripts start with <?php, prefix every variable with $, and join strings using the dot (.) operator.',
        code: `<?php
$language = "PHP";
echo "Server rendered with " . $language;
?>`,
        lineNotes: [
          { line: 1, note: 'Opens the PHP code section so the server executes what follows.' },
          { line: 2, note: 'Every PHP variable begins with a dollar sign ($).' },
          { line: 3, note: 'echo sends text output into the HTTP response sent to the browser.' },
        ],
        tip: 'Modern PHP 8 supports typed parameters and match expressions just like newer languages.',
        quiz: {
          question: 'Which operator concatenates (joins) two strings in PHP?',
          options: ['+ (plus)', '. (dot)', '& (ampersand)', ', (comma)'],
          correctIndex: 1,
          explanation: 'PHP uses the period (.) operator specifically for joining strings.',
        },
      },
    ],
  },
];

export const WEB_TEMPLATES: WebTemplate[] = [
  {
    id: 'profile-card',
    name: 'Learner Profile Card',
    description: 'Clean responsive card with hover transition and button counter.',
    html: `<article class="profile">
  <div class="monogram">DT</div>
  <h1>DEMOX TURBAN Student</h1>
  <p>Building skills across HTML, CSS, JavaScript, Python, and SQL one live experiment at a time.</p>
  <button id="boostBtn">Log Practice Session</button>
  <p id="summary" class="summary">Sessions logged: 0</p>
</article>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, -apple-system, sans-serif;
  background: #f1f5f9;
  color: #0f172a;
}
.profile {
  max-width: 380px;
  margin: 16px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  text-align: center;
}
.monogram {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  background: #0f172a;
  color: #60a5fa;
  font-weight: 700;
  letter-spacing: 0.04em;
}
h1 { margin: 0 0 8px; font-size: 22px; }
p { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #475569; }
button {
  padding: 10px 18px;
  background: #1d4ed8;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 150ms ease, background 150ms ease;
}
button:hover { background: #1e40af; transform: translateY(-1px); }
.summary { margin: 14px 0 0; font-size: 13px; color: #059669; font-weight: 600; }`,
    js: `let sessions = 0;
const btn = document.getElementById('boostBtn');
const summary = document.getElementById('summary');

btn.addEventListener('click', () => {
  sessions += 1;
  summary.textContent = 'Sessions logged: ' + sessions;
  console.log('Practice session #' + sessions + ' recorded.');
});`,
  },
  {
    id: 'interactive-todo',
    name: 'Study Checklist',
    description: 'Working task list where learners add and toggle completed lessons.',
    html: `<main class="board">
  <h1>Today's Study Plan</h1>
  <form id="taskForm" class="row">
    <input id="taskInput" placeholder="Add a topic (e.g. SQL Joins)" />
    <button type="submit">Add</button>
  </form>
  <ul id="taskList"></ul>
</main>`,
    css: `body { margin: 0; padding: 28px; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
.board { max-width: 440px; margin: 0 auto; background: white; padding: 24px; border: 1px solid #cbd5e1; border-radius: 14px; }
h1 { margin: 0 0 16px; font-size: 20px; }
.row { display: flex; gap: 8px; margin-bottom: 16px; }
input { flex: 1; padding: 9px 12px; border: 1px solid #94a3b8; border-radius: 8px; font-size: 14px; }
button { padding: 9px 16px; background: #0f172a; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
li { display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: #f1f5f9; border-radius: 8px; font-size: 14px; cursor: pointer; }
li.done { text-decoration: line-through; color: #64748b; }`,
    js: `const tasks = [
  { text: 'Read HTML5 semantic tags', done: true },
  { text: 'Test CSS Grid layout', done: false },
];
const list = document.getElementById('taskList');

function render() {
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = (t.done ? '✓ ' : '○ ') + t.text;
    if (t.done) li.className = 'done';
    li.onclick = () => { tasks[i].done = !tasks[i].done; render(); };
    list.appendChild(li);
  });
}

document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = document.getElementById('taskInput');
  if (!input.value.trim()) return;
  tasks.push({ text: input.value.trim(), done: false });
  console.log('Added topic:', input.value.trim());
  input.value = '';
  render();
});

render();`,
  },
  {
    id: 'color-mixer',
    name: 'Live RGB Color Lab',
    description: 'Sliders update CSS colors and display the exact hex code.',
    html: `<div class="lab">
  <div id="swatch" class="swatch"></div>
  <code id="hex">#1D4ED8</code>
  <label>Red <input id="r" type="range" min="0" max="255" value="29" /></label>
  <label>Green <input id="g" type="range" min="0" max="255" value="78" /></label>
  <label>Blue <input id="b" type="range" min="0" max="255" value="216" /></label>
</div>`,
    css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: #f8fafc; }
.lab { width: 320px; padding: 24px; background: white; border: 1px solid #cbd5e1; border-radius: 14px; display: grid; gap: 12px; }
.swatch { height: 110px; border-radius: 10px; border: 1px solid rgba(15,23,42,0.1); }
code { font-size: 16px; font-weight: 700; text-align: center; color: #0f172a; }
label { display: grid; gap: 4px; font-size: 13px; color: #475569; font-weight: 600; }`,
    js: `const r = document.getElementById('r');
const g = document.getElementById('g');
const b = document.getElementById('b');
const swatch = document.getElementById('swatch');
const hexOut = document.getElementById('hex');

const toHex = (n) => Number(n).toString(16).padStart(2, '0').toUpperCase();

function update() {
  const hex = '#' + toHex(r.value) + toHex(g.value) + toHex(b.value);
  swatch.style.background = hex;
  hexOut.textContent = hex;
}

[r, g, b].forEach(el => el.addEventListener('input', update));
update();
console.log('RGB Color Lab ready.');`,
  },
];

export const SQL_DATABASE = {
  students: [
    { id: 1, name: 'Amina K.', track: 'Web', progress: 92, city: 'Kampala' },
    { id: 2, name: 'David O.', track: 'Python', progress: 78, city: 'Nairobi' },
    { id: 3, name: 'Grace M.', track: 'Systems', progress: 64, city: 'Entebbe' },
    { id: 4, name: 'Samuel T.', track: 'SQL', progress: 88, city: 'Kigali' },
    { id: 5, name: 'Lydia N.', track: 'Web', progress: 55, city: 'Jinja' },
    { id: 6, name: 'Brian S.', track: 'Go', progress: 81, city: 'Kampala' },
  ],
  courses: [
    { id: 1, title: 'HTML5 Foundations', category: 'Web', lessons: 8, level: 'Beginner' },
    { id: 2, title: 'Modern JavaScript', category: 'Web', lessons: 12, level: 'Beginner' },
    { id: 3, title: 'Python Automation', category: 'Data & Backend', lessons: 10, level: 'Beginner' },
    { id: 4, title: 'SQL Data Queries', category: 'Data & Backend', lessons: 7, level: 'Beginner' },
    { id: 5, title: 'Systems with C & Rust', category: 'Systems', lessons: 14, level: 'Advanced' },
  ],
};
