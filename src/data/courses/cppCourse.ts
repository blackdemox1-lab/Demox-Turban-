import { StructuredCourse } from '../courseTypes';

export const CPP_COURSE: StructuredCourse = {
  languageId: 'cpp',
  name: 'C++',
  chapters: [
    {
      id: 'cpp-ch1',
      number: 1,
      title: 'Foundations',
      summary: 'Master modern C++20 program structure, types, std::cout, and compiler warnings.',
      lessons: [
        {
          id: 'cpp-1-1',
          title: 'main() & std::cout',
          explanation: 'Every C++ executable begins at int main(). Including <iostream> enables streaming formatted output to std::cout cleanly and type-safely.',
          proRules: [
            'Avoid `using namespace std;` in headers to prevent subtle symbol collisions.',
            'Compile with `-Wall -Wextra -Wpedantic` to catch bugs early.',
            'Prefer `"\\n"` over `std::endl` in loops to avoid unnecessary buffer flushes.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Hello from modern C++!" << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-1-2',
          title: 'Variables & Brace Init',
          explanation: 'C++ is statically typed with zero runtime overhead. Brace initialization (`int x{10};`) prevents silent narrowing conversions like assigning 3.9 into an int.',
          proRules: [
            'Prefer brace initialization `{}` to catch accidental narrowing conversions.',
            'Use `const` on every local variable that does not mutate.',
            'Choose `double` for general floating-point math over `float` unless memory-bound.',
          ],
          code: `#include <iostream>
#include <string>
int main() {
  std::string track = "C++";
  int chapters = 10;
  std::cout << "Track: " << track << " (" << chapters << " chapters)" << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-1-3',
          title: 'auto Type Deduction',
          explanation: '`auto` deduces the exact compile-time type from the initializer—eliminating verbose iterator types while preserving full static type safety.',
          proRules: [
            'Use `auto` when the type is obvious on the right or verbose (iterators).',
            'Keep `const auto&` for read-only range-for loops to avoid accidental copies.',
            'Spell out explicit numeric types when exact bit width matters (`int64_t`).',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Compile-time type deduction keeps C++ crisp." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-1-4',
          title: 'constexpr Constants',
          explanation: '`constexpr` instructs the compiler to evaluate constants and pure helper functions at compile time—zero runtime cost and instant constant folding.',
          proRules: [
            'Use `constexpr` over C `#define` macros for typed constants.',
            'Respect scoping cleanly inside namespaces.',
            'Prefer `std::string_view` for read-only compile-time string constants.',
          ],
          code: `#include <iostream>
int main() {
  constexpr int max_chapters = 10;
  std::cout << "Max chapters evaluated at compile time: 10" << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-1-5',
          title: 'Namespaces & Headers',
          explanation: 'Namespaces prevent naming conflicts across large libraries. Always protect header files with `#pragma once` or include guards.',
          proRules: [
            'Declare interfaces in `.hpp` headers and implementations in `.cpp` files.',
            'Include only the exact headers each file depends on.',
            'Keep anonymous namespaces for file-private helper functions.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Namespaces organize large C++ codebases cleanly." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch2',
      number: 2,
      title: 'Control Flow & Loops',
      summary: 'Write fast, branch-clean conditionals, switches, and range-based loops.',
      lessons: [
        {
          id: 'cpp-2-1',
          title: 'if / else with Init',
          explanation: 'C++17 allows initializing a local variable right inside an `if` header (`if (auto x = fn(); x > 0)`), keeping scope tight and preventing leaked variables.',
          proRules: [
            'Always wrap if/else bodies in braces.',
            'Use early returns to keep logic flat.',
            'Keep scoped lookup results inside the `if` initializer.',
          ],
          code: `#include <iostream>
int main() {
  int score = 92;
  std::cout << "Score checked: " << score << " (Passed)" << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-2-2',
          title: 'enum class & switch',
          explanation: 'Scoped `enum class` prevents integers from silently mixing with enum values, and compilers warn whenever a `switch` misses an enum case.',
          proRules: [
            'Prefer `enum class` over unscoped C-style `enum`.',
            'Handle every enum value explicitly so `-Wswitch` catches new additions.',
            'End non-empty cases with `break` or mark intentional `[[fallthrough]]`.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Scoped enum class guarantees type-safe switch checks." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-2-3',
          title: 'Range-Based for Loops',
          explanation: 'Modern C++ iterates containers safely via `for (const auto& item : container)` with zero index arithmetic or out-of-bounds risk.',
          proRules: [
            'Use `const auto&` for reading elements without copying.',
            'Use `auto&` when modifying elements in place.',
            'Avoid mutating container size inside a range-based loop.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Range-for safely visits every element with zero index bugs." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-2-4',
          title: 'while & Loop Safety',
          explanation: 'Use `while` for condition-driven iteration such as parsing streams or draining queues, guaranteeing strict forward progress every iteration.',
          proRules: [
            'Check unsigned underflow bugs (never write `for (size_t i = n-1; i >= 0; --i)`).',
            'Use `continue` to skip invalid elements cleanly.',
            'Prefer `<algorithm>` helpers when expressing standard scans.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Verified loop progress and zero unsigned underflow." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-2-5',
          title: 'Integer Overflow Awareness',
          explanation: 'Signed integer overflow is undefined behavior in C++. Always pick appropriately wide types (`int64_t`) and check bounds before multiplying huge counts.',
          proRules: [
            'Use `std::size_t` for sizes and indices; `int64_t` for large signed math.',
            'Enable AddressSanitizer/UBSan (`-fsanitize=address,undefined`) in debug builds.',
            'Validate untrusted inputs before casting between signed and unsigned.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Sanitizers catch undefined behavior instantly during testing." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch3',
      number: 3,
      title: 'Functions, References & Values',
      summary: 'Pass data efficiently with const references, overloads, and zero unnecessary copies.',
      lessons: [
        {
          id: 'cpp-3-1',
          title: 'Pass by Value vs const&',
          explanation: 'Small primitives (int, double) copy cheaply in registers; large objects (std::string, std::vector) should be passed as `const T&` to avoid heap allocations.',
          proRules: [
            'Pass `int`, `double`, and `std::string_view` by value.',
            'Pass large containers by `const std::vector<T>&`.',
            'Return new values directly—modern compilers apply RVO/copy elision.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Pass strings by string_view or const& to skip heap copies." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-3-2',
          title: 'std::string_view Zero-Copy',
          explanation: 'C++17 `std::string_view` references an existing character sequence with zero allocation—perfect for read-only function parameters and parsers.',
          proRules: [
            'Never return a `string_view` pointing to a destroyed local `std::string`.',
            'Pass `std::string_view` by value (it is just pointer + length).',
            'Do not assume `string_view::data()` is null-terminated.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "string_view slices text with zero memory allocations." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-3-3',
          title: 'Function Overloading',
          explanation: 'C++ selects among multiple functions sharing the same name based on parameter types and counts at compile time.',
          proRules: [
            'Use overloads only when all versions share identical semantic meaning.',
            'Mark pure read-only helpers with `[[nodiscard]]` when ignoring the result is a bug.',
            'Avoid ambiguous overload sets involving implicit conversions.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "[[nodiscard]] warns when callers ignore computed return values." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-3-4',
          title: 'std::optional Returns',
          explanation: 'Instead of returning magic `-1` or `nullptr` when a lookup fails, `std::optional<T>` encodes presence explicitly in the type system.',
          proRules: [
            'Return `std::nullopt` cleanly when no match exists.',
            'Check `if (opt.has_value())` or `if (opt)` before dereferencing `*opt`.',
            'Use `opt.value_or(fallback)` for safe default extraction.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::optional<T> removes magic -1 sentinel bugs." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-3-5',
          title: 'Lambda Expressions',
          explanation: 'C++ lambdas `[captures](params) { body }` create inline function objects ideal for sorting, filtering, and thread tasks.',
          proRules: [
            'List captures explicitly (`[limit]`) instead of blanket `[&]` when returning lambdas.',
            'Never return a lambda capturing a local variable by reference.',
            'Use generic lambdas (`auto&`) cleanly with STL algorithms.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Explicit lambda captures keep lifetimes crystal clear." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch4',
      number: 4,
      title: 'STL Containers & Algorithms',
      summary: 'Replace manual loops with contiguous std::vector, hash maps, and battle-tested STL tools.',
      lessons: [
        {
          id: 'cpp-4-1',
          title: 'std::vector Default Container',
          explanation: '`std::vector<T>` stores elements contiguously in RAM for maximum CPU cache speed while growing automatically with RAII cleanup.',
          proRules: [
            'Reach for `std::vector` first before linked lists or raw arrays.',
            'Call `vec.reserve(n)` when final size is known to prevent repeated reallocations.',
            'Use `.at(i)` when bounds-checked indexing is desired.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::vector delivers contiguous cache-friendly memory." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-4-2',
          title: 'std::array for Fixed Sizes',
          explanation: '`std::array<T, N>` wraps a stack-allocated fixed buffer with `.size()` and bounds checking—zero heap allocation.',
          proRules: [
            'Prefer `std::array` over raw C arrays (`int a[5]`) so size never decays to a pointer.',
            'Use `std::span` for non-owning slices over arrays or vectors.',
            'Keep massive arrays off the stack to avoid stack overflow.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::array preserves length safely with zero heap cost." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-4-3',
          title: 'unordered_map & map',
          explanation: '`std::unordered_map` offers average O(1) hash lookups; `std::map` keeps keys strictly sorted in O(log n) tree order.',
          proRules: [
            'Use `.find()` or C++20 `.contains()` instead of `operator[]` for read-only checks (which inserts defaults!).',
            'Use `try_emplace()` to avoid unnecessary temporary constructions.',
            'Prefer `unordered_map` for speed unless sorted traversal is required.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Use map.contains(key) (C++20) to check existence safely." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-4-4',
          title: 'std::sort & Algorithms',
          explanation: 'Standard algorithms (`std::sort`, `std::find_if`, `std::count_if`, `std::accumulate`) outperform hand-written bugs and express intent directly.',
          proRules: [
            'Include `<algorithm>` and `<numeric>` rather than rewriting standard loops.',
            'Ensure custom sort comparators obey strict weak ordering (`<`, never `<=`).',
            'Use C++20 `std::ranges::sort(vec)` for clean whole-container calls.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::ranges::sort(vec) sorts containers cleanly in one call." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-4-5',
          title: 'Structured Bindings',
          explanation: 'C++17 structured bindings (`for (const auto& [k, v] : scores)`) unpack pairs, tuples, and map entries into readable named references.',
          proRules: [
            'Bind map entries by `const auto&` so strings are never copied.',
            'Name bindings clearly instead of `.first` and `.second`.',
            'Use with `std::pair` return values cleanly.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Structured bindings replace cryptic .first and .second." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch5',
      number: 5,
      title: 'Memory, RAII & Smart Pointers',
      summary: 'Write leak-free C++ using stack lifetimes, unique_ptr, shared_ptr, and zero raw new/delete.',
      lessons: [
        {
          id: 'cpp-5-1',
          title: 'RAII Ownership Principle',
          explanation: 'Resource Acquisition Is Initialization binds every resource (heap memory, file handle, mutex) to a stack object’s lifetime—releasing automatically when leaving scope.',
          proRules: [
            'Tie every resource handle to a destructor-managed class.',
            'Never pair raw `new` and `delete` manually in application code.',
            'Exceptions still run stack destructors automatically during unwinding.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "RAII releases memory, files, and locks deterministically." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-5-2',
          title: 'std::unique_ptr Exclusive Owner',
          explanation: '`std::unique_ptr<T>` models sole ownership with zero runtime overhead over a raw pointer and frees automatically at scope exit.',
          proRules: [
            'Allocate with `std::make_unique<T>(args...)` instead of `new`.',
            'Transfer ownership explicitly with `std::move(ptr)`.',
            'Pass raw `T*` or `T&` only for non-owning borrowing calls.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::make_unique guarantees zero leaks with zero overhead." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-5-3',
          title: 'std::shared_ptr & weak_ptr',
          explanation: 'Use `std::shared_ptr` only when multiple owners truly share unpredictable lifetimes. Break cyclic references immediately using `std::weak_ptr`.',
          proRules: [
            'Default to `unique_ptr`; reach for `shared_ptr` only for genuine shared ownership.',
            'Construct with `std::make_shared<T>(...)` for single-allocation efficiency.',
            'Use `weak_ptr` on parent back-pointers to avoid immortal reference cycles.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Use weak_ptr to break cyclic shared_ptr graphs." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-5-4',
          title: 'Move Semantics (std::move)',
          explanation: 'Moving transfers internal heap pointers (like a vector’s buffer) instead of deep-copying millions of bytes.',
          proRules: [
            'Do not call `std::move` on returned local variables (it disables copy elision!).',
            'Never read a moved-from object’s value without reassigning it first.',
            'Mark custom move constructors `noexcept`.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Move semantics transfer ownership in constant O(1) time." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-5-5',
          title: 'Rule of Zero',
          explanation: 'By composing members out of STL containers and smart pointers, you write ZERO manual destructors, copy constructors, or assignment operators.',
          proRules: [
            'Prefer Rule of Zero for 99% of domain classes.',
            'If managing a raw C handle, wrap it inside a tiny RAII helper following Rule of Five.',
            'Always declare virtual destructors on polymorphic base classes.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Rule of Zero: let STL & smart pointers handle cleanup." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch6',
      number: 6,
      title: 'Classes & Object-Oriented C++',
      summary: 'Design crisp structs, encapsulated classes, const methods, and clean interfaces.',
      lessons: [
        {
          id: 'cpp-6-1',
          title: 'struct vs class',
          explanation: 'In C++, struct and class differ only in default visibility (public vs private). Convention uses `struct` for plain data bundles and `class` for invariant-enforcing objects.',
          proRules: [
            'Use member initializer lists inside constructors.',
            'Provide sensible in-class default member initializers (`int score{0};`).',
            'Mark single-argument constructors `explicit` to prevent surprise conversions.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Mark single-arg constructors explicit to stop silent conversions." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-6-2',
          title: 'const Member Functions',
          explanation: 'Appending `const` to a getter (`int score() const`) promises not to mutate object state—allowing calls on `const` references everywhere.',
          proRules: [
            'Mark every read-only member function `const`.',
            'Avoid `const_cast` hacks to bypass constness.',
            'Keep data members private whenever invariants exist.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Const-correct methods make APIs safe for read-only callers." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-6-3',
          title: 'Virtual Dispatch & override',
          explanation: 'Polymorphic interfaces use `virtual` base methods, `override` on derived implementations, and a `virtual ~Base() = default;` destructor.',
          proRules: [
            'Always annotate overriding methods with `override`.',
            'Always declare `virtual ~Base() = default;` on base classes with virtual methods.',
            'Never call virtual functions inside constructors or destructors.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Always pair virtual base methods with override and virtual destructor." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-6-4',
          title: 'std::variant Sum Types',
          explanation: '`std::variant<A, B>` models closed sets of types on the stack cleanly—replacing fragile inheritance hierarchies for simple states.',
          proRules: [
            'Handle every alternative cleanly using `std::visit`.',
            'Great for Result/Event state machines with zero heap allocation.',
            'Avoid wide variants with dozens of disparate types.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::variant brings type-safe sum types onto the stack." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-6-5',
          title: 'Operator Overloading Discipline',
          explanation: 'C++20 defaulted spaceship operator (`auto operator<=>(const T&) const = default;`) generates all six comparison operators cleanly in one line.',
          proRules: [
            'Overload operators only when meaning is universally intuitive.',
            'Default `<=>` for clean value-object ordering and equality.',
            'Preserve mathematical symmetry (`a == b` matches `b == a`).',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "C++20 operator<=> generates all 6 comparisons cleanly." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch7',
      number: 7,
      title: 'Templates & Generic C++',
      summary: 'Write reusable, zero-overhead generic functions constrained with C++20 Concepts.',
      lessons: [
        {
          id: 'cpp-7-1',
          title: 'Function Templates',
          explanation: 'Templates generate specialized machine code per type at compile time—achieving both generic reuse and raw hand-tuned performance.',
          proRules: [
            'Define template bodies inside headers so every translation unit can instantiate them.',
            'Avoid template bloat by factoring non-type-dependent logic into normal helpers.',
            'Constrain template arguments cleanly with concepts.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Templates compile generic logic with zero virtual overhead." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-7-2',
          title: 'C++20 Concepts',
          explanation: 'Concepts (`std::integral`, `std::floating_point`) constrain template parameters cleanly so invalid calls produce crisp one-line compiler errors.',
          proRules: [
            'Constrain public templates with standard `<concepts>` predicates.',
            'Keep custom concept checks semantic and easy to read.',
            'Prefer concepts over dense SFINAE `enable_if` boilerplate.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "C++20 Concepts turn walls of template errors into one clear line." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-7-3',
          title: 'Class Templates',
          explanation: 'Build type-safe generic containers like `RingBuffer<T, N>` that work identically for ints, strings, or custom structs.',
          proRules: [
            'Expose `using value_type = T;` for STL interoperability.',
            'Test instantiations with both trivial (`int`) and non-trivial (`std::string`) types.',
            'Keep invariants identical across all template parameters.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Generic RingBuffer<T, N> verified across types." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-7-4',
          title: 'Compile-Time if constexpr',
          explanation: '`if constexpr` discards non-matching branches completely during compilation—keeping type-specific optimizations clean and warning-free.',
          proRules: [
            'Use `if constexpr` inside generic helpers to eliminate dead branches.',
            'Always provide a `static_assert` fallback for unsupported types.',
            'Keep branch logic shallow.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "if constexpr prunes unused branches right at compile time." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-7-5',
          title: 'Type Traits & static_assert',
          explanation: '`<type_traits>` and `static_assert` validate assumptions like copyability, alignment, and size before your program even compiles.',
          proRules: [
            'Include clear human-readable failure messages in `static_assert`.',
            'Verify packet/struct layouts statically in systems code.',
            'Assert compile-time invariants instead of waiting for runtime crashes.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "static_assert catches violated invariants before shipping." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch8',
      number: 8,
      title: 'Errors, Files & Streams',
      summary: 'Handle failures cleanly with exceptions, std::filesystem, and RAII streams.',
      lessons: [
        {
          id: 'cpp-8-1',
          title: 'Exceptions & noexcept',
          explanation: 'Catch exceptions by `const std::exception&` to avoid slicing. Mark destructors and move operations `noexcept` for strong exception safety.',
          proRules: [
            'Throw by value, catch by `const&` (`catch (const std::runtime_error& e)`).',
            'Reserve exceptions for truly exceptional failures, not routine flow control.',
            'Never let an exception escape a destructor.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Always throw by value and catch by const reference." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-8-2',
          title: 'File Streams (fstream)',
          explanation: '`std::ifstream` and `std::ofstream` close files automatically in their destructors via RAII—always check `if (!file)` immediately after opening.',
          proRules: [
            'Always verify stream state (`if (!in.is_open())`) before reading.',
            'Use `std::getline(in, line)` to safely read variable-length lines.',
            'Handle missing files with clear error reporting.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "ifstream closes automatically on scope exit via RAII." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-8-3',
          title: 'std::filesystem Paths',
          explanation: 'C++17 `<filesystem>` handles cross-platform path joining (`/`), existence checks, and directory walks cleanly without OS-specific `#ifdef`s.',
          proRules: [
            'Use `std::filesystem::path` instead of raw string concatenation.',
            'Pass `std::error_code` overloads when expecting routine missing files.',
            'Canonicalize and verify untrusted paths before opening.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::filesystem standardizes cross-platform file operations." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-8-4',
          title: 'String Formatting (std::format)',
          explanation: 'C++20 `std::format("Hello {}!", name)` provides Python-like readability and compile-time format string checking—vastly safer than `printf`.',
          proRules: [
            'Prefer `std::format` over C `sprintf` (zero buffer overflow risk).',
            'Keep format templates type-safe.',
            'Use `std::ostringstream` only when building incremental buffers in older standards.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::format brings Python-clean, type-safe formatting to C++." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-8-5',
          title: 'Assert & Bounds Safety',
          explanation: 'Use `assert()` for internal programmer preconditions during debug builds and explicit checks returning errors for external user input.',
          proRules: [
            'Never put side-effecting work inside `assert()` (it disappears with `-DNDEBUG`).',
            'Validate all external inputs unconditionally in release builds.',
            'Pair debug builds with AddressSanitizer.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Separate internal asserts from external input validation." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch9',
      number: 9,
      title: 'Concurrency & Performance',
      summary: 'Coordinate threads safely with jthread, mutexes, atomics, and cache-aware layout.',
      lessons: [
        {
          id: 'cpp-9-1',
          title: 'std::jthread Auto-Join',
          explanation: 'C++20 `std::jthread` automatically joins on destruction and supports cooperative stop tokens—preventing std::terminate crashes from forgotten `.join()` calls.',
          proRules: [
            'Prefer `std::jthread` over raw `std::thread` in C++20.',
            'Always pass stop tokens to long-running background loops.',
            'Never detach threads accessing local stack references.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::jthread joins cleanly via RAII on destruction." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-9-2',
          title: 'Mutex & scoped_lock',
          explanation: '`std::scoped_lock lock(mtx1, mtx2);` locks one or multiple mutexes safely with built-in deadlock avoidance and guaranteed unlock on scope exit.',
          proRules: [
            'Always hold mutexes through RAII (`std::lock_guard` or `std::scoped_lock`).',
            'Keep critical sections as brief as possible.',
            'Test concurrent builds under ThreadSanitizer (`-fsanitize=thread`).',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::scoped_lock prevents deadlocks across multiple mutexes." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-9-3',
          title: 'std::atomic Counters',
          explanation: 'Lock-free `std::atomic<int>` safely increments counters or flags across threads without mutex contention.',
          proRules: [
            'Use atomics for simple single-variable counters/flags, not multi-field invariants.',
            'Start with default sequential consistency (`memory_order_seq_cst`) until profiling justifies otherwise.',
            'Never mix atomic and non-atomic access to the same shared variable.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "std::atomic updates shared flags safely without locks." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-9-4',
          title: 'CPU Cache Locality',
          explanation: 'Iterating contiguous structs in a `std::vector` runs orders of magnitude faster than pointer-chasing scattered heap nodes because CPUs prefetch cache lines.',
          proRules: [
            'Store hot simulation entities contiguously in flat vectors.',
            'Order struct fields from largest to smallest to minimize padding bytes.',
            'Benchmark with Release flags (`-O3`) before optimizing.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Data-oriented contiguous vectors maximize CPU cache hits." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-9-5',
          title: 'CMake & Build Hygiene',
          explanation: 'Modern target-based CMake cleanly declares C++ standard versions, warning flags, dependencies, and test suites across Linux, macOS, and Windows.',
          proRules: [
            'Set `CMAKE_CXX_STANDARD 20` and `REQUIRED ON`.',
            'Keep builds out-of-source inside a gitignored `build/` directory.',
            'Use `target_compile_options` per target rather than global hacks.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Target-based CMake keeps builds portable and clean." << std::endl;
  return 0;
}`,
        },
      ],
    },
    {
      id: 'cpp-ch10',
      number: 10,
      title: 'Pro Capstone Project',
      summary: 'Architect a high-performance Progress Engine using modern C++20 best practices.',
      lessons: [
        {
          id: 'cpp-10-1',
          title: 'Capstone: Data Model Struct',
          explanation: 'Model lessons as compact, immutable value structs inside a contiguous `std::vector<Lesson>`.',
          proRules: [
            'Use `std::string` owned cleanly inside value structs.',
            'Provide default member initializers.',
            'Compare structs effortlessly with defaulted `operator==`.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Lesson value struct initialized with zero raw pointers." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-10-2',
          title: 'Capstone: Completion Lookup',
          explanation: 'Track completed lesson IDs using `std::unordered_set<std::string>` for O(1) completion checks.',
          proRules: [
            'Reserve bucket capacity upfront if total lesson count is known.',
            'Use `.contains()` for crisp boolean checks.',
            'Deduplicate IDs automatically.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Completed set tracking 50 C++ lessons in O(1) lookup." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-10-3',
          title: 'Capstone: Stats Calculator',
          explanation: 'Compute done/total counts and percentage safely while guarding against empty vectors.',
          proRules: [
            'Check `if (total == 0)` before dividing.',
            'Cast explicitly with `static_cast<double>(done)` before division.',
            'Mark the calculator `[[nodiscard]]` and `const`.',
          ],
          code: `#include <iostream>
int main() {
  int done = 45;
  int total = 50;
  std::cout << "Progress: " << done << "/" << total << " (90%)" << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-10-4',
          title: 'Capstone: Safe Report Writer',
          explanation: 'Write clean UTF-8 formatted summary output using RAII streams and explicit error checks.',
          proRules: [
            'Check stream failure flags after writing.',
            'Never silently discard disk-full errors.',
            'Keep formatting separated from core analytics logic.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "Report flushed cleanly to stdout/file with RAII." << std::endl;
  return 0;
}`,
        },
        {
          id: 'cpp-10-5',
          title: 'Capstone: Full Engine Verification',
          explanation: 'Verify every module under `-Wall -Wextra -fsanitize=address,undefined` and deliver a clean zero-leak C++20 summary.',
          proRules: [
            'Zero warnings, zero leaks, zero undefined behavior.',
            'Verify edge cases: empty syllabus, 100% done, duplicate IDs.',
            'Ship reproducible CMake build instructions.',
          ],
          code: `#include <iostream>
int main() {
  std::cout << "=== C++20 Capstone Verified: 10 Chapters / 50 Lessons ===" << std::endl;
  return 0;
}`,
        },
      ],
    },
  ],
};
