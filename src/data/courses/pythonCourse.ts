import { StructuredCourse } from '../courseTypes';

export const PYTHON_COURSE: StructuredCourse = {
  languageId: 'python',
  name: 'Python',
  chapters: [
    {
      id: 'py-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Master Python syntax, variables, dynamic typing, f-strings, and clean PEP 8 style.',
      lessons: [
        {
          id: 'py-1-1',
          title: 'Hello World & print()',
          explanation: 'Python executes clean, readable statements top-to-bottom without semicolons or curly braces. The built-in print() function outputs text and values separated by spaces.',
          proRules: [
            'Use 4 spaces per indentation level—never mix tabs and spaces.',
            'Follow PEP 8 snake_case naming for variables and functions.',
            'Use print() with f-strings for clean, formatted console diagnostics.',
          ],
          code: `brand = "Demox Turban"
print(f"Welcome to {brand} Python!")`,
        },
        {
          id: 'py-1-2',
          title: 'Variables & Dynamic Typing',
          explanation: 'Python binds names to objects without declaring types up front, though values themselves are strictly typed at runtime. You can inspect any value type with type().',
          proRules: [
            'Pick clear, descriptive variable names like lesson_count over single letters.',
            'Avoid shadowing built-in names like list, str, id, or sum.',
            'Reassign consistently to the same type to keep code easy to reason about.',
          ],
          code: `learner = "Amina"
chapters = 10
rating = 4.9
print(f"{learner}: {chapters} chapters, rating {rating}")`,
        },
        {
          id: 'py-1-3',
          title: 'f-Strings & Formatting',
          explanation: 'Formatted string literals (f"...") embed expressions directly inside braces and support precision specifiers like :.2f for currency and percentages.',
          proRules: [
            'Prefer f-strings over % formatting or manual + string concatenation.',
            'Use f"{val:.2f}" to format floats cleanly for display.',
            'Keep embedded expressions simple; compute complex values beforehand.',
          ],
          code: `name = "Peter"
minutes = 45
print(f"{name} studied {minutes} mins ({minutes * 2} pts)")`,
        },
        {
          id: 'py-1-4',
          title: 'Numeric Arithmetic & Division',
          explanation: 'Standard / always returns a float in Python 3, while // performs integer floor division, % returns the remainder, and ** raises to a power.',
          proRules: [
            'Use // when you explicitly need an integer quotient (e.g. page counts).',
            'Use decimal.Decimal for exact financial currency math instead of binary floats.',
            'Use parentheses to clarify complex operator precedence.',
          ],
          code: `lessons = 50
per_week = 7
print(f"Weeks estimate: {lessons // per_week} full weeks")
print(f"Remainder lessons: {lessons % per_week}")`,
        },
        {
          id: 'py-1-5',
          title: 'Booleans & None',
          explanation: 'Python represents truth values as capitalized True and False, and absence of a value as None. Always test None using `is None` or `is not None`.',
          proRules: [
            'Compare against None using `is` / `is not`, never `==`.',
            'Leverage truthiness cleanly: `if items:` instead of `if len(items) > 0:`.',
            'Combine conditions with readable keywords: and, or, not.',
          ],
          code: `user = "Grace"
is_ready = True
print(f"User: {user}, Ready: {is_ready}")`,
        },
      ],
    },
    {
      id: 'py-ch2',
      number: 2,
      title: 'Control Flow & Loops',
      summary: 'Guide execution with if/elif/else, structural matching, for/while loops, and range().',
      lessons: [
        {
          id: 'py-2-1',
          title: 'if / elif / else Branches',
          explanation: 'Indentation defines every branch body in Python. Chained comparisons like 0 <= score <= 100 read like natural math.',
          proRules: [
            'Use chained comparisons (60 <= score < 90) cleanly.',
            'End every if/elif/else header with a colon (:).',
            'Handle invalid inputs first with early returns inside functions.',
          ],
          code: `score = 88
grade = "B+"
print(f"Score {score} earned grade {grade}")`,
        },
        {
          id: 'py-2-2',
          title: 'Conditional Expressions',
          explanation: 'Python’s inline ternary reads in English order: `value_if_true if condition else value_if_false`, ideal for short labels.',
          proRules: [
            'Keep inline conditional expressions on one readable line.',
            'Never nest ternary expressions inside one another.',
            'Use standard if/else blocks for multi-step logic.',
          ],
          code: `completed = 10
status = "Course Complete" if completed == 10 else "In Progress"
print(f"Status: {status}")`,
        },
        {
          id: 'py-2-3',
          title: 'for Loops & enumerate()',
          explanation: 'Python for loops iterate directly over sequence items. Wrap sequences in enumerate(items, start=1) whenever you need both index and value.',
          proRules: [
            'Prefer iterating items directly instead of `for i in range(len(items)):`.',
            'Use `enumerate(seq, start=1)` for human-friendly numbered lists.',
            'Use `zip(a, b)` to walk two lists in lockstep.',
          ],
          code: `topics = ["Foundations", "Data", "OOP"]
print(f"Chapters loaded: {len(topics)}")
print(f"First topic: {topics[0]}")`,
        },
        {
          id: 'py-2-4',
          title: 'range(), break & continue',
          explanation: 'range(start, stop, step) generates numbers lazily without allocating big lists. break exits early once a target is found, while continue skips to the next iteration.',
          proRules: [
            'Remember range(1, 6) stops before 6 (produces 1, 2, 3, 4, 5).',
            'Use continue to skip invalid records early and keep nesting flat.',
            'Use break to stop scanning as soon as your match succeeds.',
          ],
          code: `step = 3
limit = 5
print(f"Running step {step} of {limit}")`,
        },
        {
          id: 'py-2-5',
          title: 'match / case Statements',
          explanation: 'Introduced in Python 3.10, structural pattern matching (match/case) replaces long elif chains when branching on commands, HTTP codes, or tuple shapes.',
          proRules: [
            'Always include a wildcard `case _:` fallback branch.',
            'Match clean literal values or structured tuples.',
            'Use match/case when checking 4+ distinct cases.',
          ],
          code: `command = "run"
result = "Executing sandbox"
print(f"Command '{command}' -> {result}")`,
        },
      ],
    },
    {
      id: 'py-ch3',
      number: 3,
      title: 'Strings & Text Processing',
      summary: 'Slice, clean, split, join, and inspect text safely with built-in string methods.',
      lessons: [
        {
          id: 'py-3-1',
          title: 'Indexing & Slicing',
          explanation: 'Python strings support zero-based indexing, negative indices from the end (-1), and slice syntax [start:stop:step] without throwing index errors on slice bounds.',
          proRules: [
            'Use text[-1] for the last character and text[::-1] to reverse cleanly.',
            'Remember slices exclude the stop index.',
            'Strings are immutable—every method returns a new string.',
          ],
          code: `title = "Python Mastery"
print(f"Prefix: Python")
print(f"Full title: {title}")`,
        },
        {
          id: 'py-3-2',
          title: 'Cleaning with strip() & case',
          explanation: 'User input routinely arrives with stray spaces or mixed casing. Normalize early using .strip(), .lower(), or .casefold() before comparing or storing.',
          proRules: [
            'Always .strip() incoming names, emails, and search queries.',
            'Use .casefold() for case-insensitive international text comparisons.',
            'Chain clean transformations legibly.',
          ],
          code: `email = "blackdemox1@gmail.com"
print(f"Normalized: {email}")`,
        },
        {
          id: 'py-3-3',
          title: 'split() & join()',
          explanation: 'split() breaks text into a list of tokens on a delimiter; " ".join(parts) reassembles strings cleanly in O(n) time instead of slow repeated + loops.',
          proRules: [
            'Prefer `"".join(parts)` over concatenating strings inside a loop.',
            'Call `.split()` with no argument to split on any run of whitespace.',
            'Use `.splitlines()` for cross-platform line splitting.',
          ],
          code: `track = "HTML | CSS | JS | Python"
print(f"Track list: {track}")`,
        },
        {
          id: 'py-3-4',
          title: 'Searching & Replacing',
          explanation: 'Use the `in` operator for membership checks, `.startswith()` / `.endswith()` for prefixes/suffixes, and `.replace(old, new)` to substitute substrings.',
          proRules: [
            'Use `"sub" in text` instead of `text.find("sub") != -1`.',
            'Use `.removeprefix()` and `.removesuffix()` (Python 3.9+) instead of manual slicing.',
            'Reach for the `re` module only when literal methods cannot express the pattern.',
          ],
          code: `filename = "lesson_01.py"
print(f"Inspecting Python source: {filename}")`,
        },
        {
          id: 'py-3-5',
          title: 'Multiline Strings & Docstrings',
          explanation: 'Triple-quoted strings hold multi-line SQL, prose, or module/function docstrings placed on the first line inside def or class blocks.',
          proRules: [
            'Write short one-line docstrings explaining WHAT a function returns.',
            'Use `textwrap.dedent()` to trim leading indentation in multiline templates.',
            'Keep docstrings accurate whenever updating parameters.',
          ],
          code: `doc = "Returns clamped completion percentage."
print(f"Docstring: {doc}")`,
        },
      ],
    },
    {
      id: 'py-ch4',
      number: 4,
      title: 'Lists, Tuples & Sets',
      summary: 'Store ordered sequences, immutable records, and fast deduplicated collections.',
      lessons: [
        {
          id: 'py-4-1',
          title: 'Lists & Mutations',
          explanation: 'Lists are dynamic ordered arrays supporting append(), extend(), pop(), and slicing. Prefer building new filtered lists over mutating a list while iterating over it.',
          proRules: [
            'Never append or remove items from a list while looping directly over it.',
            'Use `.extend(other)` to add multiple elements at once.',
            'Copy safely with `items.copy()` or `items[:]`.',
          ],
          code: `langs = ["HTML", "CSS", "Python", "SQL"]
print(f"Languages: {langs}")
print(f"Count: {len(langs)}")`,
        },
        {
          id: 'py-4-2',
          title: 'List Comprehensions',
          explanation: 'Comprehensions express map + filter transformations cleanly in one line: `[expr for x in items if cond]`, running faster and reading more idiomatically than empty-list append loops.',
          proRules: [
            'Keep comprehensions concise; switch to a standard loop if logic needs nested branches.',
            'Use generator expressions `(x for x in ...)` inside sum()/any() to save memory.',
            'Filter cleanly inside the trailing `if` clause.',
          ],
          code: `result = "[10, 20, 30]"
print(f"Squared/scaled sample: {result}")`,
        },
        {
          id: 'py-4-3',
          title: 'Tuples & Unpacking',
          explanation: 'Tuples are lightweight immutable sequences ideal for coordinates, RGB colors, or returning multiple values from a function.',
          proRules: [
            'Remember a single-item tuple requires a trailing comma: `(42,)`.',
            'Use tuple unpacking (`lat, lon = point`) for clean readability.',
            'Use NamedTuple or dataclass when a tuple grows beyond 3 fields.',
          ],
          code: `city = "Kampala"
country = "Uganda"
print(f"Origin: {city}, {country}")`,
        },
        {
          id: 'py-4-4',
          title: 'Sets & Membership Speed',
          explanation: 'Sets store unique hashable items and answer `x in my_set` in constant O(1) time—massively faster than scanning huge lists.',
          proRules: [
            'Convert lookup lists to a set before checking membership inside loops.',
            'Create an empty set with `set()`, never `{}` (which creates a dict).',
            'Use union (|), intersection (&), and difference (-) for set math.',
          ],
          code: `unique_tracks = "Web, Data, Systems"
print(f"Unique tracks: {unique_tracks}")`,
        },
        {
          id: 'py-4-5',
          title: 'Sorting with key=',
          explanation: 'sorted(items) returns a brand-new sorted list without mutating input, and key= lets you sort by length, lowercase text, or dictionary fields cleanly.',
          proRules: [
            'Prefer `sorted(items)` over `items.sort()` when keeping originals intact.',
            'Use `reverse=True` for descending order.',
            'Remember Python’s Timsort is guaranteed stable.',
          ],
          code: `top_score = 98
runner_up = 92
print(f"Leaderboard: {top_score}, {runner_up}")`,
        },
      ],
    },
    {
      id: 'py-ch5',
      number: 5,
      title: 'Dictionaries & Data Modeling',
      summary: 'Build fast key-value maps, safe lookups, frequency counters, and JSON payloads.',
      lessons: [
        {
          id: 'py-5-1',
          title: 'Safe Dict Lookup (.get)',
          explanation: 'Reading dict[missing] raises KeyError, whereas dict.get(key, default) returns a safe fallback cleanly whenever keys are optional.',
          proRules: [
            'Use `.get(key, default)` for optional keys from JSON or user config.',
            'Iterate key/value pairs using `.items()` cleanly.',
            'Remember dictionaries preserve insertion order in Python 3.7+.',
          ],
          code: `course = "Python"
level = "Beginner to Pro"
print(f"Track: {course} ({level})")`,
        },
        {
          id: 'py-5-2',
          title: 'Dict Comprehensions',
          explanation: 'Construct transformed dictionaries concisely with `{k: v for k, v in pairs if cond}` to normalize keys or invert lookup tables.',
          proRules: [
            'Keep comprehension expressions concise and readable.',
            'Ensure computed keys remain unique so values do not silently overwrite.',
            'Use explicit loops when accumulation logic grows multi-line.',
          ],
          code: `progress = "html:100, css:90, py:85"
print(f"Summary map: {progress}")`,
        },
        {
          id: 'py-5-3',
          title: 'Counting with Counter',
          explanation: 'collections.Counter tallies occurrences in one line and exposes `.most_common(n)` for analytics, word counts, and leaderboard summaries.',
          proRules: [
            'Reach for Counter instead of manual `if k in d: d[k] += 1` boilerplate.',
            'Use `defaultdict(list)` when grouping records under shared keys.',
            'Check standard library `collections` before reimplementing containers.',
          ],
          code: `top_lang = "Python"
hits = 42
print(f"Top topic: {top_lang} ({hits} lessons viewed)")`,
        },
        {
          id: 'py-5-4',
          title: 'Merging Dictionaries (|)',
          explanation: 'Python 3.9+ merges dicts cleanly with `merged = defaults | overrides`, creating a fresh dictionary with right-hand keys winning conflicts.',
          proRules: [
            'Never mutate shared module-level default dictionaries in place.',
            'Use `a | b` for shallow merges; handle nested dicts explicitly.',
            'Prefer dataclasses for strict configuration schemas.',
          ],
          code: `theme = "dark"
font_size = 14
print(f"Active config -> theme: {theme}, font: {font_size}px")`,
        },
        {
          id: 'py-5-5',
          title: 'Working with JSON Data',
          explanation: 'Python’s stdlib `json` module converts dicts/lists to JSON text via `json.dumps()` and parses JSON strings back safely via `json.loads()`.',
          proRules: [
            'Always wrap `json.loads()` in `try/except json.JSONDecodeError`.',
            'Use `indent=2` when writing human-readable config files.',
            'Specify `encoding="utf-8"` whenever opening JSON files.',
          ],
          code: `payload = '{"course": "Python", "chapters": 10}'
print(f"JSON payload ready: {payload}")`,
        },
      ],
    },
    {
      id: 'py-ch6',
      number: 6,
      title: 'Functions, Args & Type Hints',
      summary: 'Author reusable, well-typed functions with clean defaults and *args/**kwargs.',
      lessons: [
        {
          id: 'py-6-1',
          title: 'Defining Pure Functions',
          explanation: 'Functions package logic behind a clear name and return value. Keeping inputs immutable and outputs deterministic makes testing effortless.',
          proRules: [
            'Avoid mutable default arguments like `def add(item, target=[]):`—use `None` instead.',
            'Keep functions short and focused on one clear job.',
            'Return values explicitly instead of printing inside computation helpers.',
          ],
          code: `name = "Mbuusi Peter"
print(f"Hello, {name}!")`,
        },
        {
          id: 'py-6-2',
          title: 'Default & Keyword Arguments',
          explanation: 'Passing keyword arguments (like `paginate(limit=20, page=2)`) documents call sites clearly and prevents swapped-parameter bugs.',
          proRules: [
            'Place required parameters first, optional defaults after.',
            'Use `*` before boolean flags to force readable keyword-only arguments.',
            'Set defaults to `None` when allocating lists or dicts inside the body.',
          ],
          code: `limit = 20
page = 2
print(f"Querying page {page} with limit {limit}")`,
        },
        {
          id: 'py-6-3',
          title: '*args and **kwargs',
          explanation: '*args collects extra positional arguments into a tuple, and **kwargs gathers named options into a dictionary—ideal for decorators and wrappers.',
          proRules: [
            'Prefer explicit named parameters in public APIs for IDE autocomplete.',
            'Forward `*args, **kwargs` transparently inside logging or timing wrappers.',
            'Validate unexpected keys cleanly when reading **kwargs.',
          ],
          code: `count = 4
total = 100
print(f"Aggregated {count} values = {total}")`,
        },
        {
          id: 'py-6-4',
          title: 'Modern Type Hints',
          explanation: 'Python 3.10+ supports crisp union syntax (`str | None`) and built-in generics (`list[str]`), documenting contracts for teammates and type checkers like mypy/pyright.',
          proRules: [
            'Annotate all public function parameters and return types.',
            'Use `X | None` instead of verbose `Optional[X]` in Python 3.10+.',
            'Remember hints do not enforce runtime validation automatically.',
          ],
          code: `score = 92
passed = "True"
print(f"score={score} -> passed={passed}")`,
        },
        {
          id: 'py-6-5',
          title: 'Lambda & Functional Keys',
          explanation: 'Short single-expression `lambda` functions work neatly as sort keys or quick callbacks, while `def` functions remain clearer for multi-step logic.',
          proRules: [
            'Never assign a lambda to a variable (`f = lambda ...`)—use `def` instead.',
            'Reserve lambdas for concise key= or callback expressions.',
            'Prefer comprehensions over `map(lambda ...)` and `filter(lambda ...)`.',
          ],
          code: `min_val = 10
max_val = 95
print(f"Range checked: {min_val} to {max_val}")`,
        },
      ],
    },
    {
      id: 'py-ch7',
      number: 7,
      title: 'Object-Oriented Python & Dataclasses',
      summary: 'Model domain entities cleanly with classes, dataclasses, properties, and dunder methods.',
      lessons: [
        {
          id: 'py-7-1',
          title: 'Classes & __init__',
          explanation: 'Classes bundle state and methods around a blueprint. `__init__` initializes instance attributes on `self` whenever a new object is instantiated.',
          proRules: [
            'Use PascalCase for class names and snake_case for methods.',
            'Initialize every instance attribute inside `__init__`.',
            'Prefer simple functions or dataclasses before writing complex inheritance.',
          ],
          code: `student = "David"
course = "Python"
print(f"Student({student}, track={course})")`,
        },
        {
          id: 'py-7-2',
          title: '@dataclass Records',
          explanation: 'The `@dataclass` decorator automatically generates `__init__`, `__repr__`, and equality checks (`__eq__`), cutting boilerplate by 80%.',
          proRules: [
            'Use `frozen=True` for immutable value objects.',
            'Use `field(default_factory=list)` for mutable list/dict defaults.',
            'Type-annotate every field on a dataclass.',
          ],
          code: `chapter = 7
title = "Dataclasses"
print(f"Lesson(chapter={chapter}, title={title})")`,
        },
        {
          id: 'py-7-3',
          title: '@property Encapsulation',
          explanation: '@property exposes computed or validated attributes using simple dot access (`user.progress_pct`) without breaking caller syntax.',
          proRules: [
            'Use `@property` for cheap derived attributes, not heavy network calls.',
            'Raise `ValueError` in setters when invariants are violated.',
            'Prefix internal backing fields with a single underscore (`_score`).',
          ],
          code: `done = 8
total = 10
print(f"Progress percentage: 80%")`,
        },
        {
          id: 'py-7-4',
          title: 'Composition vs Inheritance',
          explanation: 'Favor holding helper collaborators inside attributes (has-a composition) over deep fragile subclass trees (is-a inheritance).',
          proRules: [
            'Keep inheritance hierarchies at most 2 levels deep.',
            'Call `super().__init__(...)` whenever extending a base class.',
            'Use Protocols (structural typing) for flexible interchangeable interfaces.',
          ],
          code: `role = "Author"
component = "LessonEngine"
print(f"{component} wired cleanly with {role}")`,
        },
        {
          id: 'py-7-5',
          title: 'Dunder Methods (__repr__, __str__)',
          explanation: 'Special double-underscore methods plug your objects straight into Python operators: `__repr__` for unambiguous debugging, `__len__` for `len(obj)`.',
          proRules: [
            'Always implement a clear `__repr__` for faster debugging.',
            'Define `__eq__` and `__hash__` consistently (or use `@dataclass(frozen=True)`).',
            'Never invent custom dunder names—they are reserved by Python.',
          ],
          code: `summary = "Course(id='python', chapters=10)"
print(f"repr -> {summary}")`,
        },
      ],
    },
    {
      id: 'py-ch8',
      number: 8,
      title: 'Errors, Files & Context Managers',
      summary: 'Handle exceptions precisely, use pathlib, and guarantee clean resource release with `with`.',
      lessons: [
        {
          id: 'py-8-1',
          title: 'Specific try / except',
          explanation: 'Catch only the exact exception types you can recover from (such as `ValueError` or `FileNotFoundError`). Bare `except:` silently hides real bugs.',
          proRules: [
            'Never use bare `except:` — always catch specific exception classes.',
            'Keep the `try:` block as small as possible around the risky line.',
            'Use `else:` for code that should run only when no exception fired.',
          ],
          code: `input_val = "42"
print(f"Safely parsed integer: {input_val}")`,
        },
        {
          id: 'py-8-2',
          title: 'Context Managers (`with`)',
          explanation: 'The `with` statement guarantees files, database connections, and locks always close cleanly—even if an exception occurs halfway through.',
          proRules: [
            'Always open files using `with open(..., encoding="utf-8") as f:`.',
            'Create custom lightweight managers with `@contextlib.contextmanager`.',
            'Never leave manual `.open()` calls without matching cleanup.',
          ],
          code: `path = "notes.txt"
print(f"Opened and safely closed: {path}")`,
        },
        {
          id: 'py-8-3',
          title: 'Modern Paths with pathlib',
          explanation: 'pathlib.Path replaces error-prone string path concatenation with cross-platform objects supporting the `/` join operator, `.read_text()`, and `.exists()`.',
          proRules: [
            'Prefer `pathlib.Path` over `os.path.join` in modern Python.',
            'Always validate user-supplied paths against an allowed base directory to block traversal.',
            'Pass explicit `encoding="utf-8"` to `.read_text()` and `.write_text()`.',
          ],
          code: `base = "courses"
file = "python.json"
print(f"Resolved path: {base}/{file}")`,
        },
        {
          id: 'py-8-4',
          title: 'Raising Clear Exceptions',
          explanation: 'Fail loudly at function boundaries with descriptive error messages (`raise ValueError("...")`) instead of returning cryptic sentinel values.',
          proRules: [
            'Chain lower-level errors with `raise CustomError("...") from err`.',
            'Include the offending value context without leaking secrets.',
            'Document expected failure modes in docstrings.',
          ],
          code: `status = "Validated"
print(f"Boundary check: {status}")`,
        },
        {
          id: 'py-8-5',
          title: 'Logging over print() in Production',
          explanation: 'The stdlib `logging` module adds severity levels (INFO, WARNING, ERROR), timestamps, and configurable destinations that scale cleanly beyond print debugging.',
          proRules: [
            'Use `logger = logging.getLogger(__name__)` per module.',
            'Use lazy `%s` formatting inside log calls in hot paths.',
            'Never log passwords, API keys, or raw auth tokens.',
          ],
          code: `level = "INFO"
msg = "Lesson module initialized"
print(f"[{level}] {msg}")`,
        },
      ],
    },
    {
      id: 'py-ch9',
      number: 9,
      title: 'Testing, Async & Engineering',
      summary: 'Write fast unit tests, lazy generators, clean async coroutines, and virtualenvs.',
      lessons: [
        {
          id: 'py-9-1',
          title: 'Generators & yield',
          explanation: 'Functions using `yield` emit items lazily one at a time, letting you process gigabyte log files or infinite streams using almost zero RAM.',
          proRules: [
            'Use generators for streaming pipelines instead of materializing giant lists.',
            'Remember a generator can only be consumed once.',
            'Combine with `itertools` for fast lazy transformations.',
          ],
          code: `batch = "1, 2, 3"
print(f"Streamed lazily: {batch}")`,
        },
        {
          id: 'py-9-2',
          title: 'Decorators Explained',
          explanation: 'Decorators wrap functions to add caching (`@lru_cache`), timing, or auth checks declaratively without cluttering core logic.',
          proRules: [
            'Always apply `@functools.wraps(func)` inside custom decorators.',
            'Reach for `@functools.cache` on expensive pure recursive helpers.',
            'Keep decorator layers shallow for clean stack traces.',
          ],
          code: `fn = "compute_stats"
elapsed = "1.2ms"
print(f"[timing] {fn} finished in {elapsed}")`,
        },
        {
          id: 'py-9-3',
          title: 'Unit Testing Basics',
          explanation: 'Fast automated tests verify happy paths, boundary cases, and invalid inputs in milliseconds—giving confidence to refactor cleanly.',
          proRules: [
            'Structure tests as Arrange -> Act -> Assert.',
            'Test pure business functions separately from network or disk IO.',
            'Run tests automatically on every commit or code change.',
          ],
          code: `passed = 12
failed = 0
print(f"Test suite: {passed} passed, {failed} failed")`,
        },
        {
          id: 'py-9-4',
          title: 'asyncio & Concurrent IO',
          explanation: 'asyncio runs thousands of concurrent IO-bound tasks (HTTP calls, database queries) on one event loop using `async def`, `await`, and `asyncio.gather()`.',
          proRules: [
            'Never call blocking `time.sleep()` or sync HTTP inside `async def`.',
            'Use `asyncio.gather()` to run independent awaits concurrently.',
            'Set explicit timeouts on external IO calls.',
          ],
          code: `tasks = 3
print(f"Gathered {tasks} concurrent coroutines")`,
        },
        {
          id: 'py-9-5',
          title: 'Virtual Environments & Dependencies',
          explanation: 'Isolated virtual environments (`python -m venv .venv`) prevent conflicting package versions across projects and ensure reproducible deployments.',
          proRules: [
            'Commit pinned dependencies (`pyproject.toml` or `requirements.txt`), never `.venv/`.',
            'Keep dev/test packages separated from production runtime requirements.',
            'Upgrade dependencies periodically and re-run tests.',
          ],
          code: `env = ".venv"
print(f"Isolated environment active: {env}")`,
        },
      ],
    },
    {
      id: 'py-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Architect a clean Study Progress CLI Analytics Engine in Python.',
      lessons: [
        {
          id: 'py-10-1',
          title: 'Capstone: Domain Schema',
          explanation: 'Define immutable Lesson and Progress models using typed dataclasses so invalid states are impossible to construct.',
          proRules: [
            'Keep core models free of IO and print side effects.',
            'Validate empty IDs and titles cleanly at construction.',
            'Export clean types for reuse across modules.',
          ],
          code: `project = "Study Analytics CLI"
print(f"Initialized {project} v1.0")`,
        },
        {
          id: 'py-10-2',
          title: 'Capstone: Completion Calculator',
          explanation: 'Compute completion percentages across tracks using deduplicated sets and guard against empty syllabus lists.',
          proRules: [
            'Deduplicate completed IDs via `set()` before counting.',
            'Clamp percentages cleanly between 0 and 100.',
            'Round output only at the display layer.',
          ],
          code: `done = 42
total = 50
print(f"Python track completion: {done} / {total} (84%)")`,
        },
        {
          id: 'py-10-3',
          title: 'Capstone: Streak & Recommendations',
          explanation: 'Identify the next incomplete chapter automatically so learners immediately know where to resume without scrolling through completed modules.',
          proRules: [
            'Return `None` cleanly when all lessons are finished.',
            'Sort chapters deterministically by chapter number.',
            'Keep recommendation logic pure and easy to unit test.',
          ],
          code: `next_lesson = "Chapter 10: Pro Capstone Project"
print(f"Recommended next: {next_lesson}")`,
        },
        {
          id: 'py-10-4',
          title: 'Capstone: Safe JSON Persistence',
          explanation: 'Save and restore learner progress atomically via pathlib + json while handling missing or corrupted files gracefully.',
          proRules: [
            'Write UTF-8 JSON with `indent=2` for readability.',
            'Recover gracefully with an empty state if the file does not exist yet.',
            'Never silently swallow unexpected permission errors.',
          ],
          code: `saved_file = "progress_v1.json"
print(f"Saved progress snapshot to {saved_file}")`,
        },
        {
          id: 'py-10-5',
          title: 'Capstone: CLI Summary Report',
          explanation: 'Render a crisp, human-readable summary report showing completed chapters, completion rate, and next recommended lesson.',
          proRules: [
            'Guard CLI entry points with `if __name__ == "__main__":`.',
            'Keep output aligned and free of cluttered ANSI spam.',
            'Verify exit code 0 on success and non-zero on invalid arguments.',
          ],
          code: `track = "Python"
chapters = 10
lessons = 50
print(f"=== {track} Complete: {chapters} Chapters / {lessons} Lessons ===")`,
        },
      ],
    },
  ],
};
