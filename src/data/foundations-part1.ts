import type { FoundationLesson } from "@/types/dsa";

export const FOUNDATIONS_PART_1: FoundationLesson[] = [
  {
    id: "cpp-1",
    lessonNumber: 1,
    slug: "introduction-to-cpp",
    title: "Introduction to C++",
    category: "Basics",
    estimatedMinutes: 20,
    summaryEn: "Understand why C++ is the top choice for DSA, competitive programming, and technical interviews.",
    notesEn: `C++ is a fast, compiled, general-purpose programming language created by Bjarne Stroustrup. It supports procedural, object-oriented, and generic programming.

Why use C++ for DSA?
- **Speed:** Compiles directly to machine code, so algorithms run very fast inside tight interview/judge time limits.
- **STL (Standard Template Library):** Built-in \`vector\`, \`unordered_map\`, \`set\`, \`stack\`, \`queue\`, \`priority_queue\`, and \`sort\` save huge coding time.
- **Memory Control:** Pointers and references help you truly understand arrays, linked lists, trees, and pass-by-reference.

Every C++ program starts executing inside the \`main()\` function and ends with \`return 0;\` to signal success.`,
    notesTe: `C++ అనేది చాలా వేగవంతమైన ప్రోగ్రామింగ్ లాంగ్వేజ్. దీనిని Bjarne Stroustrup తయారు చేశారు.

DSA కోసం C++ ఎందుకు బెస్ట్?
- **వేగం (Speed):** ఇది నేరుగా మెషీన్ కోడ్‌గా మారుతుంది, కాబట్టి అల్గోరిథమ్స్ చాలా ఫాస్ట్‌గా రన్ అవుతాయి.
- **STL:** \`vector\`, \`map\`, \`set\`, \`stack\`, \`queue\`, \`sort\` లాంటి రెడీమేడ్ డేటా స్ట్రక్చర్స్ ఇందులో ఉన్నాయి.
- **మెమొరీ అవగాహన:** పాయింటర్స్ మరియు రిఫరెన్స్ వల్ల డేటా మెమొరీలో ఎలా స్టోర్ అవుతుందో స్పష్టంగా అర్థమవుతుంది.

ప్రతి C++ ప్రోగ్రామ్ \`main()\` ఫంక్షన్ నుండే మొదలవుతుంది.`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "Welcome to DSA Mastery in C++!" << endl;
    return 0;
}`,
    expectedOutput: "Welcome to DSA Mastery in C++!",
    practiceExercise: {
      title: "Print Your Learning Goal",
      prompt: "Write a C++ program that prints your name on line 1 and 'I will master DSA in C++' on line 2.",
      promptTe: "మొదటి లైన్‌లో మీ పేరు, రెండవ లైన్‌లో 'I will master DSA in C++' అని ప్రింట్ చేసే C++ ప్రోగ్రామ్ రాయండి.",
      sampleInput: "(none)",
      sampleOutput: "Karthik\nI will master DSA in C++",
      hint: "Use two cout statements separated by '\\n' or endl.",
    },
    commonMistakes: [
      "Forgetting the semicolon `;` at the end of a statement.",
      "Writing `Main()` instead of lowercase `main()` — C++ is case-sensitive.",
      "Forgetting `#include <iostream>` before using `cout` or `cin`.",
    ],
    miniQuiz: [
      {
        id: "cpp1-q1",
        question: "From which function does every C++ program start executing?",
        options: ["start()", "main()", "run()", "init()"],
        correctIndex: 1,
        explanationEn: "The C++ standard defines `main()` as the entry point of a hosted C++ program.",
        explanationTe: "ప్రతి C++ ప్రోగ్రామ్ ఎగ్జిక్యూషన్ `main()` ఫంక్షన్ నుండి మొదలవుతుంది.",
      },
      {
        id: "cpp1-q2",
        question: "Which header is required to use `cout` and `cin`?",
        options: ["<vector>", "<stdio.h>", "<iostream>", "<string>"],
        correctIndex: 2,
        explanationEn: "`<iostream>` declares standard input/output stream objects like `cin` and `cout`.",
        explanationTe: "`cout` మరియు `cin` వాడాలంటే `<iostream>` హెడర్ తప్పనిసరి.",
      },
    ],
  },
  {
    id: "cpp-2",
    lessonNumber: 2,
    slug: "installing-and-understanding-a-compiler",
    title: "Installing and Understanding a Compiler",
    category: "Basics",
    estimatedMinutes: 20,
    summaryEn: "Learn how source code becomes an executable program through preprocessing, compilation, and linking.",
    notesEn: `Computers only understand binary (0s and 1s), not human-readable C++ code. A **compiler** (like \`g++\`, \`clang++\`, or MSVC) translates your \`.cpp\` file into an executable program.

The 4 compilation stages:
1. **Preprocessing:** Handles \`#include\` and \`#define\` directives.
2. **Compilation:** Converts C++ code to assembly instructions and checks syntax/type errors.
3. **Assembly:** Converts assembly into machine-code object files (\`.o\`).
4. **Linking:** Connects your object code with standard libraries (like STL) to produce the final executable.

Common command on Windows/Linux/macOS:
\`g++ -std=c++17 -O2 main.cpp -o main\``,
    notesTe: `కంప్యూటర్‌కు మనం రాసే C++ కోడ్ నేరుగా అర్థం కాదు; దానికి 0లు మరియు 1లు మాత్రమే తెలుసు. అందుకే **compiler** (\`g++\` లేదా \`clang++\`) మన కోడ్‌ని రన్ అయ్యే ప్రోగ్రామ్‌గా మారుస్తుంది.

నాలుగు దశలు:
1. **Preprocessing:** \`#include\` ఉన్న ఫైల్స్‌ను కోడ్‌లో కలుపుతుంది.
2. **Compilation:** సింటాక్స్ ఎర్రర్స్ చెక్ చేసి అసెంబ్లీ కోడ్‌గా మారుస్తుంది.
3. **Assembly:** ఆబ్జెక్ట్ ఫైల్ (\`.o\`) తయారు చేస్తుంది.
4. **Linking:** STL లైబ్రరీలతో కలిపి ఫైనల్ ఎగ్జిక్యూటబుల్ ఫైల్ ఇస్తుంది.`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "C++ standard version: " << __cplusplus << endl;
    return 0;
}`,
    expectedOutput: "C++ standard version: 201703",
    practiceExercise: {
      title: "Check Compiler Standard",
      prompt: "Run the example code above in the C++ Compiler tab and switch between C++17 and C++20 to observe `__cplusplus`.",
      promptTe: "పై కోడ్‌ను C++ Compiler ట్యాబ్‌లో రన్ చేసి C++17 మరియు C++20 మధ్య మార్చి `__cplusplus` విలువను చూడండి.",
      sampleInput: "(none)",
      sampleOutput: "C++ standard version: 201703",
      hint: "201703 means C++17; 202002 means C++20.",
    },
    commonMistakes: [
      "Confusing a **code editor** (VS Code) with a **compiler** (g++ / clang++).",
      "Forgetting to recompile after editing your `.cpp` file before running the old binary.",
      "Ignoring compiler warnings — enable `-Wall -Wextra` to catch subtle bugs early.",
    ],
    miniQuiz: [
      {
        id: "cpp2-q1",
        question: "Which stage combines your object file with the C++ standard library?",
        options: ["Preprocessing", "Compilation", "Linking", "Execution"],
        correctIndex: 2,
        explanationEn: "The linker resolves external references and bundles standard library implementations into the final executable.",
        explanationTe: "Linking దశ మన కోడ్‌ను స్టాండర్డ్ లైబ్రరీలతో కలిపి ఫైనల్ ప్రోగ్రామ్ తయారు చేస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-3",
    lessonNumber: 3,
    slug: "variables-and-data-types",
    title: "Variables and Data Types",
    category: "Basics",
    estimatedMinutes: 25,
    summaryEn: "Store integers, large numbers, decimals, characters, booleans, and avoid integer overflow bugs.",
    notesEn: `A **variable** is a named box in memory that holds a value of a specific **data type**.

