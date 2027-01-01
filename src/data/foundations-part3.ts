import type { FoundationLesson } from "@/types/dsa";

export const FOUNDATIONS_PART_3: FoundationLesson[] = [
  {
    id: "cpp-18",
    lessonNumber: 18,
    slug: "stack-stl",
    title: "std::stack",
    category: "STL",
    estimatedMinutes: 20,
    summaryEn: "Last-In, First-Out (LIFO) container essential for parentheses, monotonic stacks, and iterative DFS.",
    notesEn: `\`std::stack<T>\` follows **LIFO (Last-In, First-Out)** — like a stack of plates.
- \`push(x)\`: add to top — **O(1)**.
- \`pop()\`: remove top (returns \`void\`!) — **O(1)**.
- \`top()\`: read top element — **O(1)**.
- \`empty()\`, \`size()\`: **O(1)**.

**Always check \`!st.empty()\` before calling \`st.top()\` or \`st.pop()\`.**`,
    notesTe: `\`stack\` అనేది **LIFO (Last-In, First-Out)** సూత్రం మీద పని చేస్తుంది — ప్లేట్ల దొంతరలా! చివర పెట్టిన ప్లేటే ముందుగా తీస్తాం. \`push\`, \`pop\`, \`top\` అన్నీ **O(1)**. ఎల్లప్పుడూ \`!st.empty()\` చెక్ చేశాకే \`top()\` లేదా \`pop()\` కాల్ చేయండి.`,
    codeExample: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> st;
    st.push(10);
    st.push(20);
    st.push(30);
    while (!st.empty()) {
        cout << st.top() << " ";
        st.pop();
    }
    cout << "\\n";
    return 0;
}`,
    expectedOutput: "30 20 10 ",
    practiceExercise: {
      title: "Reverse String with Stack",
      prompt: "Push all characters of `\"HELLO\"` onto a `stack<char>` and pop them to print `\"OLLEH\"`.",
      promptTe: "`stack<char>` వాడి `\"HELLO\"` ను `\"OLLEH\"` గా రివర్స్ ప్రింట్ చేయండి.",
      sampleInput: "HELLO",
      sampleOutput: "OLLEH",
      hint: "Push in a range loop, then pop while `!st.empty()`.",
    },
    commonMistakes: [
      "Writing `int x = st.pop();` — in C++ STL, `pop()` returns `void`! Read `st.top()` first, then `st.pop()`.",
      "Calling `st.top()` on an empty stack (undefined behavior / crash).",
    ],
    miniQuiz: [
      {
        id: "cpp18-q1",
        question: "What does `st.pop()` return in C++ STL?",
        options: ["The popped element", "bool", "void", "iterator"],
        correctIndex: 2,
        explanationEn: "In C++, `std::stack::pop()` returns `void` for exception safety; call `top()` before `pop()`.",
        explanationTe: "C++ లో `st.pop()` విలువను రిటర్న్ చేయదు (`void`). ముందు `st.top()` తీసుకోవాలి.",
      },
    ],
  },
  {
    id: "cpp-19",
    lessonNumber: 19,
    slug: "queue-stl",
    title: "std::queue",
    category: "STL",
    estimatedMinutes: 20,
    summaryEn: "First-In, First-Out (FIFO) container that powers BFS, level-order traversals, and task scheduling.",
    notesEn: `\`std::queue<T>\` follows **FIFO (First-In, First-Out)** — like a ticket counter line.
- \`push(x)\`: add to back — **O(1)**.
- \`pop()\`: remove from front (returns \`void\`) — **O(1)**.
- \`front()\`: peek first element — **O(1)**.
- \`back()\`: peek last element — **O(1)**.

Need to push/pop from **both** ends? Use \`std::deque<T>\`! Need largest/smallest element first? Use \`std::priority_queue<T>\`!`,
    notesTe: `\`queue\` అనేది **FIFO (First-In, First-Out)** సూత్రం మీద పని చేస్తుంది — క్యూ లైన్ లా! ముందు వచ్చిన వారు ముందు బయటకు వెళ్తారు. BFS మరియు లెవల్-ఆర్డర్ ట్రావర్సల్‌కు ఇది పునాది.`,
    codeExample: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<string> q;
    q.push("First");
    q.push("Second");
    q.push("Third");
    while (!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    cout << "\\n";
    return 0;
}`,
    expectedOutput: "First Second Third ",
    practiceExercise: {
      title: "Simulate Print Queue",
      prompt: "Enqueue tasks 1..4, pop the front task, push it to the back, and print the remaining order.",
      promptTe: "1..4 ని క్యూలో వేసి మొదటి దాన్ని తీసి వెనక వేసి, మిగిలిన ఆర్డర్ ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "2 3 4 1",
      hint: "Save `q.front()`, call `q.pop()`, then `q.push(val)`.",
    },
    commonMistakes: [
      "Calling `q.top()` on a queue — `queue` uses `q.front()`, whereas `stack` and `priority_queue` use `top()`.",
      "Forgetting `!q.empty()` before reading `front()`.",
    ],
    miniQuiz: [
      {
        id: "cpp19-q1",
        question: "Which algorithm fundamentally relies on `std::queue`?",
        options: ["Binary Search", "Depth-First Search", "Breadth-First Search", "Quick Sort"],
        correctIndex: 2,
        explanationEn: "BFS explores nodes level by level using a FIFO queue.",
        explanationTe: "BFS నోడ్‌లను లెవల్ బై లెవల్ చూసేందుకు Queue వాడుతుంది.",
      },
    ],
  },
  {
    id: "cpp-20",
    lessonNumber: 20,
    slug: "map-and-unordered-map",
    title: "map and unordered_map",
    category: "STL",
    estimatedMinutes: 25,
    summaryEn: "Choose between sorted O(log n) `map` and average O(1) `unordered_map` for frequency counting and lookups.",
    notesEn: `Both store key-value pairs (\`{key, value}\`):
- **\`std::map\`:** Self-balancing BST (Red-Black Tree). Keys are **sorted**. Insert/find/erase take **O(log n)**.
- **\`std::unordered_map\`:** Hash table. Keys are **unsorted**. Average **O(1)**, worst case O(n) on heavy hash collisions.

**Tip:** Checking \`if (mp[key])\` **inserts** a default \`0\` if \`key\` wasn't present! Use \`mp.count(key)\` or \`mp.find(key) != mp.end()\` to check existence without inserting.`,
    notesTe: `రెండూ key-value జతలను స్టోర్ చేస్తాయి:
- **\`map\`:** కీలు సార్ట్ అయి ఉంటాయి, సమయం **O(log n)**.
- **\`unordered_map\`:** హాష్ టేబుల్, సగటున **O(1)** (చాలా వేగవంతం!).
- కీ ఉందా అని చూడటానికి \`mp.count(key)\` వాడండి; \`mp[key]\` వాడితే ఆటోమేటిక్‌గా 0 తో కొత్త ఎంట్రీ యాడ్ అవుతుంది!`,
    codeExample: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {2, 3, 2, 5, 3, 2};
    unordered_map<int, int> freq;
    for (int x : nums) freq[x]++;

    cout << "Count of 2: " << freq[2] << "\\n";
    cout << "Is 9 present? " << (freq.count(9) ? "Yes" : "No") << "\\n";
    return 0;
}`,
    expectedOutput: "Count of 2: 3\nIs 9 present? No",
    practiceExercise: {
      title: "First Non-Repeating Character",
      prompt: "Given `\"aabbcddee\"`, find the first character whose frequency is 1 using `unordered_map`.",
      promptTe: "`\"aabbcddee\"` లో కేవలం ఒక్కసారే వచ్చే మొదటి అక్షరాన్ని `unordered_map` తో కనుగొనండి.",
      sampleInput: "aabbcddee",
      sampleOutput: "c",
      hint: "Pass 1: count frequencies. Pass 2: walk the string and return the first char with `freq[c] == 1`.",
    },
    commonMistakes: [
      "Using `mp[key]` just to test existence, accidentally polluting the map with zero values.",
      "Using `pair<int,int>` as a key in `unordered_map` — C++ has no default hash for `pair` (use `map` or custom hash).",
    ],
    miniQuiz: [
      {
        id: "cpp20-q1",
        question: "What is the average lookup complexity of `unordered_map::find()`?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 0,
        explanationEn: "Hash-table lookup takes O(1) on average.",
        explanationTe: "హాష్ టేబుల్ కారణంగా `unordered_map` సగటున O(1) లో పని చేస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-21",
    lessonNumber: 21,
    slug: "set-and-unordered-set",
    title: "set and unordered_set",
    category: "STL",
    estimatedMinutes: 20,
    summaryEn: "Store unique elements for fast duplicate detection, membership checks, and ordered bounds.",
    notesEn: `Sets store **unique** values (duplicates are ignored):
- **\`std::set\`:** Sorted unique elements (BST). **O(log n)** insert/erase/find, plus \`lower_bound(x)\`!
- **\`std::unordered_set\`:** Unsorted unique elements (hash table). Average **O(1)** lookup.
- Need sorted elements *allowing duplicates*? Use \`std::multiset\`.`,
    notesTe: `కేవలం **ప్రత్యేకమైన (unique)** విలువలను దాచడానికి Set వాడతాం:
- **\`set\`:** సార్ట్ చేసిన unique విలువలు, **O(log n)**.
- **\`unordered_set\`:** సార్ట్ అవసరం లేనప్పుడు, **O(1)** వేగం!`,
    codeExample: `#include <iostream>
#include <set>
#include <unordered_set>
using namespace std;

int main() {
    unordered_set<int> seen;
    int arr[] = {4, 2, 7, 2, 9};
    for (int x : arr) {
        if (seen.count(x)) cout << "Duplicate found: " << x << "\\n";
        seen.insert(x);
    }

    set<int> ordered(seen.begin(), seen.end());
    for (int x : ordered) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
    expectedOutput: "Duplicate found: 2\n2 4 7 9 ",
    practiceExercise: {
      title: "Count Distinct Elements",
      prompt: "Given `{1, 1, 2, 3, 2, 4, 4, 5}`, print the count of distinct elements using `unordered_set`.",
      promptTe: "`{1, 1, 2, 3, 2, 4, 4, 5}` లో ఎన్ని ప్రత్యేక సంఖ్యలు ఉన్నాయో ప్రింట్ చేయండి.",
      sampleInput: "(none)",
      sampleOutput: "5",
      hint: "Construct `unordered_set<int> s(v.begin(), v.end());` and print `s.size()`.",
    },
    commonMistakes: [
      "Calling global `lower_bound(s.begin(), s.end(), x)` on a `std::set` (O(n)!) instead of member `s.lower_bound(x)` (O(log n)!).",
      "Assuming `unordered_set` preserves insertion order — it does not!",
    ],
    miniQuiz: [
      {
        id: "cpp21-q1",
        question: "Which container stores sorted elements AND allows duplicate values?",
        options: ["set", "unordered_set", "multiset", "unordered_map"],
        correctIndex: 2,
        explanationEn: "`std::multiset` keeps elements sorted in a balanced BST while allowing duplicates.",
        explanationTe: "`multiset` సార్ట్ చేస్తూనే డూప్లికేట్ విలువలను కూడా అనుమతిస్తుంది.",
      },
    ],
  },
  {
    id: "cpp-22",
    lessonNumber: 22,
    slug: "sorting-stl-functions",
    title: "Sorting STL Functions",
    category: "STL",
    estimatedMinutes: 25,
    summaryEn: "Sort ascending, descending, with custom lambda comparators, and use `lower_bound` / `upper_bound`.",
    notesEn: `C++ \`std::sort\` uses Introsort (Quicksort + Heapsort + Insertion Sort): guaranteed **O(n log n)** worst case!
- Ascending: \`sort(v.begin(), v.end());\`
- Descending: \`sort(v.begin(), v.end(), greater<int>());\`
- Custom comparator: \`sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\`
- **Strict Weak Ordering Rule:** Comparator MUST return \`false\` when \`a == b\` (never use \`<=\` or \`>=\`!).
- Use \`stable_sort\` when equal elements must preserve their original relative order.`,
    notesTe: `C++ లో \`std::sort\` ఎల్లప్పుడూ **O(n log n)** సమయంలో పని చేస్తుంది.
- Descending కోసం \`greater<int>()\` వాడండి.
- కస్టమ్ comparator లో ఎప్పుడూ \`<\` లేదా \`>\` మాత్రమే వాడండి (**\`<=\` వాడితే క్రాష్ అవుతుంది!**).`,
    codeExample: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {3, 1, 4, 1, 5, 9};
    sort(v.begin(), v.end());
    auto lb = lower_bound(v.begin(), v.end(), 4);
    cout << "First >= 4 is at index: " << (lb - v.begin()) << "\\n";

    sort(v.begin(), v.end(), greater<int>());
    cout << "Descending: ";
    for (int x : v) cout << x << " ";
    cout << "\\n";
    return 0;
}`,
    expectedOutput: "First >= 4 is at index: 3\nDescending: 9 5 4 3 1 1 ",
    practiceExercise: {
      title: "Sort Strings by Length",
      prompt: "Sort `{\"banana\", \"fig\", \"apple\", \"kiwi\"}` by length ascending, breaking ties alphabetically.",
      promptTe: "స్ట్రింగ్స్‌ను పొడవు ఆధారంగా ఆరోహణ క్రమంలో సార్ట్ చేయండి (సమానమైతే అక్షర క్రమంలో).",
      sampleInput: "(none)",
      sampleOutput: "fig kiwi apple banana",
      hint: "Lambda: `if (a.size() != b.size()) return a.size() < b.size(); return a < b;`.",
    },
    commonMistakes: [
      "Returning `<=` or `>=` from a custom comparator (violates strict weak ordering and causes runtime crashes!).",
      "Calling `lower_bound` / `upper_bound` on an **unsorted** vector.",
    ],
    miniQuiz: [
      {
        id: "cpp22-q1",
        question: "What is the worst-case time complexity of `std::sort`?",
        options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
        correctIndex: 1,
        explanationEn: "C++ standard guarantees `std::sort` runs in O(n log n) worst-case (using Introsort).",
        explanationTe: "`std::sort` చెత్త పరిస్థితిలో కూడా O(n log n) లోనే పూర్తవుతుంది.",
      },
    ],
  },
  {
    id: "cpp-23",
    lessonNumber: 23,
    slug: "time-complexity",
    title: "Time Complexity",
    category: "Complexity",
    estimatedMinutes: 25,
    summaryEn: "Measure how running time grows with input size `n` instead of unreliable wall-clock seconds.",
    notesEn: `**Time complexity** counts how the number of basic operations scales as input size \`n\` grows.

**Rule of Thumb for ~1 second limit (≈ 10⁸ simple ops):**
- \`n ≤ 20\`: O(2ⁿ) or O(n!) (Recursion / Backtracking)
- \`n ≤ 500\`: O(n³)
- \`n ≤ 5,000\`: O(n²) (Nested loops / 2D DP)
- \`n ≤ 10⁵ – 10⁶\`: O(n log n) or O(n) (Sorting, Two Pointers, Sliding Window, Hashing)
- \`n ≥ 10⁹\`: O(log n) or O(1) (Binary Search, Math / Bit tricks)`,
    notesTe: `ఇన్‌పుట్ పరిమాణం \`n\` పెరిగే కొద్దీ కోడ్ ఎన్ని ఆపరేషన్లు చేస్తుందో కొలిచేదే **Time Complexity**.

**ఇంటర్వ్యూ షార్ట్‌కట్ (1 సెకన్ ≈ 10⁸ ఆపరేషన్లు):**
- \`n ≤ 20\` → O(2ⁿ) (Backtracking)
- \`n ≤ 5,000\` → O(n²)
- \`n ≤ 10⁵\` → O(n log n) లేదా O(n)
- \`n ≥ 10⁹\` → O(log n) లేదా O(1)`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    int n = 16;
    int ops = 0;
    for (int i = n; i > 0; i /= 2) {
        ops++;
    }
    cout << "Logarithmic steps for n=16: " << ops << "\\n";
    return 0;
}`,
    expectedOutput: "Logarithmic steps for n=16: 5",
    practiceExercise: {
      title: "Match Constraint to Complexity",
      prompt: "If a problem says `1 <= n <= 200000`, which time complexities will pass comfortably? Explain why.",
      promptTe: "`1 <= n <= 200000` అని ఇస్తే ఏ టైమ్ కాంప్లెక్సిటీలు పాస్ అవుతాయి? వివరించండి.",
      sampleInput: "n = 2 * 10^5",
      sampleOutput: "O(n) or O(n log n)",
      hint: "Compute `n² = 4×10¹⁰` vs `n log n ≈ 3.5×10⁶`.",
    },
    commonMistakes: [
      "Thinking a loop inside a function always costs O(1) — count every inner work step (like `substr`, `sort`, `vector.erase`).",
      "Adding sequential loops incorrectly: two loops in a row are `O(n) + O(n) = O(n)`, NOT `O(n²)`.",
    ],
    miniQuiz: [
      {
        id: "cpp23-q1",
        question: "What is the time complexity of halving `n` until it reaches 1?",
        options: ["O(1)", "O(log n)", "O(√n)", "O(n)"],
        correctIndex: 1,
        explanationEn: "Dividing by 2 takes log₂(n) steps.",
        explanationTe: "ప్రతి సారి సగానికి తగ్గిస్తే log₂(n) దశలు పడతాయి.",
      },
    ],
  },
  {
    id: "cpp-24",
    lessonNumber: 24,
    slug: "space-complexity",
    title: "Space Complexity",
    category: "Complexity",
    estimatedMinutes: 20,
    summaryEn: "Track auxiliary memory (extra arrays, hash maps, and recursion call stack) separate from input size.",
    notesEn: `**Auxiliary space complexity** measures the **extra memory** your algorithm allocates (excluding the input itself).

