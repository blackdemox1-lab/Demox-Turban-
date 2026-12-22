import { TutorialStep } from './curriculum';

export const EXTRA_SYSTEMS_COURSES: Record<string, TutorialStep[]> = {
  java: [
    {
      id: 'java-2',
      title: 'Variables, Types & Conditions',
      summary: 'Declare strongly typed variables in Java and branch logic safely with if / else.',
      code: `public class Main {
  public static void main(String[] args) {
    int progress = 88;
    if (progress >= 80) {
      System.out.println("Great work! Passed chapter.");
    } else {
      System.out.println("Keep practicing!");
    }
  }
}`,
      lineNotes: [
        { line: 3, note: 'int declares a whole-number variable checked at compile time.' },
        { line: 4, note: 'if evaluates a boolean condition inside parentheses.' },
      ],
      tip: 'Use .equals() instead of == when comparing String contents in Java.',
      quiz: {
        question: 'Which Java type stores whole numbers like 42?',
        options: ['int', 'String', 'boolean', 'char'],
        correctIndex: 0,
        explanation: 'int stores 32-bit signed integers without decimals.',
      },
    },
    {
      id: 'java-3',
      title: 'Loops & Arrays',
      summary: 'Repeat tasks with enhanced for-each loops over fixed-size Java arrays.',
      code: `public class Main {
  public static void main(String[] args) {
    String[] tracks = {"Web", "Backend", "Mobile"};
    for (String t : tracks) {
      System.out.println("Track: " + t);
    }
  }
}`,
      lineNotes: [
        { line: 3, note: 'String[] declares an array of strings.' },
        { line: 4, note: 'Enhanced for-each visits every element cleanly.' },
      ],
      tip: 'Use ArrayList<String> when you need a list that grows dynamically.',
      quiz: {
        question: 'Which loop syntax visits every item of an array without a manual index?',
        options: ['for (String t : tracks)', 'foreach (tracks)', 'loop t in tracks', 'while (tracks)'],
        correctIndex: 0,
        explanation: 'Java uses the colon syntax for (Type item : array) for clean iteration.',
      },
    },
    {
      id: 'java-4',
      title: 'Classes & Methods',
      summary: 'Bundle state and behavior into reusable Java classes and typed methods.',
      code: `class Learner {
  String name;
  Learner(String name) { this.name = name; }
  void greet() {
    System.out.println("Hello, " + name + "!");
  }
}
public class Main {
  public static void main(String[] args) {
    new Learner("Peter").greet();
  }
}`,
      lineNotes: [
        { line: 1, note: 'class defines a blueprint for objects.' },
        { line: 3, note: 'The constructor initializes the object when created with new.' },
      ],
      tip: 'Keep fields private and expose clear methods for maintainable Java apps.',
      quiz: {
        question: 'Which keyword creates a new object instance from a Java class?',
        options: ['new', 'make', 'create', 'init'],
        correctIndex: 0,
        explanation: 'new allocates memory and invokes the class constructor.',
      },
    },
    {
      id: 'java-5',
      title: 'Exceptions & Safe Error Handling',
      summary: 'Protect your backend programs from crashes using try, catch, and finally.',
      code: `public class Main {
  public static void main(String[] args) {
    try {
      int result = 100 / 4;
      System.out.println("Result: " + result);
    } catch (ArithmeticException e) {
      System.out.println("Math error handled safely.");
    }
  }
}`,
      lineNotes: [
        { line: 3, note: 'try encloses code that might throw an exception.' },
        { line: 6, note: 'catch handles the specific error cleanly.' },
      ],
      tip: 'Always catch specific exception types rather than swallowing all errors.',
      quiz: {
        question: 'Which block runs only when a matching error occurs inside try?',
        options: ['catch', 'else', 'finally', 'switch'],
        correctIndex: 0,
        explanation: 'catch executes when the specified exception type is thrown.',
      },
    },
  ],
  c: [
    {
      id: 'c-2',
      title: 'Variables, Format Specifiers & printf',
      summary: 'Work with C primitive types and print formatted output using %d, %f, and %s.',
      code: `#include <stdio.h>
int main() {
  int chapters = 5;
  printf("Total chapters: %d\\n", chapters);
  return 0;
}`,
      lineNotes: [
        { line: 3, note: 'int stores a whole number directly on the stack.' },
        { line: 4, note: '%d formats an integer argument inside printf.' },
      ],
      tip: 'Match every format specifier (%d, %s) to the exact argument type.',
      quiz: {
        question: 'Which printf specifier prints a decimal integer in C?',
        options: ['%d', '%s', '%c', '%p'],
        correctIndex: 0,
        explanation: '%d stands for signed decimal integer formatting.',
      },
    },
    {
      id: 'c-3',
      title: 'Conditions & Loops',
      summary: 'Control program flow in C using if/else branches and fast for loops.',
      code: `#include <stdio.h>
int main() {
  for (int i = 1; i <= 3; i++) {
    printf("Step %d\\n", i);
  }
  return 0;
}`,
      lineNotes: [
        { line: 3, note: 'The for header initializes i, checks i <= 3, and increments i.' },
      ],
      tip: 'Watch loop bounds carefully so you never read past the end of an array.',
      quiz: {
        question: 'How many times does for (int i = 1; i <= 3; i++) run?',
        options: ['3', '2', '4', '0'],
        correctIndex: 0,
        explanation: 'It runs for i = 1, 2, and 3 — three total iterations.',
      },
    },
    {
      id: 'c-4',
      title: 'Functions & Prototypes',
      summary: 'Break C programs into focused functions with explicit parameter and return types.',
      code: `#include <stdio.h>
int square(int n) {
  return n * n;
}
int main() {
  printf("Square: %d\\n", square(6));
  return 0;
}`,
      lineNotes: [
        { line: 2, note: 'square takes an int and promises to return an int.' },
        { line: 6, note: 'main calls square(6) and prints the returned value.' },
      ],
      tip: 'Compile with -Wall -Wextra so GCC catches subtle warnings early.',
      quiz: {
        question: 'What return value does main() typically give to signal success?',
        options: ['0', '-1', '404', 'true'],
        correctIndex: 0,
        explanation: 'Returning 0 tells the operating system the program completed with no errors.',
      },
    },
    {
      id: 'c-5',
      title: 'Pointers & Memory Addresses',
      summary: 'Understand how pointers store addresses so you truly grasp how computers manage memory.',
      code: `#include <stdio.h>
int main() {
  int score = 42;
  int *ptr = &score;
  printf("Value via pointer: %d\\n", *ptr);
  return 0;
}`,
      lineNotes: [
        { line: 4, note: '&score takes the memory address of score.' },
        { line: 5, note: '*ptr reads the integer stored at that memory address.' },
      ],
      tip: 'Always initialize pointers and check for NULL before dereferencing.',
      quiz: {
        question: 'Which operator gets the memory address of a variable in C?',
        options: ['&', '*', '#', '%'],
        correctIndex: 0,
        explanation: 'The address-of operator & yields a pointer to the variable.',
      },
    },
  ],
  cpp: [
    {
      id: 'cpp-2',
      title: 'Strings, Input & Output Streams',
      summary: 'Use std::string and std::cout cleanly without manual char buffers.',
      code: `#include <iostream>
#include <string>
int main() {
  std::string course = "C++";
  std::cout << "Mastering " << course << std::endl;
  return 0;
}`,
      lineNotes: [
        { line: 4, note: 'std::string manages text memory safely and automatically.' },
        { line: 5, note: 'std::cout streams values to the console using <<.' },
      ],
      tip: 'Prefer std::string and std::vector over raw C arrays in modern C++.',
      quiz: {
        question: 'Which C++ stream object prints text to standard output?',
        options: ['std::cout', 'std::cin', 'std::print', 'std::log'],
        correctIndex: 0,
        explanation: 'std::cout sends formatted data to the terminal output stream.',
      },
    },
    {
      id: 'cpp-3',
      title: 'Vectors & Range-Based Loops',
      summary: 'Store resizable sequences with std::vector and iterate safely with range-for.',
      code: `#include <iostream>
#include <vector>
int main() {
  std::vector<int> nums = {10, 20, 30};
  for (int n : nums) {
    std::cout << n << std::endl;
  }
  return 0;
}`,
      lineNotes: [
        { line: 4, note: 'std::vector<int> grows dynamically as items are added.' },
        { line: 5, note: 'Range-based for visits every element with zero index bugs.' },
      ],
      tip: 'Use const auto& when looping over large objects to avoid unnecessary copies.',
      quiz: {
        question: 'Which standard container is the default resizable array in C++?',
        options: ['std::vector', 'std::int', 'std::pair', 'std::loop'],
        correctIndex: 0,
        explanation: 'std::vector stores contiguous elements and handles resizing automatically.',
      },
    },
    {
      id: 'cpp-4',
      title: 'Classes & Constructors',
      summary: 'Model domain entities using encapsulation, constructors, and member methods.',
      code: `#include <iostream>
#include <string>
class Badge {
public:
  std::string title;
  Badge(std::string t) : title(t) {}
  void show() const { std::cout << "Badge: " << title << std::endl; }
};
int main() {
  Badge b("C++ Builder");
  b.show();
}`,
      lineNotes: [
        { line: 6, note: 'Member initializer lists assign fields directly and efficiently.' },
        { line: 7, note: 'const promises show() will not modify the object.' },
      ],
      tip: 'Marking read-only methods const prevents accidental state changes.',
      quiz: {
        question: 'What does putting const after a C++ member function signature promise?',
        options: ['It will not modify the object', 'It runs in parallel', 'It deletes the object', 'It returns nothing'],
        correctIndex: 0,
        explanation: 'A const member function cannot mutate non-mutable member variables.',
      },
    },
    {
      id: 'cpp-5',
      title: 'References & Smart Pointers',
      summary: 'Write fast, leak-free modern C++ using references and std::unique_ptr.',
      code: `#include <iostream>
void boost(int& score) { score += 10; }
int main() {
  int points = 50;
  boost(points);
  std::cout << "Points: " << points << std::endl;
  return 0;
}`,
      lineNotes: [
        { line: 2, note: 'int& passes the variable by reference so boost updates the original.' },
      ],
      tip: 'Prefer std::unique_ptr over raw new/delete so memory cleans itself up.',
      quiz: {
        question: 'Why pass a parameter by reference (int& x) in C++?',
        options: ['To avoid copying or modify the caller value', 'To make it global', 'To convert to string', 'To disable errors'],
        correctIndex: 0,
        explanation: 'References alias the existing variable without allocating a copy.',
      },
    },
  ],
  rust: [
    {
      id: 'rust-2',
      title: 'Immutability & mut Variables',
      summary: 'Rust bindings are immutable by default — opt in to mutability explicitly with let mut.',
      code: `fn main() {
  let mut progress = 20;
  progress += 40;
  println!("Progress: {}%", progress);
}`,
      lineNotes: [
        { line: 2, note: 'let mut declares a variable allowed to change later.' },
        { line: 4, note: 'println! formats values safely at compile time.' },
      ],
      tip: 'Keep bindings immutable unless you genuinely need to update them.',
      quiz: {
        question: 'Which keyword makes a Rust variable mutable?',
        options: ['mut', 'var', 'let!', 'change'],
        correctIndex: 0,
        explanation: 'By default let bindings cannot change; adding mut permits reassignment.',
      },
    },
    {
      id: 'rust-3',
      title: 'Ownership & Borrowing',
      summary: 'Share data safely without garbage collection or dangling pointers using references (&T).',
      code: `fn print_len(text: &str) {
  println!("Length: {}", text.len());
}
fn main() {
  let title = String::from("DEMOX Rust");
  print_len(&title);
  println!("Still usable: {}", title);
}`,
      lineNotes: [
        { line: 1, note: '&str borrows the string without taking ownership.' },
        { line: 7, note: 'Because title was borrowed, main can keep using it afterward.' },
      ],
      tip: 'Borrow with & when a function only needs to read a value.',
      quiz: {
        question: 'What does passing &title to a function do in Rust?',
        options: ['Borrows it without moving ownership', 'Deletes title immediately', 'Copies it globally', 'Compiles to SQL'],
        correctIndex: 0,
        explanation: 'References let functions read data temporarily while the caller retains ownership.',
      },
    },
    {
      id: 'rust-4',
      title: 'Enums & Pattern Matching',
      summary: 'Handle every possible state exhaustively using match and enums.',
      code: `enum Status { Ready, Loading }
fn main() {
  let state = Status::Ready;
  match state {
    Status::Ready => println!("System ready!"),
    Status::Loading => println!("Loading..."),
  }
}`,
      lineNotes: [
        { line: 4, note: 'match forces you to handle every enum variant so no case is forgotten.' },
      ],
      tip: 'The Rust compiler refuses to compile if a match misses a variant.',
      quiz: {
        question: 'Which Rust construct checks every variant of an enum exhaustively?',
        options: ['match', 'switch', 'case', 'select'],
        correctIndex: 0,
        explanation: 'match enforces compile-time exhaustiveness checking across all enum cases.',
      },
    },
    {
      id: 'rust-5',
      title: 'Option & Error Safety',
      summary: 'Eliminate null pointer crashes by modeling missing values with Option<T>.',
      code: `fn main() {
  let badge: Option<&str> = Some("Rustacean");
  match badge {
    Some(name) => println!("Unlocked: {}", name),
    None => println!("No badge yet"),
  }
}`,
      lineNotes: [
        { line: 2, note: 'Option is either Some(value) or None — there is no null in Rust.' },
      ],
      tip: 'Use match, if let, or .unwrap_or() instead of bare .unwrap() in production.',
      quiz: {
        question: 'What are the two variants of Rust Option<T>?',
        options: ['Some(T) and None', 'Ok(T) and Err(E)', 'True and False', 'Null and Value'],
        correctIndex: 0,
        explanation: 'Option<T> explicitly represents presence (Some) or absence (None).',
      },
    },
  ],
  go: [
    {
      id: 'go-2',
      title: 'Variables, Short Declaration & Conditions',
      summary: 'Write clean, minimal Go code with := inference and bracket-free if statements.',
      code: `package main
import "fmt"
func main() {
  progress := 90
  if progress >= 80 {
    fmt.Println("Passed in Go!")
  }
}`,
      lineNotes: [
        { line: 4, note: ':= declares and infers the variable type inside a function.' },
        { line: 5, note: 'Go if statements do not require parentheses around conditions.' },
      ],
      tip: 'Run gofmt to format every Go file to the official community standard.',
      quiz: {
        question: 'Which operator declares and infers a local variable in Go?',
        options: [':=', 'let', 'var=', '=>'],
        correctIndex: 0,
        explanation: 'The short declaration operator := works inside functions to declare and initialize.',
      },
    },
    {
      id: 'go-3',
      title: 'Slices & for Loops',
      summary: 'Manage lists dynamically with Go slices and loop with the single for keyword.',
      code: `package main
import "fmt"
func main() {
  langs := []string{"Go", "Rust", "SQL"}
  for _, lang := range langs {
    fmt.Println("Course:", lang)
  }
}`,
      lineNotes: [
        { line: 4, note: '[]string declares a dynamic slice.' },
        { line: 5, note: 'range yields index and value; _ discards the unused index.' },
      ],
      tip: 'Go rejects unused variables at compile time to keep code spotless.',
      quiz: {
        question: 'How do you ignore an unused index value in a Go range loop?',
        options: ['_', 'ignore', 'skip', 'null'],
        correctIndex: 0,
        explanation: 'The blank identifier _ explicitly discards values you do not need.',
      },
    },
    {
      id: 'go-4',
      title: 'Functions & Multiple Returns',
      summary: 'Return both a result and an error value idiomatically from Go functions.',
      code: `package main
import "fmt"
func divide(a int, b int) (int, string) {
  if b == 0 {
    return 0, "cannot divide by zero"
  }
  return a / b, ""
}
func main() {
  res, _ := divide(20, 4)
  fmt.Println("Result:", res)
}`,
      lineNotes: [
        { line: 3, note: 'Go functions natively return multiple values in parentheses.' },
      ],
      tip: 'Always check returned error values right after calling a function.',
      quiz: {
        question: 'Can a Go function return more than one value?',
        options: ['Yes, natively', 'No, never', 'Only in unsafe mode', 'Only strings'],
        correctIndex: 0,
        explanation: 'Multiple return values are a signature Go feature used heavily for error handling.',
      },
    },
    {
      id: 'go-5',
      title: 'Structs & Fast Concurrency Basics',
      summary: 'Group data with struct types and understand how goroutines power high-scale APIs.',
      code: `package main
import "fmt"
type Course struct {
  Title string
  Done  bool
}
func main() {
  c := Course{Title: "Go Basics", Done: true}
  fmt.Println("Completed:", c.Title)
}`,
      lineNotes: [
        { line: 3, note: 'Capitalized field names are exported outside the package.' },
        { line: 8, note: 'Struct literals initialize fields clearly by name.' },
      ],
      tip: 'Prefix any function call with go to launch it concurrently in a goroutine.',
      quiz: {
        question: 'In Go, what makes a struct field exported to other packages?',
        options: ['Starting with an uppercase letter', 'Adding public keyword', 'Prefixing with $', 'Wrapping in []'],
        correctIndex: 0,
        explanation: 'Go controls visibility purely through capitalization — no public/private keywords needed.',
      },
    },
  ],
  php: [
    {
      id: 'php-2',
      title: 'Variables, Strings & Conditions',
      summary: 'Work with $-prefixed PHP variables, string interpolation, and branching logic.',
      code: `<?php
$name = "Peter";
$score = 88;
if ($score >= 80) {
  echo "Passed! Great job, $name.";
}
?>`,
      lineNotes: [
        { line: 2, note: 'Every PHP variable starts with a dollar sign ($).' },
        { line: 5, note: 'Double-quoted strings expand variables automatically.' },
      ],
      tip: 'Escape untrusted output with htmlspecialchars() before echoing into HTML.',
      quiz: {
        question: 'What symbol begins every variable name in PHP?',
        options: ['$', '@', '#', '&'],
        correctIndex: 0,
        explanation: 'All PHP variables start with $ (for example, $name).',
      },
    },
    {
      id: 'php-3',
      title: 'Arrays & foreach Loops',
      summary: 'Iterate over indexed and associative arrays cleanly using foreach.',
      code: `<?php
$courses = ["HTML", "CSS", "PHP"];
foreach ($courses as $course) {
  echo "Learning: $course\\n";
}
?>`,
      lineNotes: [
        { line: 3, note: 'foreach steps through every element without manual counters.' },
      ],
      tip: 'Associative arrays like ["name" => "Amina"] work like dictionaries/maps.',
      quiz: {
        question: 'Which loop is best for iterating over every item in a PHP array?',
        options: ['foreach', 'loop', 'map', 'repeat'],
        correctIndex: 0,
        explanation: 'foreach visits every value (and optional key) in a PHP array cleanly.',
      },
    },
    {
      id: 'php-4',
      title: 'Functions & Typed Parameters',
      summary: 'Write modern PHP 8 functions with clear parameter and return type hints.',
      code: `<?php
function welcome(string $user): string {
  return "Welcome back, $user!";
}
echo welcome("DEMOX Learner");
?>`,
      lineNotes: [
        { line: 2, note: 'Type hints catch invalid arguments right away in PHP 8.' },
      ],
      tip: 'Adding declare(strict_types=1); enforces exact type safety in every file.',
      quiz: {
        question: 'Which PHP keyword sends a result back from a function?',
        options: ['return', 'echo', 'yield-only', 'exit'],
        correctIndex: 0,
        explanation: 'return hands the computed value back to the calling code; echo only prints it.',
      },
    },
    {
      id: 'php-5',
      title: 'Safe Forms & Backend Capstone',
      summary: 'Validate user input carefully and encode values cleanly before storing or displaying them.',
      code: `<?php
$rawInput = "  DEMOX TURBAN  ";
$clean = trim($rawInput);
echo "Saved title: $clean";
?>`,
      lineNotes: [
        { line: 3, note: 'trim() removes leading and trailing spaces from form input.' },
      ],
      tip: 'Always use prepared statements (PDO) when inserting user data into SQL databases.',
      quiz: {
        question: 'Why should PHP backend apps use prepared SQL statements?',
        options: ['To prevent SQL injection attacks', 'To make HTML colorful', 'To replace CSS', 'To skip validation'],
        correctIndex: 0,
        explanation: 'Prepared statements separate SQL code from untrusted user input completely.',
      },
    },
  ],
};