Essential C++ data types for DSA:
- \`int\`: 4 bytes, range roughly -2.1×10⁹ to +2.1×10⁹.
- \`long long\`: 8 bytes, range roughly ±9.2×10¹⁸ (use whenever sums or products might exceed 2×10⁹!).
- \`double\`: 8 bytes, high-precision decimal numbers.
- \`char\`: 1 byte, single character like \`'a'\` or \`'Z'\`.
- \`bool\`: \`true\` (1) or \`false\` (0).
- \`string\`: sequence of characters (from \`<string>\`).

Use \`const\` for values that should never change, like \`const int MOD = 1e9 + 7;\`.`,
    notesTe: `**వేరియబుల్** అంటే మెమొరీలో డేటాను దాచిపెట్టుకునే ఒక పేరు ఉన్న బాక్స్.

DSA లో ఎక్కువగా వాడే డేటా టైప్స్:
- \`int\`: సుమారు ±2×10⁹ వరకు సంఖ్యల కోసం.
- \`long long\`: పెద్ద సంఖ్యల కోసం (±9×10¹⁸ వరకు). Overflow రాకుండా ఇది వాడతాం!
- \`double\`: దశాంశ (decimal) సంఖ్యల కోసం.
- \`char\`: ఒక అక్షరం కోసం (సింగిల్ కోట్స్ \`'a'\`).
- \`bool\`: నిజం (\`true\`) లేదా అబద్ధం (\`false\`).`,
    codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 21;
    long long bigSum = 100000LL * 100000LL;
    double score = 95.5;
    char grade = 'A';
    bool isReady = true;
    string name = "Lohith";

    cout << name << " | Age: " << age << " | BigSum: " << bigSum << "\\n";
    cout << "Score: " << score << " | Grade: " << grade << " | Ready: " << isReady << "\\n";
    return 0;
}`,
    expectedOutput: "Lohith | Age: 21 | BigSum: 10000000000\nScore: 95.5 | Grade: A | Ready: 1",
    practiceExercise: {
      title: "Prevent Integer Overflow",
      prompt: "Multiply two integers a = 100000 and b = 100000 safely and print the exact result.",
      promptTe: "a = 100000 మరియు b = 100000 ను overflow రాకుండా గుణించి సరైన విలువ ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "10000000000",
      hint: "Cast at least one operand to `long long` before multiplying: `1LL * a * b`.",
    },
    commonMistakes: [
      "Multiplying two `int` values first (`long long x = a * b;`) — overflow happens *before* assignment! Write `1LL * a * b`.",
      "Using uninitialized local variables — they contain random garbage values.",
      "Using double quotes `\"a\"` instead of single quotes `'a'` for a `char`.",
    ],
    miniQuiz: [
      {
        id: "cpp3-q1",
        question: "Which type safely stores the product of 10^6 and 10^6?",
        options: ["int", "short", "long long", "char"],
        correctIndex: 2,
        explanationEn: "10^12 exceeds the 32-bit `int` limit (~2.1×10^9), so `long long` (64-bit) is required.",
        explanationTe: "10^12 అనేది `int` పరిమితిని మించిపోతుంది కాబట్టి `long long` వాడాలి.",
      },
    ],
  },
  {
    id: "cpp-4",
    lessonNumber: 4,
    slug: "input-and-output",
    title: "Input and Output",
    category: "Basics",
    estimatedMinutes: 20,
    summaryEn: "Read single values, full lines with spaces, and enable fast I/O for competitive programming.",
    notesEn: `C++ uses streams for I/O:
- \`cin >> x;\` reads input separated by whitespace (spaces, tabs, newlines).
- \`cout << x;\` prints output.
- \`getline(cin, line);\` reads an **entire line including spaces**.
- Prefer \`'\\n'\` over \`endl\` in loops because \`endl\` flushes the buffer every time and slows down output.

**Fast I/O boilerplate for large inputs (10⁵+ numbers):**
\`\`\`cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
\`\`\``,
    notesTe: `C++ లో ఇన్‌పుట్ కోసం \`cin\`, అవుట్‌పుట్ కోసం \`cout\` ఉపయోగిస్తాం.
- స్పేస్ ఉన్న పూర్తి లైన్ చదవడానికి \`getline(cin, line)\` వాడాలి.
- లూప్‌లలో \`endl\` కంటే \`'\\n'\` వాడితే ప్రోగ్రామ్ వేగంగా నడుస్తుంది.
- పెద్ద ఇన్‌పుట్‌ల కోసం \`ios::sync_with_stdio(false); cin.tie(nullptr);\` వాడటం మంచి అలవాటు.`,
    codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    int sum = 0;
    for (int i = 0; i < n; i++) {
        int val;
        cin >> val;
        sum += val;
    }
    cout << "Sum = " << sum << '\\n';
    return 0;
}`,
    expectedOutput: "For input: 4\n10 20 30 40\nOutput: Sum = 100",
    practiceExercise: {
      title: "Read Name and Age",
      prompt: "Read a full name on line 1 (may contain spaces) and an age on line 2, then print a greeting.",
      promptTe: "మొదటి లైన్‌లో పూర్తి పేరు, రెండవ లైన్‌లో వయస్సు చదివి గ్రీటింగ్ ప్రింట్ చేయండి.",
      sampleInput: "Rama Rao\n22",
      sampleOutput: "Hello Rama Rao, age 22!",
      hint: "Use `getline(cin, name);` before `cin >> age;`.",
    },
    commonMistakes: [
      "Calling `getline()` right after `cin >> n` without consuming the leftover newline using `cin.ignore()`.",
      "Using `endl` inside a loop printing 10^5 lines, causing Time Limit Exceeded (TLE).",
      "Mixing `scanf/printf` and `cin/cout` after disabling `sync_with_stdio(false)`.",
    ],
    miniQuiz: [
      {
        id: "cpp4-q1",
        question: "Why is `'\\n'` preferred over `endl` inside heavy loops?",
        options: ["It prints faster because it doesn't force buffer flush", "It adds an extra space", "endl only works on Linux", "It converts int to string"],
        correctIndex: 0,
        explanationEn: "`endl` inserts a newline AND flushes the output stream buffer, which can be slow in tight loops.",
        explanationTe: "`endl` ప్రతి సారి బఫర్‌ను ఫ్లష్ చేస్తుంది కాబట్టి నెమ్మదిగా ఉంటుంది; `'\\n'` చాలా ఫాస్ట్.",
      },
    ],
  },
  {
    id: "cpp-5",
    lessonNumber: 5,
    slug: "operators",
    title: "Operators",
    category: "Basics",
    estimatedMinutes: 25,
    summaryEn: "Master arithmetic, modulo, relational, logical, assignment, increment, and bitwise operators.",
    notesEn: `Operators let you compute values and evaluate conditions:
