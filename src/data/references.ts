export interface ReferenceEntry {
  syntax: string;
  summary: string;
  example: string;
}

export const LANGUAGE_REFERENCES: Record<string, ReferenceEntry[]> = {
  html: [
    { syntax: '<main>', summary: 'Marks the primary unique content area of the page.', example: '<main>\n  <h1>Hello World</h1>\n  <p>Main content starts here.</p>\n</main>' },
    { syntax: '<section>', summary: 'Groups related content under a single thematic heading.', example: '<section>\n  <h2>About Us</h2>\n  <p>Clean semantic grouping.</p>\n</section>' },
    { syntax: '<a href="">', summary: 'Creates a clickable hyperlink to another page or section.', example: '<a href="#tutorials">Open tutorials</a>' },
    { syntax: '<img alt="">', summary: 'Embeds an image with required alternative description text.', example: '<img src="logo.png" alt="Site logo" />' },
    { syntax: '<form> & <input>', summary: 'Collects learner input with accessible labels.', example: '<form>\n  <label for="name">Name</label>\n  <input id="name" type="text" placeholder="Your name" />\n  <button type="submit">Save</button>\n</form>' },
  ],
  css: [
    { syntax: 'display: flex', summary: 'Aligns children neatly along a row or column axis.', example: '.row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}' },
    { syntax: 'display: grid', summary: 'Builds balanced two-dimensional rows and columns.', example: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}' },
    { syntax: 'backdrop-filter: blur()', summary: 'Applies frosted glass translucency behind an element.', example: '.glass {\n  background: rgba(255,255,255,0.7);\n  backdrop-filter: blur(20px);\n}' },
    { syntax: 'border-radius', summary: 'Softens corners consistently across cards and buttons.', example: '.card {\n  border-radius: 16px;\n}' },
    { syntax: '@media (max-width)', summary: 'Adapts layouts cleanly across tablet and phone widths.', example: '@media (max-width: 768px) {\n  .grid { grid-template-columns: 1fr; }\n}' },
  ],
  javascript: [
    { syntax: 'const / let', summary: 'Declares block-scoped immutable or reassignable values.', example: 'const site = "DEMOX TURBAN";\nlet score = 0;\nscore += 10;\nconsole.log(site, score);' },
    { syntax: 'addEventListener()', summary: 'Responds to user clicks, typing, or form submits.', example: 'document.body.addEventListener("click", () => {\n  console.log("Page clicked!");\n});' },
    { syntax: 'Array.map()', summary: 'Transforms every item into a brand-new array.', example: 'const nums = [1, 2, 3];\nconst doubled = nums.map(n => n * 2);\nconsole.log(doubled);' },
    { syntax: 'async / await', summary: 'Writes asynchronous promises in readable top-to-bottom order.', example: 'async function greet() {\n  return "Ready to code!";\n}\ngreet().then(msg => console.log(msg));' },
  ],
  python: [
    { syntax: 'def name(arg):', summary: 'Defines a reusable function block using indentation.', example: 'def welcome(name):\n    print(f"Hello, {name}!")\n\nwelcome("Peter")' },
    { syntax: 'for item in list:', summary: 'Loops cleanly through every value in a sequence.', example: 'langs = ["HTML", "CSS", "Python"]\nprint(langs)' },
    { syntax: 'f"{variable}"', summary: 'Interpolates live variables neatly inside strings.', example: 'name = "DEMOX"\nminutes = 15\nprint(f"{name} study time: {minutes} min")' },
    { syntax: 'len(items)', summary: 'Returns the count of items inside a list or string.', example: 'items = ["a", "b", "c"]\nprint(len(items))' },
  ],
  sql: [
    { syntax: 'SELECT * FROM table', summary: 'Reads every column and row from a sample table.', example: 'SELECT * FROM students;' },
    { syntax: 'WHERE condition', summary: 'Filters rows matching a numeric or text rule.', example: 'SELECT name, progress FROM students WHERE progress >= 80;' },
    { syntax: 'ORDER BY col DESC', summary: 'Sorts rows from highest to lowest value.', example: 'SELECT name, progress FROM students ORDER BY progress DESC;' },
    { syntax: 'COUNT(*)', summary: 'Counts total matching rows as a single summary value.', example: 'SELECT COUNT(*) FROM courses;' },
    { syntax: 'LIMIT n', summary: 'Returns only the first n rows for fast inspection.', example: 'SELECT title, lessons FROM courses LIMIT 3;' },
  ],
  java: [
    { syntax: 'System.out.println()', summary: 'Prints a message followed by a newline.', example: 'System.out.println("Hello from Java!");' },
    { syntax: 'String / int', summary: 'Explicitly typed text and whole number variables.', example: 'String course = "Java";\nint lessons = 6;\nSystem.out.println(course + " - " + lessons);' },
  ],
  c: [
    { syntax: 'printf("%s", val)', summary: 'Formats text, integers (%d), or floats (%f) to stdout.', example: 'int score = 95;\nprintf("Score: %d\\n", score);' },
    { syntax: 'int main(void)', summary: 'Standard entry point where every C program starts.', example: 'int main(void) {\n  printf("Hello C!\\n");\n  return 0;\n}' },
  ],
  cpp: [
    { syntax: 'std::cout <<', summary: 'Streams values directly into terminal output.', example: 'std::string name = "Learner";\nstd::cout << "Welcome, " << name << std::endl;' },
    { syntax: 'std::vector<T>', summary: 'Dynamic resizable array managed safely in memory.', example: 'std::cout << "Vectors grow automatically!" << std::endl;' },
  ],
  rust: [
    { syntax: 'let mut', summary: 'Marks a variable explicitly mutable (immutable by default).', example: 'let mut count = 1;\nprintln!("Step {}", count);' },
    { syntax: 'println!("{}", val)', summary: 'Safely prints formatted values using compile-time checks.', example: 'let lang = "Rust";\nprintln!("Learning {} safely", lang);' },
  ],
  go: [
    { syntax: 'name := value', summary: 'Short declaration that automatically infers the type.', example: 'track := "Backend Go"\nfmt.Println("Track:", track)' },
    { syntax: 'fmt.Println()', summary: 'Standard library output helper with automatic spacing.', example: 'fmt.Println("Fast compiled Go code")' },
  ],
  typescript: [
    { syntax: 'interface User {}', summary: 'Describes exact object shapes verified before runtime.', example: 'const learner: string = "Amina";\nconsole.log("Typed learner:", learner);' },
    { syntax: 'value: number', summary: 'Catches mismatched types right inside your editor.', example: 'const lessons: number = 12;\nconsole.log("Lessons:", lessons);' },
  ],
  php: [
    { syntax: '$variable', summary: 'Every PHP variable starts with a dollar sign.', example: '$name = "DEMOX TURBAN";\necho "Welcome to " . $name;' },
    { syntax: 'echo', summary: 'Outputs strings or dynamic HTML directly to the response.', example: 'echo "Server-rendered PHP works!";' },
  ],
};

export function filterReferenceEntries(
  languageId: string,
  searchQuery: string
): ReferenceEntry[] {
  const entries = LANGUAGE_REFERENCES[languageId] || [];
  const q = searchQuery.trim().toLowerCase();
  if (!q) return entries;
  return entries.filter(
    (entry) =>
      entry.syntax.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q) ||
      entry.example.toLowerCase().includes(q)
  );
}