Sources of extra space:
- Extra containers: \`vector\`, \`unordered_map\`, \`set\`, 2D DP tables.
- **Recursion Call Stack!** A recursive function of depth \`h\` uses **O(h)** stack space even if you allocate zero arrays!
- In-place algorithms (like reversing with two pointers) use **O(1)** extra space.`,
    notesTe: `మీ అల్గోరిథమ్ అదనంగా తీసుకునే మెమొరీని **Space Complexity** అంటారు. ఇందులో కొత్తగా తయారు చేసిన arrays/maps తో పాటు **రికర్షన్ కాల్ స్టాక్** కూడా లెక్కలోకి వస్తుంది! Two pointers తో in-place గా మార్చడం వల్ల **O(1)** స్పేస్ మాత్రమే వాడతాం.`,
    codeExample: `#include <iostream>
using namespace std;

// O(n) recursion stack space
int sumRecursive(int n) {
    if (n == 0) return 0;
    return n + sumRecursive(n - 1);
}

// O(1) extra space
int sumIterative(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) total += i;
    return total;
}

int main() {
    cout << "Recursive: " << sumRecursive(10) << ", Iterative: " << sumIterative(10) << "\\n";
    return 0;
}`,
    expectedOutput: "Recursive: 55, Iterative: 55",
    practiceExercise: {
      title: "Compare Space Usage",
      prompt: "Identify the auxiliary space of (a) frequency map on array of size n, (b) two-pointer reverse, (c) Fibonacci recursion depth n.",
      promptTe: "(a) ఫ్రీక్వెన్సీ మ్యాప్, (b) టూ-పాయింటర్ రివర్స్, (c) రికర్షన్ లోతు n యొక్క స్పేస్ కాంప్లెక్సిటీ చెప్పండి.",
      sampleInput: "(none)",
      sampleOutput: "(a) O(n), (b) O(1), (c) O(n)",
      hint: "Remember the call stack counts as auxiliary space!",
    },
    commonMistakes: [
      "Saying recursive DFS uses O(1) space — the call stack uses O(depth) space!",
      "Forgetting to count the size of a copy when passing `vector<int>` by value.",
    ],
    miniQuiz: [
      {
        id: "cpp24-q1",
        question: "What is the auxiliary space complexity of standard recursive factorial `fact(n)`?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        correctIndex: 2,
        explanationEn: "`fact(n)` holds `n` active frames on the call stack simultaneously.",
        explanationTe: "కాల్ స్టాక్‌లో ఒకేసారి `n` ఫ్రేమ్స్ ఉంటాయి కాబట్టి O(n) స్పేస్.",
      },
    ],
  },
  {
    id: "cpp-25",
    lessonNumber: 25,
    slug: "big-o-notation",
    title: "Big O Notation",
    category: "Complexity",
    estimatedMinutes: 25,
    summaryEn: "Simplify growth rates by dropping constants and lower-order terms, and rank every major complexity class.",
    notesEn: `**Big O** describes the **upper-bound growth rate** of an algorithm as \`n → ∞\`.

**Golden Simplification Rules:**
1. **Drop constants:** \`O(3n)\` → \`O(n)\`, \`O(500)\` → \`O(1)\`.
2. **Drop lower-order terms:** \`O(n² + 10n + 7)\` → \`O(n²)\`.
3. **Keep different input variables separate:** \`O(n + m)\`, NOT \`O(n)\`!

**Ranking from fastest to slowest:**
\`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)\``,
    notesTe: `\`n\` చాలా పెద్దదైనప్పుడు అల్గోరిథమ్ ఎలా పెరుగుతుందో తెలిపే గణిత రూపమే **Big O నోటేషన్**.
- **స్థిర సంఖ్యలు తీసేయండి:** \`O(5n) → O(n)\`.
- **చిన్న టర్మ్స్ తీసేయండి:** \`O(n² + n) → O(n²)\`.
- వేగం క్రమం: \`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)\`.`,
    codeExample: `#include <iostream>
using namespace std;

int main() {
    cout << "O(1)      - Hash lookup, array index\\n";
    cout << "O(log n)  - Binary search\\n";
    cout << "O(n)      - Single traversal, sliding window\\n";
    cout << "O(n log n)- Sorting, merge sort\\n";
    cout << "O(n^2)    - Nested pairs\\n";
    return 0;
}`,
    expectedOutput: "O(1)      - Hash lookup, array index\nO(log n)  - Binary search\nO(n)      - Single traversal, sliding window\nO(n log n)- Sorting, merge sort\nO(n^2)    - Nested pairs",
    practiceExercise: {
      title: "Simplify Expressions",
      prompt: "Simplify: (a) 4n + 100, (b) 2n² + 50n log n, (c) loop over n then nested loop over m.",
      promptTe: "వీటిని Big O లోకి మార్చండి: (a) 4n + 100, (b) 2n² + 50n log n, (c) n లూప్ తర్వాత m×m లూప్.",
      sampleInput: "(none)",
      sampleOutput: "(a) O(n), (b) O(n²), (c) O(n + m²)",
      hint: "Drop constants and keep independent variables separate.",
    },
    commonMistakes: [
      "Merging two independent inputs `n` and `m` into `O(n²)` instead of `O(n * m)` or `O(n + m)`.",
      "Thinking `O(1)` means 'takes 1 millisecond' — it means constant time independent of `n`.",
    ],
    miniQuiz: [
      {
        id: "cpp25-q1",
        question: "Which Big O expression simplifies `3n² + 12n + 500`?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(3n²)"],
        correctIndex: 2,
        explanationEn: "Drop lower-order terms (`12n + 500`) and leading constant (`3`) → `O(n²)`.",
        explanationTe: "చిన్న టర్మ్స్ మరియు స్థిర సంఖ్య `3` తీసేస్తే `O(n²)` వస్తుంది.",
      },
    ],
  },
];