- **Arithmetic:** \`+ - * / %\` (note: integer division \`7 / 2 == 3\`, remainder \`7 % 2 == 1\`).
- **Relational:** \`== != < <= > >=\`.
- **Logical:** \`&&\` (AND), \`||\` (OR), \`!\` (NOT) — they **short-circuit**!
- **Increment/Decrement:** \`++i\` (pre) vs \`i++\` (post).
- **Ternary:** \`condition ? valueIfTrue : valueIfFalse\`.
- **Modulo tip:** For negative numbers, normalize modulo using \`((x % m) + m) % m\`.`,
    notesTe: `ఆపరేటర్స్ ద్వారా మనం లెక్కలు మరియు కండిషన్లు చెక్ చేస్తాము.
- **ఇంటిజర్ డివిజన్:** \`7 / 2\` అంటే \`3\` మాత్రమే వస్తుంది (\`3.5\` కాదు).
- **మాడ్యులో (\`%\`):** శేషం (remainder) ఇస్తుంది. సరి/బేసి సంఖ్య చెక్ చేయడానికి \`n % 2 == 0\` వాడతాం.
- **లాజికల్:** \`&&\` (రెండూ నిజం కావాలి), \`||\` (ఏదైనా ఒకటి నిజం చాలు), \`!\` (వ్యతిరేకం).`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int a = 17, b = 5;
    cout << "Division: " << (a / b) << "\\n";
    cout << "Double division: " << (static_cast<double>(a) / b) << "\\n";
    cout << "Remainder: " << (a % b) << "\\n";
    cout << "Is a even? " << (a % 2 == 0 ? "Yes" : "No") << "\\n";
    cout << "Short-circuit safe: " << (b != 0 && a / b > 2) << "\\n";
    return 0;
}`,
    expectedOutput: "Division: 3\nDouble division: 3.4\nRemainder: 2\nIs a even? No\nShort-circuit safe: 1",
    practiceExercise: {
      title: "Last Digit and Sum of Digits",
      prompt: "Given a 3-digit integer n, extract and print its units, tens, and hundreds digits using `/` and `%`.",
      promptTe: "3 అంకెల సంఖ్య ఇచ్చినప్పుడు `/` మరియు `%` వాడి ఒకట్ల, పదుల, వందల స్థానం అంకెలను ప్రింట్ చేయండి.",
      sampleInput: "472",
      sampleOutput: "2 7 4",
      hint: "units = n % 10, tens = (n / 10) % 10, hundreds = n / 100.",
    },
    commonMistakes: [
      "Writing `=` (assignment) instead of `==` (equality check) inside an `if` condition.",
      "Expecting `5 / 2` to equal `2.5` when both operands are `int`.",
      "Using chained comparisons like `1 < x < 10` — in C++ write `x > 1 && x < 10`!",
    ],
    miniQuiz: [
      {
        id: "cpp5-q1",
        question: "What does `17 / 5 + 17 % 5` evaluate to in C++?",
        options: ["5", "5.4", "6", "7"],
        correctIndex: 0,
        explanationEn: "`17 / 5` is `3` (integer division) and `17 % 5` is `2`. Their sum is `5`.",
        explanationTe: "`17 / 5 = 3` మరియు `17 % 5 = 2`, కాబట్టి మొత్తం `5`.",
      },
    ],
  },
  {
    id: "cpp-6",
    lessonNumber: 6,
    slug: "conditional-statements",
    title: "Conditional Statements",
    category: "Control Flow",
    estimatedMinutes: 20,
    summaryEn: "Branch logic cleanly using if, else if, else, and switch statements.",
    notesEn: `Conditionals control which block of code runs based on boolean conditions.
