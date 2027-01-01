import type { FoundationLesson } from "@/types/dsa";

export const FOUNDATIONS_PART_2: FoundationLesson[] = [
  {
    id: "cpp-10",
    lessonNumber: 10,
    slug: "arrays",
    title: "Arrays",
    category: "Core Structures",
    estimatedMinutes: 25,
    summaryEn: "Store fixed-size contiguous collections with O(1) random access by 0-based index.",
    notesEn: `An **array** stores elements of the same type in **contiguous memory locations**.
- Indexing starts at \`0\` and ends at \`n - 1\`.
- Access and update take **O(1)** time because address = \`base + index * sizeof(type)\`.
- Raw arrays have a fixed size; in modern C++ DSA we prefer \`std::vector\` for dynamic sizing, but understanding raw arrays helps you grasp memory layout and 2D matrices.`,
    notesTe: `**Array** అంటే ఒకే రకమైన డేటాను వరుసగా మెమొరీలో స్టోర్ చేసే కలెక్షన్.
- ఇండెక్స్ \`0\` నుండి \`n - 1\` వరకు ఉంటుంది.
- ఏ ఎలిమెంట్‌నైనా \`arr[i]\` తో **O(1)** సమయంలో యాక్సెస్ చేయవచ్చు.
- DSA లో దీని డైనమిక్ వెర్షన్ అయిన \`vector\` ని ఎక్కువగా వాడతాం.`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int arr[5] = {12, 4, 19, 7, 15};
    int n = 5;
    int maxVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
    }
    cout << "Maximum element: " << maxVal << "\\n";
    return 0;
}`,
    expectedOutput: "Maximum element: 19",
    practiceExercise: {
      title: "Second Largest Element",
      prompt: "Find the second largest distinct element in `{12, 35, 1, 10, 34, 1}` in a single pass.",
      promptTe: "`{12, 35, 1, 10, 34, 1}` లో రెండవ అత్యధిక విలువను ఒకే లూప్‌లో కనుగొనండి.",
      sampleInput: "(none)",
      sampleOutput: "34",
      hint: "Track `first` and `second` variables initialized to `INT_MIN`.",
    },
    commonMistakes: [
      "Accessing `arr[n]` (out of bounds) causes undefined behavior or crashes.",
      "Initializing `maxVal = 0` when all array elements are negative — initialize to `arr[0]` or `INT_MIN`!",
      "Declaring huge arrays like `int arr[10000000]` inside `main()` causes stack overflow.",
    ],
    miniQuiz: [
      {
        id: "cpp10-q1",
        question: "What is the time complexity of reading `arr[k]` in an array of size `n`?",
        options: ["O(1)", "O(log n)", "O(n)", "O(k)"],
        correctIndex: 0,
        explanationEn: "Contiguous memory allows direct address calculation in constant O(1) time.",
        explanationTe: "మెమొరీ వరుసగా ఉండటం వల్ల `arr[k]` ను O(1) సమయంలో పొందవచ్చు.",
      },
    ],
  },
  {
    id: "cpp-11",
    lessonNumber: 11,
    slug: "strings",
    title: "Strings",
    category: "Core Structures",
    estimatedMinutes: 25,
    summaryEn: "Work smoothly with `std::string`, substrings, ASCII math, reversal, and frequency arrays.",
    notesEn: `\`std::string\` is a dynamic sequence of characters with rich built-in methods:
- \`s.size()\` / \`s.length()\`: number of characters.
- \`s.push_back('a')\`, \`s.pop_back()\`: O(1) amortized append/remove.
- \`s.substr(start, len)\`: extracts a substring.
- **ASCII Trick for lowercase letters:** \`s[i] - 'a'\` maps \`'a'..'z'\` to indices \`0..25\`.
- \`s += ch;\` is O(1) amortized; avoid \`s = s + ch;\` inside loops (creates a full copy every time — O(n²)!).`,
    notesTe: `\`std::string\` అంటే అక్షరాల (characters) డైనమిక్ కలెక్షన్.
- \`s.size()\`: పొడవు ఇస్తుంది.
- **ASCII ట్రిక్:** చిన్న అక్షరాల (\`'a'..'z'\`) కోసం \`s[i] - 'a'\` వాడితే \`0..25\` ఇండెక్స్ వస్తుంది.
- లూప్ లోపల \`s = s + ch\` బదులు \`s += ch\` లేదా \`s.push_back(ch)\` వాడండి!`,
    codeExample: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "banana";
    int freq[26] = {0};
    for (char c : s) {
        freq[c - 'a']++;
    }
    cout << "a count: " << freq[0] << ", n count: " << freq['n' - 'a'] << "\\n";
    cout << "substr(1, 3): " << s.substr(1, 3) << "\\n";
    return 0;
}`,
    expectedOutput: "a count: 3, n count: 2\nsubstr(1, 3): ana",
    practiceExercise: {
      title: "Check Palindrome String",
      prompt: "Check whether a lowercase string reads the same forward and backward without creating a reversed copy.",
      promptTe: "కొత్త స్ట్రింగ్ తయారు చేయకుండా ఇచ్చిన స్ట్రింగ్ పాలీండ్రోమా కాదా అని చెక్ చేయండి.",
      sampleInput: "racecar",
      sampleOutput: "Palindrome",
      hint: "Compare `s[left]` and `s[right]` while moving inward.",
    },
    commonMistakes: [
      "Writing `s = s + c` inside a loop of size `n`, turning O(n) into O(n²).",
      "Forgetting the second argument of `substr(start, length)` is **length**, NOT end index!",
      "Indexing `freq[c - 'a']` on uppercase letters or spaces (negative index crash).",
    ],
    miniQuiz: [
      {
        id: "cpp11-q1",
        question: "What does `string(\"abcdef\").substr(2, 3)` return?",
        options: ["\"cd\"", "\"cde\"", "\"cdef\"", "\"bc\""],
        correctIndex: 1,
        explanationEn: "Starting at index 2 (`'c'`) with length 3 yields `\"cde\"`.",
        explanationTe: "ఇండెక్స్ 2 (`'c'`) నుండి 3 అక్షరాలు తీసుకుంటే `\"cde\"` వస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-12",
    lessonNumber: 12,
    slug: "pointers-and-references",
    title: "Pointers and References",
    category: "Core Structures",
    estimatedMinutes: 30,
    summaryEn: "Demystify memory addresses (`&`), dereferencing (`*`), `nullptr`, and references for Linked Lists & Trees.",
    notesEn: `Every variable lives at a memory address.
- **Pointer (\`int* p = &x;\`):** Stores the **address** of \`x\`. Use \`*p\` to read/modify the value at that address. Can be \`nullptr\` and can be reassigned.
- **Reference (\`int& r = x;\`):** An **alias** (another name) for \`x\`. Cannot be null and cannot be rebound.
- In Linked Lists & Trees, nodes store pointers like \`ListNode* next;\` and \`TreeNode* left, *right;\`. Always check \`if (node != nullptr)\` before accessing \`node->val\`!`,
    notesTe: `ప్రతి వేరియబుల్ మెమొరీలో ఒక అడ్రస్‌లో ఉంటుంది.
- **Pointer (\`int* p = &x;\`):** వేరియబుల్ యొక్క అడ్రస్‌ను స్టోర్ చేస్తుంది. \`*p\` ద్వారా ఆ విలువను యాక్సెస్ చేస్తాము.
- **Reference (\`int& r = x;\`):** అదే వేరియబుల్‌కు ఇంకో పేరు లాంటిది.
- **Linked List & Trees** లో \`node->next\` వాడే ముందు \`node != nullptr\` అని తప్పనిసరిగా చెక్ చేయాలి!`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int x = 42;
    int* ptr = &x;
    int& ref = x;

    *ptr = 50;
    ref += 5;

    cout << "x: " << x << ", *ptr: " << *ptr << ", ref: " << ref << "\\n";
    return 0;
}`,
    expectedOutput: "x: 55, *ptr: 55, ref: 55",
    practiceExercise: {
      title: "Swap Two Numbers Using Pointers",
      prompt: "Write `void swapPtr(int* a, int* b)` that swaps two integers using pointers.",
      promptTe: "పాయింటర్స్ ఉపయోగించి రెండు సంఖ్యలను మార్చే `swapPtr(int* a, int* b)` ఫంక్షన్ రాయండి.",
      sampleInput: "3 9",
      sampleOutput: "9 3",
      hint: "Save `int temp = *a; *a = *b; *b = temp;`.",
    },
    commonMistakes: [
      "Dereferencing a `nullptr` causes a Segmentation Fault (SIGSEGV).",
      "Returning a pointer or reference to a local stack variable that gets destroyed when the function exits.",
      "Confusing `node->val` (for pointers) with `node.val` (for objects/references).",
    ],
    miniQuiz: [
      {
        id: "cpp12-q1",
        question: "What happens if you access `head->val` when `head == nullptr`?",
        options: ["Returns 0", "Returns -1", "Undefined behavior / Segmentation Fault", "Creates a new node"],
        correctIndex: 2,
        explanationEn: "Dereferencing a null pointer accesses invalid memory and typically crashes with SIGSEGV.",
        explanationTe: "`nullptr` ని యాక్సెస్ చేస్తే Segmentation Fault (క్రాష్) వస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-13",
    lessonNumber: 13,
    slug: "structures",
    title: "Structures (struct)",
    category: "Core Structures",
    estimatedMinutes: 20,
    summaryEn: "Group related fields together using `struct` — the exact blueprint behind LeetCode `ListNode` and `TreeNode`.",
    notesEn: `A \`struct\` groups multiple variables of different types under one custom type. Members are **public by default**.

In DSA interviews, you constantly see:
\`\`\`cpp
struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};
\`\`\``,
    notesTe: `వేర్వేరు రకాల డేటాను ఒకే గ్రూప్‌గా మార్చడానికి \`struct\` వాడతాం. ఇందులోని సభ్యులు డిఫాల్ట్‌గా **public** గా ఉంటాయి. Linked List లోని \`ListNode\`, Tree లోని \`TreeNode\` ఇదే పద్ధతిలో రాస్తారు.`,
    codeExample: `#include <iostream>
using namespace std;

struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

int main() {
    ListNode a(10), b(20);
    a.next = &b;
    cout << a.val << " -> " << a.next->val << "\\n";
    return 0;
}`,
    expectedOutput: "10 -> 20",
    practiceExercise: {
      title: "Student Struct",
      prompt: "Define a `struct Point { int x, y; };` and compute the Manhattan distance between two points.",
      promptTe: "`struct Point { int x, y; };` తయారు చేసి రెండు బిందువుల మధ్య Manhattan distance కనుగొనండి.",
      sampleInput: "(1,2) and (4,6)",
      sampleOutput: "7",
      hint: "Manhattan distance = `abs(a.x - b.x) + abs(a.y - b.y)`.",
    },
    commonMistakes: [
      "Forgetting the semicolon `;` after the closing brace `}` of a struct definition.",
      "Allocating nodes with `new` without initializing `next = nullptr`.",
    ],
    miniQuiz: [
      {
        id: "cpp13-q1",
        question: "What is the default access specifier for members of a C++ `struct`?",
        options: ["private", "protected", "public", "static"],
        correctIndex: 2,
        explanationEn: "In C++, `struct` members default to `public`, while `class` members default to `private`.",
        explanationTe: "C++ లో `struct` సభ్యులు డిఫాల్ట్‌గా `public` గా ఉంటాయి.",
      },
    ],
  },
  {
    id: "cpp-14",
    lessonNumber: 14,
    slug: "classes-and-objects",
    title: "Classes and Objects",
    category: "OOP",
    estimatedMinutes: 25,
    summaryEn: "Write LeetCode-style `class Solution`, encapsulate state, and use constructors cleanly.",
    notesEn: `A \`class\` bundles data and methods together. Unlike \`struct\`, members are **private by default**, encouraging encapsulation.

You'll use classes constantly for:
- Writing LeetCode solutions (\`class Solution { public: ... };\`).
- Custom data structures (MinStack, LRUCache, Trie, Disjoint Set Union).`,
    notesTe: `డేటా మరియు ఫంక్షన్స్‌ను ఒకేచోట కలిపి ఉంచడానికి \`class\` వాడతాం. ఇందులో సభ్యులు డిఫాల్ట్‌గా **private** గా ఉంటాయి. LeetCode లో ప్రతి సమస్యను \`class Solution\` లో రాస్తాము.`,
    codeExample: `#include <iostream>
using namespace std;

class Counter {
private:
    int count;
public:
    Counter(int start = 0) : count(start) {}
    void increment() { count++; }
    int get() const { return count; }
};

int main() {
    Counter c(10);
    c.increment();
    c.increment();
    cout << "Count: " << c.get() << "\\n";
    return 0;
}`,
    expectedOutput: "Count: 12",
    practiceExercise: {
      title: "Simple BankAccount Class",
      prompt: "Create a `Rectangle` class with `width`, `height`, `area()`, and `perimeter()` methods.",
      promptTe: "`Rectangle` క్లాస్ తయారు చేసి `area()` మరియు `perimeter()` మెథడ్స్ రాయండి.",
      sampleInput: "width=5, height=3",
      sampleOutput: "Area: 15, Perimeter: 16",
      hint: "Keep width/height private and initialize them in the constructor.",
    },
    commonMistakes: [
      "Forgetting `public:` inside `class Solution`, making methods inaccessible.",
      "Writing `Counter c();` (most vexing parse — declares a function instead of an object!). Write `Counter c;` or `Counter c{};`.",
    ],
    miniQuiz: [
      {
        id: "cpp14-q1",
        question: "What is the main difference between `struct` and `class` in C++?",
        options: ["struct cannot have functions", "Default member access (public vs private)", "class cannot use pointers", "struct is faster"],
        correctIndex: 1,
        explanationEn: "The only language difference is default access/inheritance: `public` for `struct`, `private` for `class`.",
        explanationTe: "ప్రధాన తేడా డిఫాల్ట్ యాక్సెస్ మాత్రమే: `struct` లో `public`, `class` లో `private`.",
      },
    ],
  },
  {
    id: "cpp-15",
    lessonNumber: 15,
    slug: "stl-introduction",
    title: "STL Introduction",
    category: "STL",
    estimatedMinutes: 20,
    summaryEn: "Meet the 4 pillars of C++ STL: Containers, Iterators, Algorithms, and Functors.",
    notesEn: `The **Standard Template Library (STL)** is your superpower in DSA interviews. It has 4 components:
1. **Containers:** \`vector\`, \`array\`, \`string\`, \`stack\`, \`queue\`, \`deque\`, \`priority_queue\`, \`set\`, \`unordered_set\`, \`map\`, \`unordered_map\`.
2. **Iterators:** Pointer-like objects (\`begin()\`, \`end()\`) that walk containers.
3. **Algorithms:** \`sort\`, \`reverse\`, \`binary_search\`, \`lower_bound\`, \`upper_bound\`, \`max_element\`, \`accumulate\`.
4. **Functors / Lambdas:** Custom comparators like \`[](int a, int b) { return a > b; }\`.`,
    notesTe: `**STL (Standard Template Library)** మనకు DSA ఇంటర్వ్యూలలో పెద్ద శక్తి. ఇందులో 4 ముఖ్య భాగాలు ఉన్నాయి: Containers (డేటా దాచడానికి), Iterators (తిరగడానికి), Algorithms (\`sort\`, \`reverse\` మొదలైనవి), మరియు Comparators/Lambdas.`,
    codeExample: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
using namespace std;

int main() {
    vector<int> v = {5, 2, 8, 1};
    sort(v.begin(), v.end());
    int total = accumulate(v.begin(), v.end(), 0);
    cout << "Min: " << v.front() << ", Max: " << v.back() << ", Sum: " << total << "\\n";
    return 0;
}`,
    expectedOutput: "Min: 1, Max: 8, Sum: 16",
    practiceExercise: {
      title: "Use STL Algorithms",
      prompt: "Given `{4, 9, 2, 7}`, print the max element, min element, and reversed vector using STL.",
      promptTe: "`{4, 9, 2, 7}` లో max, min మరియు రివర్స్ చేసిన వెక్టర్‌ను STL ఫంక్షన్లతో ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "Max: 9, Min: 2, Reversed: 7 2 9 4",
      hint: "Include `<algorithm>` and use `*max_element`, `*min_element`, and `reverse`.",
    },
    commonMistakes: [
      "Thinking `v.end()` points to the last element — it points **one past** the last element!",
      "Forgetting `#include <algorithm>` or `#include <numeric>`.",
    ],
    miniQuiz: [
      {
        id: "cpp15-q1",
        question: "What does `v.end()` point to?",
        options: ["The last element", "One position past the last element", "The first element", "nullptr"],
        correctIndex: 1,
        explanationEn: "STL ranges are half-open `[begin(), end())`, so `end()` is a past-the-end sentinel iterator.",
        explanationTe: "`v.end()` చివరి ఎలిమెంట్ తర్వాత స్థానాన్ని సూచిస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-16",
    lessonNumber: 16,
    slug: "vector",
    title: "std::vector",
    category: "STL",
    estimatedMinutes: 25,
    summaryEn: "Master dynamic arrays, amortized O(1) push_back, 2D vectors, and capacity management.",
    notesEn: `\`std::vector<T>\` is the #1 most used container in C++ DSA.
- \`push_back(x)\`: amortized **O(1)** (doubles capacity when full).
- \`pop_back()\`: **O(1)**.
- \`v[i]\`: **O(1)** random access.
- \`v.insert(it, x)\` / \`v.erase(it)\`: **O(n)** (shifts elements!).
- **2D Vector:** \`vector<vector<int>> grid(rows, vector<int>(cols, 0));\`.`,
    notesTe: `C++ DSA లో అత్యధికంగా వాడే కంటైనర్ \`std::vector\`. ఇది పరిమాణం ఆటోమేటిక్‌గా పెరిగే డైనమిక్ array.
- \`push_back(x)\` & \`pop_back()\`: **O(1)**.
- \`v[i]\`: **O(1)**.
- మధ్యలో \`insert/erase\` చేస్తే మిగతా ఎలిమెంట్స్ జరుపుతుంది కాబట్టి **O(n)** పడుతుంది.`,
    codeExample: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);
    v.pop_back();

    vector<vector<int>> grid(2, vector<int>(3, 1));
    cout << "v size: " << v.size() << ", back: " << v.back() << "\\n";
    cout << "grid dims: " << grid.size() << "x" << grid[0].size() << "\\n";
    return 0;
}`,
    expectedOutput: "v size: 2, back: 20\ngrid dims: 2x3",
    practiceExercise: {
      title: "Filter Even Numbers",
      prompt: "Given `{3, 8, 5, 12, 7, 4}`, build a new vector containing only even numbers and print it.",
      promptTe: "`{3, 8, 5, 12, 7, 4}` లో సరి సంఖ్యలను మాత్రమే కొత్త vector లో వేసి ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "8 12 4",
      hint: "Loop and call `evens.push_back(x)` when `x % 2 == 0`.",
    },
    commonMistakes: [
      "Calling `v.size() - 1` when `v` is empty! `size()` is **unsigned** (`size_t`), so `0 - 1` wraps around to a huge number (~1.8×10¹⁹)!",
      "Indexing `v[0] = 5` on an empty vector without calling `resize()` or `push_back()` first.",
    ],
    miniQuiz: [
      {
        id: "cpp16-q1",
        question: "Why can `for (int i = 0; i < v.size() - 1; i++)` crash when `v` is empty?",
        options: ["v.size() is unsigned and underflows to a huge value", "Vectors cannot be empty", "i++ overflows", "Compiler error"],
        correctIndex: 0,
        explanationEn: "Because `size_t` is unsigned, `0u - 1u` wraps to `SIZE_MAX`, causing out-of-bounds access.",
        explanationTe: "`v.size()` అనేది unsigned కాబట్టి ఖాళీ వెక్టర్‌పై `0 - 1` చాలా పెద్ద సంఖ్యగా మారుతుంది.",
      },
    ],
  },
  {
    id: "cpp-17",
    lessonNumber: 17,
    slug: "pair",
    title: "std::pair",
    category: "STL",
    estimatedMinutes: 15,
    summaryEn: "Bundle two related values together (coordinates, value+index, graph edge+weight) cleanly.",
    notesEn: `\`std::pair<A, B>\` stores two values accessed as \`.first\` and \`.second\`.
- Comparisons (\`<\`, \`==\`) are **lexicographical**: compares \`.first\` first, then \`.second\` on ties!
- Ideal for grid BFS \`pair<int, int>\`, sorting values while keeping original indices \`{val, idx}\`, and weighted graph edges.`,
    notesTe: `రెండు విలువలను ఒకే యూనిట్‌గా జత చేయడానికి \`pair<A, B>\` వాడతాం (\`.first\`, \`.second\`). గ్రిడ్ కోఆర్డినేట్లు \`(row, col)\`, విలువ+ఇండెక్స్ \`(val, idx)\`, మరియు గ్రాఫ్ అంచుల కోసం చాలా ఉపయోగపడుతుంది.`,
    codeExample: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<pair<int, string>> players = {{40, "Anil"}, {90, "Ravi"}, {40, "Bala"}};
    sort(players.begin(), players.end());
    for (const auto& [score, name] : players) {
        cout << name << ": " << score << "\\n";
    }
    return 0;
}`,
    expectedOutput: "Anil: 40\nBala: 40\nRavi: 90",
    practiceExercise: {
      title: "Sort With Original Index",
      prompt: "Given `{30, 10, 20}`, sort the values while remembering each element's original index.",
      promptTe: "`{30, 10, 20}` ను సార్ట్ చేస్తూ ప్రతి ఎలిమెంట్ యొక్క అసలు ఇండెక్స్‌ను కూడా ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "(10, idx 1) (20, idx 2) (30, idx 0)",
      hint: "Store `{nums[i], i}` in `vector<pair<int,int>>` and call `sort`.",
    },
    commonMistakes: [
      "Remembering `pair` needs `<utility>` (though `<iostream>` or `<vector>` often includes it transitively).",
      "Forgetting that default `sort` orders by `.first` ascending, then `.second` ascending.",
    ],
    miniQuiz: [
      {
        id: "cpp17-q1",
        question: "Which pair comes first after ascending `sort`?",
        options: ["{2, 9}", "{2, 3}", "{3, 0}", "{5, 1}"],
        correctIndex: 1,
        explanationEn: "When `.first` ties (both 2), `pair` compares `.second`, so `{2, 3} < {2, 9}`.",
        explanationTe: "`.first` సమానంగా ఉంటే `.second` తో పోలుస్తుంది కాబట్టి `{2, 3}` ముందు వస్తుంది.",
      },
    ],
  },
];
