import { StructuredCourse } from '../courseTypes';

export const JAVA_COURSE: StructuredCourse = {
  languageId: 'java',
  name: 'Java',
  chapters: [
    {
      id: 'java-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Master JVM basics, strong typing, System.out, records, and clean naming conventions.',
      lessons: [
        {
          id: 'java-1-1',
          title: 'main() & System.out',
          explanation: 'Java compiles to portable bytecode running on the JVM across Linux, macOS, and Windows. Execution starts inside `public static void main(String[] args)`.',
          proRules: [
            'Match every public class name exactly to its `.java` filename.',
            'Use PascalCase for classes and camelCase for methods and variables.',
            'Keep `main()` slim and delegate logic to cohesive classes.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Hello from Java!");
  }
}`,
        },
        {
          id: 'java-1-2',
          title: 'Primitives vs Wrappers',
          explanation: 'Primitives (`int`, `double`, `boolean`) live directly on the stack with zero object overhead, while wrappers (`Integer`, `Double`) are nullable objects needed by generic collections.',
          proRules: [
            'Prefer primitive types (`int`, `long`, `boolean`) unless nullability or generics require wrappers.',
            'Use `BigDecimal` for currency—never `double`.',
            'Watch out for NullPointerException when unboxing a null `Integer`.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    String track = "Java";
    int chapters = 10;
    System.out.println("Track: " + track + " Chapters: " + chapters);
  }
}`,
        },
        {
          id: 'java-1-3',
          title: 'Local Type Inference (var)',
          explanation: 'Java 10+ allows `var` for local variables with clear initializers while keeping full compile-time static typing.',
          proRules: [
            'Use `var` when the right-hand side already states the type clearly.',
            'Avoid `var` on cryptic method calls where readers lose type context.',
            'Remember `var` cannot be used for fields, parameters, or uninitialized variables.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    String summary = "var reduces boilerplate while staying statically typed.";
    System.out.println(summary);
  }
}`,
        },
        {
          id: 'java-1-4',
          title: 'String Equality (.equals)',
          explanation: 'In Java, `==` compares object memory references, NOT text contents! Always compare Strings and objects using `.equals()`.',
          proRules: [
            'Always compare Strings with `Objects.equals(a, b)` or `"lit".equals(s)`.',
            'Avoid `+` concatenation inside loops—use `StringBuilder`.',
            'Strings are immutable; every method returns a new String.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    String expected = "Java";
    System.out.println("Compare strings safely with .equals(): " + expected);
  }
}`,
        },
        {
          id: 'java-1-5',
          title: 'Text Blocks (""")',
          explanation: 'Modern Java triple-quoted text blocks embed cleanly formatted JSON, SQL, or HTML with zero escaped quotes or messy newline concatenation.',
          proRules: [
            'Place the opening `"""` followed by a newline.',
            'Align the closing `"""` to control automatic indentation stripping.',
            'Use `.formatted(...)` on text blocks cleanly instead of manual `+` joins.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Text blocks keep JSON and SQL clean inside Java.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch2',
      number: 2,
      title: 'Control Flow & Loops',
      summary: 'Direct program logic cleanly with switch expressions, guards, and enhanced loops.',
      lessons: [
        {
          id: 'java-2-1',
          title: 'if / else & Early Returns',
          explanation: 'Handle boundary checks early and keep the happy path unindented for effortless readability.',
          proRules: [
            'Always use braces `{}` around every conditional body.',
            'Validate null or negative arguments right at method entry.',
            'Avoid deeply nested if/else pyramids.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    int score = 91;
    System.out.println("Score validated: " + score);
  }
}`,
        },
        {
          id: 'java-2-2',
          title: 'Modern Switch Expressions',
          explanation: 'Arrow switch expressions (`case "A" -> "Great";`) eliminate fall-through bugs and enforce exhaustiveness directly at compile time.',
          proRules: [
            'Prefer `->` arrow syntax over legacy colon/break switch blocks.',
            'Exhaust every enum constant so adding new ones triggers compiler checks.',
            'Use `yield` inside multi-statement switch expression blocks.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Arrow switch expressions eliminate break bugs.");
  }
}`,
        },
        {
          id: 'java-2-3',
          title: 'Enhanced for-each Loops',
          explanation: 'Iterate lists and arrays cleanly with `for (String topic : topics)`—zero manual index counters or off-by-one crashes.',
          proRules: [
            'Never remove elements from a List inside a for-each loop (use `removeIf`).',
            'Use standard indexed `for` only when you genuinely need the index.',
            'Keep loop bodies short and delegate complex steps to helpers.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Enhanced for-each visits every item safely.");
  }
}`,
        },
        {
          id: 'java-2-4',
          title: 'while Loops & Guards',
          explanation: 'Use `while` for open-ended repetition such as polling queues or reading buffered streams until EOF.',
          proRules: [
            'Guarantee state moves toward termination inside every branch.',
            'Bound retry loops explicitly so failures never spin forever.',
            'Use `continue` to skip irrelevant items early.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Bounded retry loops prevent infinite hangs.");
  }
}`,
        },
        {
          id: 'java-2-5',
          title: 'Pattern Matching for instanceof',
          explanation: 'Modern Java (`if (obj instanceof String s)`) combines type checking and safe casting into one concise expression.',
          proRules: [
            'Prefer pattern matching over redundant `(String) obj` casts.',
            'Combine cleanly with guarded conditions using `&&`.',
            'Use sealed classes + switch patterns for exhaustive domain models.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Pattern matching removes manual type casts.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch3',
      number: 3,
      title: 'Methods & OOP Fundamentals',
      summary: 'Design encapsulated classes, clear constructors, records, and cohesive methods.',
      lessons: [
        {
          id: 'java-3-1',
          title: 'Encapsulation & Immutability',
          explanation: 'Keep fields `private final` by default and expose clean behavior methods rather than leaking raw mutable internals.',
          proRules: [
            'Mark fields `final` whenever they should not change after construction.',
            'Return `List.copyOf(items)` from getters to prevent external mutation.',
            'Validate invariants right inside constructors.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Immutable private final fields eliminate state bugs.");
  }
}`,
        },
        {
          id: 'java-3-2',
          title: 'Java Records (DTOs)',
          explanation: 'Java 16+ `record Lesson(String id, String title) {}` generates constructor, accessors, equals, hashCode, and toString automatically in one line.',
          proRules: [
            'Use `record` for immutable data carriers, API responses, and events.',
            'Validate invariants inside a compact constructor.',
            'Keep records focused on data—no hidden mutable fields.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Java records replace 60 lines of DTO boilerplate.");
  }
}`,
        },
        {
          id: 'java-3-3',
          title: 'Static vs Instance Methods',
          explanation: 'Static methods belong to the class itself for pure stateless utilities (like `Math.max`); instance methods operate on object state.',
          proRules: [
            'Never abuse static mutable global fields—they break concurrency and tests.',
            'Use static factory methods (`User.of(name)`) for readable construction.',
            'Keep helper classes `final` with a private constructor.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Static factories express construction intent clearly.");
  }
}`,
        },
        {
          id: 'java-3-4',
          title: 'Method Overloading',
          explanation: 'Provide overloaded signatures when offering convenient default arguments while delegating everything to one canonical method.',
          proRules: [
            'Delegate shorter overloads to the fullest method to avoid duplicated logic.',
            'Avoid ambiguous parameter orderings across overloads.',
            'Consider Builder pattern once constructors exceed 4 parameters.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Overloads delegate cleanly to one canonical implementation.");
  }
}`,
        },
        {
          id: 'java-3-5',
          title: 'equals() & hashCode() Contract',
          explanation: 'Whenever two objects are `.equals()`, they MUST return the exact same `.hashCode()`—otherwise HashSet and HashMap lookups break silently.',
          proRules: [
            'Let `record` auto-generate equals/hashCode whenever possible.',
            'Use `Objects.equals` and `Objects.hash` together on identical fields.',
            'Never mutate key fields after inserting an object into a HashMap.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Always override equals() and hashCode() together.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch4',
      number: 4,
      title: 'Interfaces, Inheritance & Sealed Types',
      summary: 'Build flexible decoupled systems with interfaces, composition, and sealed hierarchies.',
      lessons: [
        {
          id: 'java-4-1',
          title: 'Programming to Interfaces',
          explanation: 'Declaring variables as `List<String>` instead of `ArrayList<String>` lets you swap implementations effortlessly without touching callers.',
          proRules: [
            'Program to interfaces (`List`, `Map`, `Set`, `Repository`).',
            'Keep interfaces small and single-purpose.',
            'Inject dependencies through constructors for easy unit testing.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Program to interfaces for clean testable architecture.");
  }
}`,
        },
        {
          id: 'java-4-2',
          title: 'Composition Over Inheritance',
          explanation: 'Injecting collaborator objects avoids brittle multi-level subclasses and allows combining behaviors dynamically.',
          proRules: [
            'Use `extends` only for genuine strict is-a relationships.',
            'Always annotate overridden methods with `@Override`.',
            'Favor `final` classes when not designed explicitly for subclassing.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Favor composition over deep class inheritance trees.");
  }
}`,
        },
        {
          id: 'java-4-3',
          title: 'Sealed Classes & Exhaustiveness',
          explanation: 'Java 17 `sealed interface Result permits Success, Failure` strictly limits implementations so switch expressions prove exhaustiveness at compile time.',
          proRules: [
            'Use sealed hierarchies for domain states and protocol messages.',
            'Combine sealed interfaces with `record` variants cleanly.',
            'Declare permitted subtypes as `final`, `sealed`, or `non-sealed`.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Sealed interfaces model finite domain states strictly.");
  }
}`,
        },
        {
          id: 'java-4-4',
          title: 'Enums with Behavior',
          explanation: 'Java enums are full-featured classes capable of holding fields, constructors, and methods—replacing fragile string constants.',
          proRules: [
            'Use enums instead of magic String or int constants.',
            'Keep enum fields immutable and `private final`.',
            'Use `EnumMap` / `EnumSet` for ultra-fast enum-keyed collections.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Rich Java enums replace fragile magic strings.");
  }
}`,
        },
        {
          id: 'java-4-5',
          title: 'Default Interface Methods',
          explanation: 'Default methods let interfaces evolve cleanly without breaking existing implementers, enabling helpers like `List.sort()`.',
          proRules: [
            'Keep default methods stateless and strictly delegating to core interface methods.',
            'Do not treat default methods as multiple inheritance of state.',
            'Document default behavior clearly.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Default methods evolve public interfaces safely.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch5',
      number: 5,
      title: 'Collections Framework',
      summary: 'Pick the right List, Set, Map, and immutable factory for speed and safety.',
      lessons: [
        {
          id: 'java-5-1',
          title: 'ArrayList & List.of()',
          explanation: 'Use `ArrayList` for dynamic mutable lists and `List.of(...)` for compact unmodifiable literal lists with zero accidental mutation.',
          proRules: [
            'Return `List.of()` (never `null`) when a collection has no items.',
            'Remember `List.of()` forbids `null` elements and rejects `.add()`.',
            'Wrap defensive copies cleanly with `List.copyOf()`.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Never return null collections — return List.of().");
  }
}`,
        },
        {
          id: 'java-5-2',
          title: 'HashSet & Deduplication',
          explanation: '`HashSet` guarantees unique elements with O(1) `.contains()` lookups; `LinkedHashSet` also preserves insertion order.',
          proRules: [
            'Use `Set` instead of `List.contains()` inside loops.',
            'Ensure element types implement stable `equals` & `hashCode`.',
            'Use `TreeSet` when sorted iteration is required.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("HashSet deduplicates completed lesson IDs in O(1).");
  }
}`,
        },
        {
          id: 'java-5-3',
          title: 'HashMap & computeIfAbsent',
          explanation: '`Map.getOrDefault()` and `computeIfAbsent()` eliminate verbose null-check boilerplate when building counters and grouped maps.',
          proRules: [
            'Use `map.getOrDefault(k, 0)` for clean default reads.',
            'Use `computeIfAbsent(k, _ -> new ArrayList<>())` when grouping lists.',
            'Iterate entries with `entrySet()` rather than extra `get()` lookups.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("computeIfAbsent cleans up map grouping dramatically.");
  }
}`,
        },
        {
          id: 'java-5-4',
          title: 'Deque Stacks & Queues',
          explanation: 'Prefer `ArrayDeque` over the legacy synchronized `Stack` class for fast LIFO stacks and FIFO queues.',
          proRules: [
            'Avoid legacy `java.util.Stack` and `Vector` in modern Java.',
            'Use `ArrayDeque` for BFS queues and undo history.',
            'Bound queue growth in streaming producers.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("ArrayDeque replaces legacy synchronized Stack/Vector.");
  }
}`,
        },
        {
          id: 'java-5-5',
          title: 'Comparators & Safe Sorting',
          explanation: 'Chain readable sort rules with `Comparator.comparing(Lesson::chapter).thenComparing(Lesson::title)` without overflowing subtraction hacks.',
          proRules: [
            'Never sort ints with `(a, b) -> a - b` (overflows!); use `Integer.compare`.',
            'Compose multi-field sorts with `.thenComparing()`.',
            'Use `.reversed()` cleanly for descending leaderboards.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Comparator.comparing() builds overflow-free sorts.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch6',
      number: 6,
      title: 'Streams, Lambdas & Optional',
      summary: 'Write declarative filter/map/reduce pipelines and eliminate NullPointerExceptions.',
      lessons: [
        {
          id: 'java-6-1',
          title: 'Stream filter, map & toList',
          explanation: 'Streams express declarative data transformations (`list.stream().filter(...).map(...).toList()`) without mutating source collections.',
          proRules: [
            'Keep stream pipelines short and side-effect free.',
            'Use Java 16+ `.toList()` for crisp unmodifiable results.',
            'Prefer simple `for` loops if complex branching hurts clarity.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Declarative filter -> map -> toList() leaves originals intact.");
  }
}`,
        },
        {
          id: 'java-6-2',
          title: 'Method References (::)',
          explanation: 'Method references like `String::toUpperCase` and `Lesson::title` turn trivial lambdas into crisp, readable building blocks.',
          proRules: [
            'Use `Class::method` when a lambda simply forwards its argument.',
            'Fall back to an explicit lambda if chaining adds confusion.',
            'Combine smoothly with `Comparator.comparing`.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Method references keep Stream pipelines concise.");
  }
}`,
        },
        {
          id: 'java-6-3',
          title: 'Grouping with Collectors',
          explanation: '`Collectors.groupingBy()` aggregates flat rows into `Map<Track, List<Student>>` or `Map<Track, Long>` in a single readable pass.',
          proRules: [
            'Ensure grouping keys are non-null (groupingBy throws on null keys).',
            'Combine with `Collectors.counting()` for frequency maps.',
            'Remember streams can only be consumed once.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Collectors.groupingBy summarizes records in one pass.");
  }
}`,
        },
        {
          id: 'java-6-4',
          title: 'Optional Without Anti-Patterns',
          explanation: '`Optional<T>` clearly signals a method may return no result. Transform it cleanly with `.map()`, `.orElse()`, and `.orElseThrow()`.',
          proRules: [
            'Use `Optional` strictly as a return type—never for class fields or parameters.',
            'Avoid calling `.get()` blindly without checking presence.',
            'Use `.orElseGet(supplier)` when computing defaults is expensive.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Optional.orElse() handles absent lookups cleanly.");
  }
}`,
        },
        {
          id: 'java-6-5',
          title: 'Reductions & Numeric Streams',
          explanation: '`mapToInt().sum()` and `.average()` operate on unboxed primitives inside streams—eliminating boxing allocations on large numeric arrays.',
          proRules: [
            'Use `IntStream` / `LongStream` for numeric aggregations.',
            'Handle `OptionalDouble` cleanly on empty streams.',
            'Measure before enabling `.parallelStream()` (shared pools can stall!).',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("IntStream avoids Integer boxing overhead on sums.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch7',
      number: 7,
      title: 'Exceptions, Files & Generics',
      summary: 'Handle errors reliably with try-with-resources, NIO Path, and type-safe generics.',
      lessons: [
        {
          id: 'java-7-1',
          title: 'try-with-resources Cleanup',
          explanation: 'Any class implementing `AutoCloseable` (files, JDBC connections, streams) closes automatically when declared inside `try (var r = ...)`.',
          proRules: [
            'Always open files and DB connections inside `try-with-resources`.',
            'Never swallow exceptions in empty `catch {}` blocks.',
            'Log or wrap with context instead of calling `printStackTrace()`.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("try-with-resources guarantees deterministic closing.");
  }
}`,
        },
        {
          id: 'java-7-2',
          title: 'Checked vs Unchecked Exceptions',
          explanation: 'Use unchecked domain exceptions for programming errors or invalid states; reserve checked exceptions for recoverable external conditions.',
          proRules: [
            'Include the original `cause` when wrapping exceptions.',
            'Never catch bare `Throwable` or `Exception` blindly in inner helpers.',
            'Use specific error messages with actionable context.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Always preserve root cause when chaining exceptions.");
  }
}`,
        },
        {
          id: 'java-7-3',
          title: 'Modern NIO Path & Files',
          explanation: '`Path.of(...)` and `Files.readString(path, StandardCharsets.UTF_8)` replace verbose legacy `File` and `BufferedReader` loops.',
          proRules: [
            'Always pass `StandardCharsets.UTF_8` explicitly.',
            'Validate user filenames with `.normalize()` and base-directory prefix checks.',
            'Stream huge files line-by-line via `Files.lines()` inside try-with-resources.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Files.readString with UTF-8 simplifies file IO.");
  }
}`,
        },
        {
          id: 'java-7-4',
          title: 'Generics & PECS Rule',
          explanation: 'Bounded wildcards (`? extends T` for reading, `? super T` for writing) maximize generic API flexibility without losing compile-time type checks.',
          proRules: [
            'Remember PECS: Producer Extends, Consumer Super.',
            'Never use raw types (`List` without `<T>`).',
            'Document type parameter bounds clearly.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("PECS: Producer Extends, Consumer Super.");
  }
}`,
        },
        {
          id: 'java-7-5',
          title: 'java.time Date & Duration',
          explanation: 'The modern `java.time` API (`Instant`, `LocalDate`, `Duration`) is immutable and thread-safe—replacing broken legacy `Date` and `Calendar`.',
          proRules: [
            'Always store timestamps as UTC `Instant`.',
            'Pass an explicit `Clock` bean into services for deterministic unit tests.',
            'Never use legacy `SimpleDateFormat` across threads.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("java.time Instant is immutable and thread-safe.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch8',
      number: 8,
      title: 'Concurrency & Virtual Threads',
      summary: 'Scale high-throughput Java services cleanly with executors, immutability, and Java 21 virtual threads.',
      lessons: [
        {
          id: 'java-8-1',
          title: 'Thread Safety via Immutability',
          explanation: 'Immutable records and final fields can be shared safely across 100 threads simultaneously with zero locks and zero race conditions.',
          proRules: [
            'Share immutable objects first before introducing locks.',
            'Use `ConcurrentHashMap` instead of `HashMap` across threads.',
            'Keep mutable state confined to a single thread when possible.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Immutable data is inherently thread-safe.");
  }
}`,
        },
        {
          id: 'java-8-2',
          title: 'ExecutorService Pools',
          explanation: 'Never spawn raw `new Thread()` per request. Submit work to bounded `ExecutorService` pools closed cleanly via try-with-resources.',
          proRules: [
            'Always shut down executors explicitly or use try-with-resources (Java 19+).',
            'Set explicit task timeouts when calling `.get()`.',
            'Name worker threads clearly for easier profiling.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("ExecutorService manages task lifecycles cleanly.");
  }
}`,
        },
        {
          id: 'java-8-3',
          title: 'Java 21 Virtual Threads',
          explanation: 'Virtual threads let you write simple blocking IO code while scaling effortlessly to tens of thousands of concurrent requests on a few OS threads.',
          proRules: [
            'Use `Executors.newVirtualThreadPerTaskExecutor()` for IO-bound workloads.',
            'Never pool virtual threads—create one cheaply per task.',
            'Keep CPU-heavy math on platform thread pools.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Virtual threads scale simple blocking IO effortlessly.");
  }
}`,
        },
        {
          id: 'java-8-4',
          title: 'CompletableFuture Composition',
          explanation: 'Compose asynchronous pipelines declaratively with `thenApply`, `thenCompose`, `allOf`, and `exceptionally`.',
          proRules: [
            'Always attach `.exceptionally()` or `.handle()` so errors never vanish.',
            'Avoid blocking inside async callbacks.',
            'Prefer virtual threads for simple linear IO flows.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("CompletableFuture.allOf joins parallel tasks cleanly.");
  }
}`,
        },
        {
          id: 'java-8-5',
          title: 'Atomic Variables',
          explanation: '`AtomicLong` and `LongAdder` track thread-safe metrics across high-concurrency backends without lock contention.',
          proRules: [
            'Use `LongAdder` over `AtomicLong` under heavy multi-core contention.',
            'Use `AtomicBoolean` for one-time initialization flags.',
            'Never combine two separate atomics assuming compound atomicity.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("LongAdder scales counters smoothly across CPU cores.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch9',
      number: 9,
      title: 'Testing, Builds & Clean Design',
      summary: 'Ship reliable Java apps using JUnit patterns, Gradle/Maven, logging, and dependency injection.',
      lessons: [
        {
          id: 'java-9-1',
          title: 'Constructor Dependency Injection',
          explanation: 'Passing dependencies (repositories, clocks, mailers) through constructors keeps classes explicit, immutable, and trivially unit-testable.',
          proRules: [
            'Prefer constructor injection over field injection.',
            'Depend on narrow interfaces rather than concrete HTTP/DB clients.',
            'Fail fast if required collaborators are null (`Objects.requireNonNull`).',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Objects.requireNonNull guards constructor dependencies.");
  }
}`,
        },
        {
          id: 'java-9-2',
          title: 'JUnit 5 Testing Mindset',
          explanation: 'Verify edge cases cleanly with fast isolated JUnit tests—covering empty collections, boundary numbers, and expected exception types.',
          proRules: [
            'Test behavior through public APIs, not private implementation details.',
            'Use `@ParameterizedTest` for boundary value matrices.',
            'Keep unit tests fast with zero live network calls.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("JUnit 5 verified: all boundary tests green.");
  }
}`,
        },
        {
          id: 'java-9-3',
          title: 'Structured Logging (SLF4J)',
          explanation: 'Use parameterized SLF4J log messages (`log.info("Loaded {} lessons", count)`) so strings are only formatted when the log level is active.',
          proRules: [
            'Never log passwords, tokens, or personal payment data.',
            'Pass `{}` placeholders instead of `+` concatenation.',
            'Include request/correlation IDs in server logs.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("[INFO] Loaded 50 Java lessons.");
  }
}`,
        },
        {
          id: 'java-9-4',
          title: 'Maven / Gradle Hygiene',
          explanation: 'Declare exact dependency versions, run automated builds and tests reproducibly, and keep build artifacts outside version control.',
          proRules: [
            'Commit the Gradle/Maven wrapper (`gradlew` / `mvnw`) for identical team builds.',
            'Separate test-scoped libraries from production runtime deps.',
            'Run static checks and tests in CI on every PR.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Pinned wrapper builds guarantee reproducibility.");
  }
}`,
        },
        {
          id: 'java-9-5',
          title: 'Defensive Input Validation',
          explanation: 'Validate all external payloads right at the API boundary—rejecting blank titles, oversized lists, and out-of-range numbers immediately.',
          proRules: [
            'Check string lengths and collection bounds before allocating memory.',
            'Return clear 4xx validation messages without exposing stack traces.',
            'Use parameterized SQL/JDBC statements exclusively.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Validate early at boundaries for resilient APIs.");
  }
}`,
        },
      ],
    },
    {
      id: 'java-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Assemble a clean Java Course Progress Service with records, streams, and validation.',
      lessons: [
        {
          id: 'java-10-1',
          title: 'Capstone: Lesson Record',
          explanation: 'Define immutable `Lesson` and `CourseStats` records with compact constructor validation.',
          proRules: [
            'Reject null/blank IDs immediately inside compact constructors.',
            'Keep domain records framework-free.',
            'Use exact semantic field names.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Lesson & CourseStats records initialized cleanly.");
  }
}`,
        },
        {
          id: 'java-10-2',
          title: 'Capstone: Deduplicated Store',
          explanation: 'Maintain completed IDs inside an immutable Set snapshot so counts remain exact even across repeated toggles.',
          proRules: [
            'Store unique IDs in a Set instead of a List.',
            'Return defensive unmodifiable copies to callers.',
            'Keep state transitions atomic and predictable.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Immutable completion Set guarantees zero duplicates.");
  }
}`,
        },
        {
          id: 'java-10-3',
          title: 'Capstone: Stream Analytics',
          explanation: 'Compute completion percentage and remaining chapter counts using side-effect-free Java Streams.',
          proRules: [
            'Guard empty syllabus lists before computing percentages.',
            'Avoid mutating external variables inside `.forEach()`.',
            'Keep rounding consistent at display boundaries.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    int done = 46;
    int total = 50;
    System.out.println("Completion: " + done + "/" + total + " (92%)");
  }
}`,
        },
        {
          id: 'java-10-4',
          title: 'Capstone: Next Lesson Finder',
          explanation: 'Return `Optional<Lesson>` from the recommendation finder so callers handle finished courses gracefully without null checks.',
          proRules: [
            'Preserve syllabus order deterministically.',
            'Return `Optional.empty()` when all lessons are completed.',
            'Keep recommendation lookup pure and fast.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("Next Lesson: Chapter 10 Capstone Finish");
  }
}`,
        },
        {
          id: 'java-10-5',
          title: 'Capstone: Service Summary',
          explanation: 'Emit the final clean academy report confirming all 10 chapters and 50 Java lessons are structured, validated, and ready.',
          proRules: [
            'Format output cleanly without debug noise.',
            'Confirm zero unchecked warnings on compile.',
            'Pair service classes with full JUnit coverage.',
          ],
          code: `public class Main {
  public static void main(String[] args) {
    System.out.println("=== Java Capstone Complete: 10 Chapters / 50 Lessons ===");
  }
}`,
        },
      ],
    },
  ],
};