- Use \`if / else if / else\` for ranges and complex boolean logic.
- Use \`switch\` when matching one discrete integer/char value against fixed constants.
- **Guard clauses (early return):** Handle edge cases first (like empty array or \`n == 0\`) to keep code flat and readable.`,
    notesTe: `కండిషన్ నిజమా కాదా అని చూసి కోడ్‌ను నడిపించడానికి \`if\`, \`else if\`, \`else\`, మరియు \`switch\` వాడతాం.
- **మంచి అలవాటు (Guard Clauses):** ఎడ్జ్ కేసులను (ఉదా: \`n == 0\`) ముందుగానే చెక్ చేసి \`return\` చేస్తే కోడ్ చాలా శుభ్రంగా ఉంటుంది.`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int marks = 84;
    if (marks >= 90) {
        cout << "Grade A+\\n";
    } else if (marks >= 75) {
        cout << "Grade A\\n";
    } else if (marks >= 50) {
        cout << "Grade B\\n";
    } else {
        cout << "Needs Practice\\n";
    }
    return 0;
}`,
    expectedOutput: "Grade A",
    practiceExercise: {
      title: "Leap Year Checker",
      prompt: "Given a year, print YES if it is a leap year and NO otherwise.",
      promptTe: "ఒక సంవత్సరం లీప్ ఇయర్ అయితే YES, కాకపోతే NO ప్రింట్ చేయండి.",
      sampleInput: "2024",
      sampleOutput: "YES",
      hint: "Leap if (y % 400 == 0) or (y % 4 == 0 && y % 100 != 0).",
    },
    commonMistakes: [
      "Forgetting `break;` inside a `switch` case, causing unintentional fall-through.",
      "Writing separate `if` statements when mutually exclusive `else if` was intended.",
      "Forgetting curly braces `{}` when an `if` block has multiple statements.",
    ],
    miniQuiz: [
      {
        id: "cpp6-q1",
        question: "What happens in a `switch` statement if you omit `break;`?",
        options: ["Compiler error", "Execution falls through into the next case", "Program exits", "Nothing"],
        correctIndex: 1,
        explanationEn: "Without `break;`, C++ continues executing subsequent cases until a `break` or end of switch.",
        explanationTe: "`break;` లేకపోతే తదుపరి `case` లోకి కూడా కోడ్ రన్ అవుతుంది (fall-through).",
      },
    ],
  },
  {
    id: "cpp-7",
    lessonNumber: 7,
    slug: "loops",
    title: "Loops (for, while, do-while)",
    category: "Control Flow",
    estimatedMinutes: 25,
    summaryEn: "Repeat actions efficiently with for, while, range-based for loops, break, and continue.",
    notesEn: `Loops are the backbone of array traversal and algorithmic repetition:
- **\`for\` loop:** Best when you know the number of iterations or need an index \`i\`.
- **Range-based \`for\`:** \`for (int x : arr)\` — clean way to iterate over every element without off-by-one bugs.
- **\`while\` loop:** Best when stopping depends on a dynamic condition (e.g., \`while (left < right)\`).
- **\`break\`:** Immediately exits the loop.
- **\`continue\`:** Skips the rest of the current iteration and jumps to the next.`,
    notesTe: `ఒకే పనిని మళ్లీ మళ్లీ చేయడానికి లూప్స్ వాడతాం:
- **\`for\` లూప్:** ఎన్ని సార్లు తిరగాలో తెలిసినప్పుడు వాడతాం.
- **Range-based \`for\`:** \`for (int x : arr)\` – ఇండెక్స్ తప్పులు లేకుండా సులభంగా చదవవచ్చు.
- **\`while\` లూప్:** ఒక కండిషన్ నిజమైనంత వరకు తిప్పాలంటే (ఉదా: two pointers).
- **\`break\`:** లూప్ ఆపేస్తుంది. **\`continue\`:** ప్రస్తుత రౌండ్ స్కిప్ చేస్తుంది.`,
    codeExample: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int sum = 0;
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; // skip 3
        sum += i;
    }
    cout << "Sum without 3: " << sum << "\\n";

    vector<int> nums = {2, 4, 6};
    for (int x : nums) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
    expectedOutput: "Sum without 3: 12\n2 4 6 ",
    practiceExercise: {
      title: "Reverse Digits of a Number",
      prompt: "Given n = 12345, use a `while` loop to print its digits reversed (54321).",
      promptTe: "n = 12345 ఇచ్చినప్పుడు `while` లూప్ వాడి 54321 అని రివర్స్ ప్రింట్ చేయండి.",
      sampleInput: "12345",
      sampleOutput: "54321",
      hint: "Extract `n % 10`, build `rev = rev * 10 + digit`, then `n /= 10`.",
    },
    commonMistakes: [
      "Off-by-one bug: writing `i <= n` instead of `i < n` when iterating a 0-indexed array of size `n`.",
      "Forgetting to update the loop variable inside a `while` loop, creating an infinite loop.",
      "Modifying a container's size carelessly while iterating over it.",
    ],
    miniQuiz: [
      {
        id: "cpp7-q1",
        question: "How many times does `for (int i = 0; i < 10; i += 2)` execute?",
        options: ["4", "5", "6", "10"],
        correctIndex: 1,
        explanationEn: "`i` takes values 0, 2, 4, 6, 8 — that is exactly 5 iterations.",
        explanationTe: "`i` విలువలు 0, 2, 4, 6, 8 కాబట్టి మొత్తం 5 సార్లు నడుస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-8",
    lessonNumber: 8,
    slug: "nested-loops",
    title: "Nested Loops",
    category: "Control Flow",
    estimatedMinutes: 25,
    summaryEn: "Master outer/inner loops for star patterns, pairs, subarrays, and 2D grids — and understand O(n²) cost.",
    notesEn: `A **nested loop** places one loop inside another. For each single tick of the outer loop, the inner loop runs completely.

Why nested loops matter in DSA:
- Checking all pairs \`(i, j)\` with \`j > i\`.
- Traversing 2D matrices (\`row\`, \`col\`).
- Writing brute-force solutions before optimizing them to O(n) or O(n log n).

**Watch the iteration count!** If outer runs \`n\` times and inner runs \`n\` times, total steps ≈ \`n²\`. For \`n = 10⁵\`, \`n² = 10¹⁰\`, which will Time Limit Exceed (TLE)!`,
    notesTe: `ఒక లూప్ లోపల ఇంకో లూప్ ఉంటే దానిని **nested loop** అంటారు. బయటి లూప్ ఒక్కసారి తిరిగితే, లోపలి లూప్ పూర్తిగా తిరుగుతుంది.

DSA లో ఇవి ఎందుకు ముఖ్యం?
- అన్ని జతలు \`(i, j)\` చెక్ చేయడానికి.
- 2D మ్యాట్రిక్స్ తిరగడానికి.
- ముందుగా brute force రాయడానికి (తరువాత ఆప్టిమైజ్ చేయవచ్చు).

**జాగ్రత్త:** \`n = 10⁵\` అయితే \`n² = 10¹⁰\` అవుతుంది – అప్పుడు TLE వస్తుంది!`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    for (int row = 1; row <= n; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "* ";
        }
        cout << "\\n";
    }
    return 0;
}`,
    expectedOutput: "* \n* * \n* * * \n* * * * ",
    practiceExercise: {
      title: "Print All Unique Pairs",
      prompt: "Given arr = [1, 2, 3, 4], print every unique pair (i, j) where i < j.",
      promptTe: "arr = [1, 2, 3, 4] నుండి అన్ని ప్రత్యేక జతలు (i < j) ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "(1,2) (1,3) (1,4) (2,3) (2,4) (3,4)",
      hint: "Outer loop `i = 0..n-1`, inner loop `j = i+1..n-1`.",
    },
    commonMistakes: [
      "Reusing the same variable name `i` for both outer and inner loops.",
      "Starting inner loop at `j = 0` when checking unordered pairs (causes duplicates and self-pairs).",
      "Forgetting `cout << '\\n'` after the inner loop ends when printing patterns or grids.",
    ],
    miniQuiz: [
      {
        id: "cpp8-q1",
        question: "How many pairs `(i, j)` with `0 <= i < j < n` exist for `n = 5`?",
        options: ["25", "20", "10", "15"],
        correctIndex: 2,
        explanationEn: "The formula is n*(n-1)/2 = 5*4/2 = 10 pairs.",
        explanationTe: "సూత్రం n*(n-1)/2 = 5*4/2 = 10 జతలు.",
      },
    ],
  },
  {
    id: "cpp-9",
    lessonNumber: 9,
    slug: "functions",
    title: "Functions",
    category: "Core Structures",
    estimatedMinutes: 25,
    summaryEn: "Write clean, reusable helper functions and master pass-by-value vs pass-by-reference (`&`).",
    notesEn: `Functions break big algorithms into clean, testable pieces.

**Pass by Value vs Pass by Reference (HUGE for DSA!):**
- \`void f(vector<int> v)\`: **copies** the whole vector! O(n) extra time & memory, changes don't persist.
- \`void f(vector<int>& v)\`: passes a **reference** — O(1), zero copy, modifications persist!
- \`void f(const vector<int>& v)\`: **read-only reference** — O(1), zero copy, prevents accidental edits!

Always pass \`vector\`, \`string\`, \`map\`, and large structs by \`&\` or \`const &\`.`,
    notesTe: `పెద్ద కోడ్‌ను చిన్న చిన్న భాగాలుగా విడగొట్టి తిరిగి వాడుకోవడానికి **ఫంక్షన్స్** సహాయపడతాయి.

**Pass by Value vs Pass by Reference (\`&\`) – చాలా ముఖ్యం!**
- \`f(vector<int> v)\`: మొత్తం vector కాపీ అవుతుంది (నెమ్మది, ఎక్కువ మెమొరీ).
- \`f(vector<int>& v)\`: అసలు vector పైనే పని చేస్తుంది (O(1) – చాలా ఫాస్ట్).
- \`f(const vector<int>& v)\`: కాపీ కాకుండా కేవలం చదవడానికి మాత్రమే!`,
    codeExample: `#include <iostream>
#include <vector>
using namespace std;

int sumVector(const vector<int>& nums) {
    int total = 0;
    for (int x : nums) total += x;
    return total;
}

void doubleInPlace(vector<int>& nums) {
    for (int& x : nums) x *= 2;
}

int main() {
    vector<int> a = {1, 2, 3, 4};
    cout << "Before: " << sumVector(a) << "\\n";
    doubleInPlace(a);
    cout << "After: " << sumVector(a) << "\\n";
    return 0;
}`,
    expectedOutput: "Before: 10\nAfter: 20",
    practiceExercise: {
      title: "Prime Checker Function",
      prompt: "Write `bool isPrime(int n)` returning true if n is prime, then print primes between 1 and 20.",
      promptTe: "`bool isPrime(int n)` ఫంక్షన్ రాసి 1 నుండి 20 వరకు ఉన్న ప్రైమ్ సంఖ్యలు ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "2 3 5 7 11 13 17 19",
      hint: "Only check divisors `d` while `d * d <= n`.",
    },
    commonMistakes: [
      "Passing a `vector<int>` by value inside recursion — causes massive TLE and Memory Limit Exceeded!",
      "Forgetting a `return` statement on all branches of a non-`void` function.",
      "Using `for (int x : nums) x *= 2;` without `&` — it only modifies the local copy `x`.",
    ],
    miniQuiz: [
      {
        id: "cpp9-q1",
        question: "Which parameter signature avoids copying a vector while protecting it from modification?",
        options: ["vector<int> v", "vector<int>& v", "const vector<int>& v", "int v[]"],
        correctIndex: 2,
        explanationEn: "`const vector<int>& v` passes by reference (zero copy) and prevents edits inside the function.",
        explanationTe: "`const vector<int>& v` కాపీ చేయదు మరియు లోపల మార్చనివ్వదు.",
      },
    ],
  },
];
