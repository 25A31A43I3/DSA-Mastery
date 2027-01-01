import type { DsaPattern } from "@/types/dsa";

export const PATTERNS_BATCH_3: DsaPattern[] = [
  {
    id: "pat-9",
    patternNumber: 9,
    slug: "stack",
    title: "Stack",
    difficulty: "Intermediate",
    estimatedMinutes: 135,
    isComplete: true,
    definitionEn:
      "A Stack is a Last-In, First-Out (LIFO) linear data structure where insertion (`push`) and removal (`pop`) happen exclusively at the top. A Monotonic Stack keeps elements strictly increasing or decreasing to solve 'next greater / previous smaller' queries in O(n) time.",
    definitionTe:
      "Stack అనేది **LIFO (Last-In, First-Out)** డేటా స్ట్రక్చర్ — ప్లేట్ల దొంతరలా చివరిలో పెట్టినదే ముందుగా బయటకు వస్తుంది. మోనోటోనిక్ స్టాక్‌తో 'తదుపరి పెద్ద సంఖ్య' (Next Greater Element) లాంటి ప్రశ్నలను **O(n)** లో సాల్వ్ చేయవచ్చు!",
    coreIdea: "Remember unresolved items until the matching closing token or greater/smaller neighbor arrives.",
    specialFeatures: {
      characteristics: ["O(1) push, pop, and top.", "Monotonic stack resolves each index at most once → O(n) amortized.", "Naturally models nesting, undo history, and recursion."],
      whatMakesItDifferent: "Unlike a Queue (FIFO), Stack always processes the *most recently seen* unresolved element first.",
      strengths: ["Turns O(n²) next-greater/histogram problems into O(n).", "Effortless bracket matching & expression evaluation."],
      limitations: ["No random access to middle elements."],
    },
    uses: {
      realWorld: ["Undo/Redo editors", "Browser back button", "Function call stack", "HTML/JSON bracket validation"],
      algorithmic: ["Valid parentheses", "Next Greater Element", "Daily Temperatures", "Largest Rectangle in Histogram"],
      scenarios: ["Nested structures, matching pairs, nearest greater/smaller element to left/right."],
    },
    problemClues: {
      keywords: ["valid parentheses / brackets", "next greater / smaller", "previous smaller", "undo / backspace", "monotonic", "nested expressions"],
      questionStructures: ["Match opening/closing symbols", "For every index, find the nearest taller/smaller neighbor"],
    },
    whenToUse: {
      usefulConditions: ["Most-recent unmatched element must be resolved first.", "Finding nearest larger/smaller elements on left or right."],
      notAppropriate: ["Shortest path / level-order traversal (use Queue/BFS)."],
      constraintHints: ["n up to 10⁵ asking for 'next greater element' → Monotonic Stack!"],
    },
    howToUse: {
      steps: [
        "Decide what to store on the stack (characters, values, OR **indices** — indices are almost always better for monotonic stacks!).",
        "Iterate left-to-right (or right-to-left).",
        "Pop while the stack top is resolved by the current element.",
        "Push current element/index onto the stack.",
      ],
      cppTemplate: `// Next Greater Element using Monotonic Decreasing Stack of indices
vector<int> ans(n, -1);
stack<int> st;
for (int i = 0; i < n; i++) {
    while (!st.empty() && nums[i] > nums[st.top()]) {
        ans[st.top()] = nums[i];
        st.pop();
    }
    st.push(i);
}`,
      pointerMovementNote: "Each index is pushed exactly once and popped at most once → total O(n) operations.",
      visualSteps: ["Push index 0", "See taller element → pop shorter tops and record answer", "Push current index"],
    },
    comparisons: [
      {
        otherPattern: "Queue",
        whenThisIsBetter: "LIFO order, nested matching, backtracking/DFS.",
        whenOtherIsBetter: "FIFO order, scheduling, shortest-path BFS.",
        keyDifference: "Stack pops newest; Queue pops oldest.",
      },
    ],
    subtopics: [
      {
        slug: "stack-fundamentals",
        title: "Stack Fundamentals",
        explanationEn: "LIFO operations `push`, `pop` (returns void in C++!), `top`, `empty`, `size` — all O(1).",
        explanationTe: "C++ లో `st.pop()` విలువను రిటర్న్ చేయదు — ముందు `st.top()` చదివాకే `st.pop()` చేయాలి.",
        codeExample: `stack<int> st;
st.push(5);
int x = st.top(); st.pop();`,
        keyTakeaway: "Always guard `top()` and `pop()` with `!st.empty()`.",
      },
      {
        slug: "balanced-parentheses",
        title: "Balanced Parentheses",
        explanationEn: "Push opening brackets; on closing bracket verify top matches and pop. At end, stack MUST be empty.",
        explanationTe: "ఓపెన్ బ్రాకెట్ వస్తే push చేయండి; క్లోజ్ వస్తే పైదానితో జతవుతుందా చూసి pop చేయండి.",
        codeExample: `if (c == ')') {
    if (st.empty() || st.top() != '(') return false;
    st.pop();
}`,
        keyTakeaway: "Empty stack at the end ensures no unclosed opening brackets remain.",
      },
      {
        slug: "monotonic-increasing-stack",
        title: "Monotonic Increasing Stack",
        explanationEn: "Bottom-to-top strictly/weakly increasing. Pops whenever a smaller element arrives → finds Previous/Next Smaller!",
        explanationTe: "అడుగు నుండి పైకి పెరిగే క్రమంలో స్టాక్ ఉంచితే చిన్న ఎలిమెంట్ వచ్చినప్పుడు Previous/Next Smaller దొరుకుతుంది.",
        codeExample: `while (!st.empty() && a[st.top()] >= a[i]) st.pop();`,
        keyTakeaway: "Essential for Largest Rectangle in Histogram.",
      },
      {
        slug: "monotonic-decreasing-stack",
        title: "Monotonic Decreasing Stack",
        explanationEn: "Bottom-to-top decreasing. Pops whenever a larger element arrives → finds Next Greater!",
        explanationTe: "తగ్గే క్రమంలో స్టాక్ ఉంచితే పెద్ద ఎలిమెంట్ వచ్చినప్పుడు Next Greater వెంటనే దొరుకుతుంది.",
        codeExample: `while (!st.empty() && a[st.top()] < a[i]) { ans[st.top()] = a[i]; st.pop(); }`,
        keyTakeaway: "Classic for Daily Temperatures & Stock Span.",
      },
      {
        slug: "next-greater-element",
        title: "Next Greater Element",
        explanationEn: "Store waiting indices on the stack; as soon as a bigger value shows up, resolve every smaller waiting index.",
        explanationTe: "స్టాక్‌లో ఇండెక్స్‌లు దాచి, పెద్ద విలువ కనిపించిన వెంటనే జవాబులు అప్‌డేట్ చేస్తాము.",
        codeExample: `while (!st.empty() && a[i] > a[st.top()]) { res[st.top()] = a[i]; st.pop(); }`,
        keyTakeaway: "Use `-1` default for elements with no greater neighbor.",
      },
      {
        slug: "previous-smaller-element",
        title: "Previous Smaller Element",
        explanationEn: "Sweep left-to-right popping `>= a[i]`; whatever remains on top is the nearest smaller to the left!",
        explanationTe: "`>= a[i]` ఉన్న వాటిని తీసేస్తే పైన మిగిలిందే ఎడమవైపు ఉన్న దగ్గరి చిన్న సంఖ్య.",
        codeExample: `while (!st.empty() && st.top() >= x) st.pop();
int prevSmaller = st.empty() ? -1 : st.top();
st.push(x);`,
        keyTakeaway: "Single pass O(n) solution.",
      },
      {
        slug: "expression-problems",
        title: "Expression Problems",
        explanationEn: "Evaluate Reverse Polish Notation (postfix) by pushing numbers and applying operators to top two popped operands.",
        explanationTe: "Postfix ఎక్స్‌ప్రెషన్‌లో సంఖ్యలను స్టాక్‌లో వేసి ఆపరేటర్ వచ్చినప్పుడు పై రెండు విలువలకు లెక్కిస్తాము.",
        codeExample: `int b = st.top(); st.pop();
int a = st.top(); st.pop();
st.push(a - b); // watch operand order!`,
        keyTakeaway: "First popped is the RIGHT operand (`b`), second popped is LEFT (`a`)!",
      },
    ],
    easyExamples: [
      {
        title: "Cancel Adjacent Matching Characters",
        problemStatement: "Given a string, repeatedly remove any adjacent pair of identical characters using a stack (treat string like a stack).",
        input: "s = \"abbaca\"",
        output: "\"ca\"",
        explanation: "Remove `bb` → `aaca`, then remove `aa` → `ca`.",
        teluguExplanation: "ప్రతి అక్షరాన్ని స్టాక్‌లో వేసే ముందు పైన అదే అక్షరం ఉంటే దాన్ని తీసేస్తాం (pop). మిగిలిందే జవాబు!",
        approach: "Use a `string st` as a character stack; pop if `st.back() == c`, else push `c`.",
        cppCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "abbaca", st;
    for (char c : s) {
        if (!st.empty() && st.back() == c) st.pop_back();
        else st.push_back(c);
    }
    cout << st << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "c='a': push → \"a\"",
          "c='b': push → \"ab\"",
          "c='b': matches top 'b' → pop → \"a\"",
          "c='a': matches top 'a' → pop → \"\"",
          "c='c': push → \"c\"",
          "c='a': push → \"ca\"",
        ],
        dryRunColumns: ["char", "stack before", "action", "stack after"],
        dryRunRows: [
          { step: 1, state: { char: "a", "stack before": "\"\"", action: "push", "stack after": "\"a\"" }, action: "Different" },
          { step: 2, state: { char: "b", "stack before": "\"a\"", action: "push", "stack after": "\"ab\"" }, action: "Different" },
          { step: 3, state: { char: "b", "stack before": "\"ab\"", action: "pop", "stack after": "\"a\"" }, action: "Match!" },
          { step: 4, state: { char: "a", "stack before": "\"a\"", action: "pop", "stack after": "\"\"" }, action: "Match!" },
          { step: 5, state: { char: "c", "stack before": "\"\"", action: "push", "stack after": "\"c\"" }, action: "Different" },
          { step: 6, state: { char: "a", "stack before": "\"c\"", action: "push", "stack after": "\"ca\"" }, action: "Different" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(n).",
      },
      {
        title: "Previous Smaller Element for Each Number",
        problemStatement: "For each element in `arr`, output the nearest element strictly smaller to its left, or `-1` if none exists.",
        input: "arr = [4, 5, 2, 10, 8]",
        output: "[-1, 4, -1, 2, 2]",
        explanation: "4 has none; 5 sees 4; 2 pops 5 & 4 → none; 10 sees 2; 8 pops 10 → sees 2.",
        teluguExplanation: "ప్రస్తుత విలువ కంటే పెద్ద లేదా సమాన విలువలను స్టాక్ నుండి తీసేస్తే, పైన మిగిలిందే ఎడమ వైపు దగ్గరి చిన్న విలువ!",
        approach: "Maintain a monotonic increasing stack of values.",
        cppCode: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    vector<int> arr = {4, 5, 2, 10, 8};
    stack<int> st;
    for (int x : arr) {
        while (!st.empty() && st.top() >= x) st.pop();
        cout << (st.empty() ? -1 : st.top()) << " ";
        st.push(x);
    }
    cout << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "x=4: stack empty → output -1, push 4 ([4])",
          "x=5: top 4 < 5 → output 4, push 5 ([4,5])",
          "x=2: pop 5, pop 4 → empty → output -1, push 2 ([2])",
          "x=10: top 2 < 10 → output 2, push 10 ([2,10])",
          "x=8: pop 10 → top 2 < 8 → output 2, push 8 ([2,8])",
        ],
        dryRunColumns: ["x", "popped", "output", "stack after"],
        dryRunRows: [
          { step: 1, state: { x: 4, popped: "-", output: -1, "stack after": "[4]" }, action: "Push 4" },
          { step: 2, state: { x: 5, popped: "-", output: 4, "stack after": "[4,5]" }, action: "Push 5" },
          { step: 3, state: { x: 2, popped: "5,4", output: -1, "stack after": "[2]" }, action: "Push 2" },
          { step: 4, state: { x: 10, popped: "-", output: 2, "stack after": "[2,10]" }, action: "Push 10" },
          { step: 5, state: { x: 8, popped: "10", output: 2, "stack after": "[2,8]" }, action: "Push 8" },
        ],
        timeComplexity: "O(n) amortized.",
        spaceComplexity: "O(n).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) for monotonic stack and matching scans (each element pushed & popped at most once).",
      spaceSummary: "O(n) worst-case when all elements remain on the stack.",
      examples: [
        { caseName: "Bracket matching", time: "O(n)", space: "O(n)", reason: "One push/pop per char." },
        { caseName: "Next Greater Element", time: "O(n)", space: "O(n)", reason: "Amortized single push/pop per index." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting `!st.empty()` before `st.top()` / `st.pop()`.", fix: "Always guard stack reads inside `while (!st.empty() && ...)`." },
      { mistake: "Popping operands in the wrong order for subtraction/division in postfix evaluation.", fix: "Pop `right` first, then `left`." },
    ],
    interviewTips: ["Using `vector` or `string` as a stack in C++ is slightly faster than `std::stack` and lets you iterate bottom-to-top!"],
    quickRevision: {
      summary: "LIFO for nested matching and monotonic stacks (`O(n)` next greater / previous smaller). Guard every `top()` with `!st.empty()`.",
      summaryTe: "LIFO అవసరమైనప్పుడు మరియు 'next greater / previous smaller' ప్రశ్నలకు మోనోటోనిక్ స్టాక్ వాడండి.",
      flashcards: [
        { front: "Why is a monotonic stack O(n) despite a `while` inside a `for`?", backEn: "Each element is pushed once and popped at most once across the entire loop → at most 2n ops.", backTe: "ప్రతి ఎలిమెంట్ ఒక్కసారే push మరియు ఒక్కసారే pop అవుతుంది కాబట్టి మొత్తం O(n)." },
      ],
    },
    teachingScript:
      "Whenever you find yourself scanning left-to-right asking 'wait until something taller shows up', put those waiting indices onto a stack!",
  },
  {
    id: "pat-10",
    patternNumber: 10,
    slug: "queue",
    title: "Queue",
    difficulty: "Intermediate",
    estimatedMinutes: 120,
    isComplete: true,
    definitionEn:
      "A Queue is a First-In, First-Out (FIFO) structure where elements enter at the back (`push`) and leave from the front (`pop`). Variants include Deque (double-ended), Circular Queue, Monotonic Queue, and Priority Queue (heap).",
    definitionTe:
      "Queue అనేది **FIFO (First-In, First-Out)** డేటా స్ట్రక్చర్ — టికెట్ క్యూలో ముందు వచ్చిన వారు ముందు బయటకు వెళ్తారు. ఇందులో Deque, Circular Queue, Monotonic Queue మరియు Priority Queue ముఖ్యమైన రకాలు.",
    coreIdea: "Process tasks, events, and graph nodes strictly in arrival order (or priority order with heaps).",
    specialFeatures: {
      characteristics: ["O(1) enqueue/dequeue at opposite ends.", "Deque supports O(1) push/pop at BOTH front and back.", "Priority Queue extracts max/min in O(log n)."],
      whatMakesItDifferent: "Fair FIFO ordering guarantees level-by-level exploration in BFS (finding shortest unweighted paths).",
      strengths: ["Ideal for sliding-window maximum (monotonic deque) and BFS.", "O(1) end operations."],
      limitations: ["No direct index lookup in `std::queue` (use `std::deque` if needed)."],
    },
    uses: {
      realWorld: ["Printer & CPU task scheduling", "Kafka / message queues", "Rate-limiting time windows"],
      algorithmic: ["BFS level traversal", "Sliding Window Maximum (monotonic deque)", "Top-K / Dijkstra (`priority_queue`)"],
      scenarios: ["Order-of-arrival simulation, recent-k-ms event tracking, sliding window extrema."],
    },
    problemClues: {
      keywords: ["FIFO / first come first served", "recent requests in last t ms", "sliding window maximum", "level by level", "top k / smallest next"],
      questionStructures: ["Simulate a waiting line or expire old timestamps from the front."],
    },
    whenToUse: {
      usefulConditions: ["Oldest elements expire first (FIFO).", "Need max/min over a moving window (`deque`).", "Need dynamic min/max extraction (`priority_queue`)."],
      notAppropriate: ["LIFO undo/nested matching (use Stack)."],
      constraintHints: ["Time-window queries or sliding window max with n <= 10⁵."],
    },
    howToUse: {
      steps: [
        "Pick variant: `queue`, `deque`, or `priority_queue` (min-heap: `priority_queue<int, vector<int>, greater<int>>`).",
        "Enqueue incoming items at the back.",
        "Evict expired/dominated items from front (or back for monotonic deque).",
        "Read `front()` (or `top()` for `priority_queue`).",
      ],
      cppTemplate: `// Monotonic Decreasing Deque for Sliding Window Maximum (indices)
deque<int> dq;
for (int i = 0; i < n; i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front(); // expired
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back(); // dominated
    dq.push_back(i);
    if (i >= k - 1) ans.push_back(nums[dq.front()]);
}`,
      pointerMovementNote: "Front holds the oldest valid candidate (or max/min in a monotonic deque).",
      visualSteps: ["Remove expired from front", "Remove smaller candidates from back", "Push current index to back → answer is `dq.front()`"],
    },
    comparisons: [
      {
        otherPattern: "Stack",
        whenThisIsBetter: "Fair arrival order (FIFO), BFS, expiring timestamps.",
        whenOtherIsBetter: "Reverse/nested LIFO order, backtracking, DFS.",
        keyDifference: "Queue removes oldest; Stack removes newest.",
      },
    ],
    subtopics: [
      {
        slug: "normal-queue",
        title: "Normal Queue",
        explanationEn: "Standard FIFO using `std::queue<T>` with `push`, `pop`, `front`, `back`.",
        explanationTe: "సాధారణ FIFO క్యూ — `push()` వెనక పెడుతుంది, `pop()` ముందు తీస్తుంది.",
        codeExample: `queue<int> q; q.push(1); q.push(2);
int first = q.front(); q.pop();`,
        keyTakeaway: "Use `q.front()`, NOT `q.top()`!",
      },
      {
        slug: "circular-queue",
        title: "Circular Queue",
        explanationEn: "Fixed-size ring buffer wrapping indices with modulo `(idx + 1) % capacity` so freed front slots are reused.",
        explanationTe: "ఫిక్స్‌డ్ array లో `(idx + 1) % cap` తో ముందు ఖాళీ అయిన స్థలాన్ని మళ్లీ వాడుకోవచ్చు.",
        codeExample: `tail = (tail + 1) % capacity;
head = (head + 1) % capacity;`,
        keyTakeaway: "Prevents wasting memory at the front of an array-backed queue.",
      },
      {
        slug: "deque",
        title: "Deque (Double-Ended Queue)",
        explanationEn: "Supports O(1) `push_front`, `push_back`, `pop_front`, `pop_back`, AND random access `dq[i]`!",
        explanationTe: "ముందు మరియు వెనక రెండు వైపులా **O(1)** లో add/remove చేయవచ్చు.",
        codeExample: `deque<int> dq;
dq.push_front(1); dq.push_back(2);`,
        keyTakeaway: "Powers sliding-window maximum and 0-1 BFS.",
      },
      {
        slug: "monotonic-queue",
        title: "Monotonic Queue",
        explanationEn: "A `deque` kept sorted by popping worse elements from the back and expired ones from the front. Gives window max/min in O(1)!",
        explanationTe: "పాతవి ముందు నుండి, పనికిరాని చిన్నవి వెనక నుండి తీసేస్తూ విండో గరిష్ట విలువను O(1) లో ఇస్తుంది.",
        codeExample: `while (!dq.empty() && a[dq.back()] <= a[i]) dq.pop_back();`,
        keyTakeaway: "Solves Sliding Window Maximum in O(n) total!",
      },
      {
        slug: "priority-queue",
        title: "Priority Queue (Heap)",
        explanationEn: "Extracts the largest element by default (max-heap) in O(log n). Pass `greater<T>` for a min-heap.",
        explanationTe: "అతిపెద్ద (లేదా `greater<T>` తో అతిచిన్న) ఎలిమెంట్‌ను O(log n) లో బయటకు తీస్తుంది.",
        codeExample: `priority_queue<int, vector<int>, greater<int>> minHeap;`,
        keyTakeaway: "Key to Kth Largest, Merge K Lists, and Dijkstra.",
      },
      {
        slug: "bfs-applications",
        title: "BFS Applications",
        explanationEn: "BFS pops nodes level-by-level ensuring the very first time you reach a target gives the shortest unweighted path.",
        explanationTe: "గ్రాఫ్ లేదా గ్రిడ్‌లో కనీస దూరం (shortest path) కనుగొనడానికి Queue ఉపయోగించే BFS బెస్ట్.",
        codeExample: `queue<int> q; q.push(start);
while (!q.empty()) { int u = q.front(); q.pop(); /* visit neighbors */ }`,
        keyTakeaway: "Mark nodes visited WHEN PUSHING, not when popping!",
      },
    ],
    easyExamples: [
      {
        title: "Count Recent Requests in Last 3 Seconds",
        problemStatement: "Given sorted arrival timestamps (in ms), for each timestamp `t` count how many requests arrived in `[t - 3000, t]`.",
        input: "times = [1, 100, 3001, 3002]",
        output: "[1, 2, 3, 3]",
        explanation: "At 3002, timestamp 1 is `< 2` so it expires from the front → 3 remain (100, 3001, 3002).",
        teluguExplanation: "ప్రతి కొత్త టైమ్‌స్టాంప్‌ను క్యూలో వేసి, `t - 3000` కంటే పాత వాటిని ముందు నుండి తీసేస్తాము. క్యూ సైజే జవాబు!",
        approach: "Push `t` to queue; while `q.front() < t - 3000`, pop front; record `q.size()`.",
        cppCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    vector<int> times = {1, 100, 3001, 3002};
    queue<int> q;
    for (int t : times) {
        q.push(t);
        while (q.front() < t - 3000) q.pop();
        cout << q.size() << " ";
    }
    cout << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "t=1: push 1, min=max(none) → q=[1] → size 1",
          "t=100: push 100, 1 >= -2900 → q=[1,100] → size 2",
          "t=3001: push 3001, 1 >= 1 → q=[1,100,3001] → size 3",
          "t=3002: push 3002, pop 1 (< 2) → q=[100,3001,3002] → size 3",
        ],
        dryRunColumns: ["t", "window start", "popped", "queue size"],
        dryRunRows: [
          { step: 1, state: { t: 1, "window start": -2999, popped: "-", "queue size": 1 }, action: "Push 1" },
          { step: 2, state: { t: 100, "window start": -2900, popped: "-", "queue size": 2 }, action: "Push 100" },
          { step: 3, state: { t: 3001, "window start": 1, popped: "-", "queue size": 3 }, action: "Push 3001" },
          { step: 4, state: { t: 3002, "window start": 2, popped: "1", "queue size": 3 }, action: "Expire 1" },
        ],
        timeComplexity: "O(n) amortized.",
        spaceComplexity: "O(n).",
      },
      {
        title: "Josephus Winner With Queue Simulation (Small N)",
        problemStatement: "Players `1..n` sit in a circle. Every `k`-th player is eliminated until one remains. Find the winner.",
        input: "n = 5, k = 2",
        output: "3",
        explanation: "Elimination order: 2, 4, 1, 5 → winner is 3.",
        teluguExplanation: "`k - 1` మందిని ముందు నుండి తీసి వెనక వేసి, `k`-వ ఆటగాడిని తొలగిస్తాము. చివర ఒక్కరే మిగులుతారు!",
        approach: "Rotate `k - 1` items front→back, then pop the `k`-th item until `q.size() == 1`.",
        cppCode: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    int n = 5, k = 2;
    queue<int> q;
    for (int i = 1; i <= n; i++) q.push(i);
    while (q.size() > 1) {
        for (int i = 1; i < k; i++) {
            q.push(q.front());
            q.pop();
        }
        q.pop(); // eliminate k-th
    }
    cout << q.front() << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Start: [1,2,3,4,5]",
          "Round 1: move 1 to back → eliminate 2 → [3,4,5,1]",
          "Round 2: move 3 to back → eliminate 4 → [5,1,3]",
          "Round 3: move 5 to back → eliminate 1 → [3,5]",
          "Round 4: move 3 to back → eliminate 5 → [3] (Winner!)",
        ],
        dryRunColumns: ["round", "moved", "eliminated", "queue after"],
        dryRunRows: [
          { step: 1, state: { round: 1, moved: "1", eliminated: 2, "queue after": "[3,4,5,1]" }, action: "Continue" },
          { step: 2, state: { round: 2, moved: "3", eliminated: 4, "queue after": "[5,1,3]" }, action: "Continue" },
          { step: 3, state: { round: 3, moved: "5", eliminated: 1, "queue after": "[3,5]" }, action: "Continue" },
          { step: 4, state: { round: 4, moved: "3", eliminated: 5, "queue after": "[3]" }, action: "Winner = 3" },
        ],
        timeComplexity: "O(n * k) simulation.",
        spaceComplexity: "O(n).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(1) push/pop for queue & deque; O(log n) for priority_queue.",
      spaceSummary: "O(n) worst-case.",
      examples: [
        { caseName: "Monotonic deque", time: "O(n)", space: "O(k)", reason: "Each index enters & leaves once." },
        { caseName: "Min/Max heap", time: "O(n log k)", space: "O(k)", reason: "Bounded heap of size k." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `q.top()` on a `std::queue`.", fix: "Use `q.front()` for `queue`/`deque`; `top()` is for `stack`/`priority_queue`." },
      { mistake: "Forgetting min-heap syntax in C++.", fix: "`priority_queue<int, vector<int>, greater<int>> pq;`." },
    ],
    interviewTips: ["Clearly distinguish `queue` (FIFO), `deque` (both ends / monotonic), and `priority_queue` (heap)."],
    quickRevision: {
      summary: "Use `queue` for FIFO/BFS, `deque` for sliding-window max/min, and `priority_queue` for dynamic top-K extraction.",
      summaryTe: "FIFO/BFS కు `queue`, విండో max/min కు `deque`, top-K కు `priority_queue` వాడండి.",
      flashcards: [
        { front: "How do you declare a min-heap of ints in C++ STL?", backEn: "`priority_queue<int, vector<int>, greater<int>> pq;`.", backTe: "`priority_queue<int, vector<int>, greater<int>> pq;`." },
      ],
    },
    teachingScript:
      "When arrival order matters or old entries expire from the front, reach for a Queue — and upgrade to a Deque when you need to drop dominated elements from the back!",
  },
  {
    id: "pat-11",
    patternNumber: 11,
    slug: "recursion",
    title: "Recursion",
    difficulty: "Intermediate",
    estimatedMinutes: 140,
    isComplete: true,
    definitionEn:
      "Recursion solves a problem by breaking it down into smaller, self-similar subproblems until hitting a simple **base case** that returns directly without further calls.",
    definitionTe:
      "Recursion అంటే ఒక ఫంక్షన్ తనకు తానే చిన్న ఇన్‌పుట్‌తో పిలుచుకుంటూ **base case** (ఆపే షరతు) వచ్చే వరకు సమస్యను పరిష్కరించడం. ఇది Trees, Backtracking, Divide & Conquer, మరియు DP కి పునాది.",
    coreIdea: "Trust the recursive leap of faith: handle the base case, reduce the problem strictly, and combine the sub-result.",
    specialFeatures: {
      characteristics: ["Requires a guaranteed **base case** to stop.", "Uses the system **call stack** (auxiliary space = max depth).", "Mirrors tree & mathematical induction structures naturally."],
      whatMakesItDifferent: "Recursion expresses self-similar subproblems cleanly without manual explicit stacks.",
      strengths: ["Elegant, short code for trees, DFS, divide & conquer.", "Direct stepping stone to Backtracking and DP."],
      limitations: ["Stack overflow risk if recursion depth is huge (~10⁵+).", "Exponential blow-up if subproblems overlap without memoization."],
    },
    uses: {
      realWorld: ["Parsing nested JSON/HTML/AST trees", "File-system folder traversal", "Fractal rendering"],
      algorithmic: ["Tree traversals", "Power(x, n)", "Merge/Quick sort", "Graph DFS"],
      scenarios: ["Tree/nested structures or problems naturally defined in terms of smaller copies of themselves."],
    },
    problemClues: {
      keywords: ["tree / nested list", "f(n) depends on f(n-1) or f(n/2)", "power / factorial / fibonacci", "divide into smaller subproblems"],
      questionStructures: ["Recursively defined sequences or hierarchical data structures."],
    },
    whenToUse: {
      usefulConditions: ["Subproblem has identical structure to original.", "Depth is bounded (safe from stack overflow)."],
      notAppropriate: ["Simple linear loops with depth 10⁶ (use iteration instead)."],
      constraintHints: ["Watch recursion depth: keep depth well under ~10⁴–10⁵ in C++."],
    },
    howToUse: {
      steps: [
        "Define the **contract** of `solve(state)` in one sentence.",
        "Write the **base case(s)** first — the smallest valid input.",
        "Make the **recursive call(s)** on strictly smaller input.",
        "Combine returned sub-results cleanly (watch reference `&` for large vectors!).",
      ],
      cppTemplate: `int solve(int n) {
    if (n <= 1) return n;      // Base case
    return solve(n - 1) + ...; // Recursive case
}`,
      pointerMovementNote: "Call stack pushes a new frame on entry and pops it when `return` executes.",
      visualSteps: ["Push solve(3) → calls solve(2) → calls solve(1)", "Base case returns → frames unwind combining results"],
    },
    comparisons: [
      {
        otherPattern: "Backtracking",
        whenThisIsBetter: "Computing one value or traversing a fixed structure.",
        whenOtherIsBetter: "Exploring & undoing multiple choices to generate all valid combinations/paths.",
        keyDifference: "Backtracking IS recursion + explicit 'choose → explore → unchoose' state rollback.",
      },
      {
        otherPattern: "Dynamic Programming",
        whenThisIsBetter: "Subproblems are unique (no repeated work).",
        whenOtherIsBetter: "Subproblems overlap heavily (like Fibonacci).",
        keyDifference: "DP caches recursive results so each state computes only once.",
      },
    ],
    subtopics: [
      { slug: "base-case", title: "Base Case", explanationEn: "The terminating condition that stops infinite recursion.", explanationTe: "రికర్షన్ ఆపడానికి రాసే అత్యంత ముఖ్యమైన షరతు.", codeExample: `if (n == 0) return 1;`, keyTakeaway: "Always check edge inputs like `0`, `1`, or `nullptr`." },
      { slug: "recursive-case", title: "Recursive Case", explanationEn: "Reduces the current input strictly toward the base case.", explanationTe: "పెద్ద సమస్యను చిన్న సమస్యగా మార్చి మళ్లీ అదే ఫంక్షన్ కాల్ చేయడం.", codeExample: `return n * fact(n - 1);`, keyTakeaway: "Input MUST shrink every call or you get infinite recursion!" },
      { slug: "call-stack", title: "Call Stack", explanationEn: "Each active call gets its own stack frame holding local variables and return address.", explanationTe: "ప్రతి ఫంక్షన్ కాల్ మెమొరీలోని కాల్ స్టాక్‌లో ఒక ఫ్రేమ్‌గా ఉంటుంది.", codeExample: `// Max depth directly sets auxiliary space: O(depth)`, keyTakeaway: "Too many nested calls cause Stack Overflow." },
      { slug: "recursion-tree", title: "Recursion Tree", explanationEn: "Draw calls as a tree to count total work and spot repeated subproblems.", explanationTe: "రికర్షన్ కాల్స్‌ను చెట్టులా గీస్తే టైమ్ కాంప్లెక్సిటీ & DP అవకాశం సులభంగా కనిపిస్తాయి.", codeExample: `// fib(4) calls fib(3)+fib(2); fib(2) repeats!`, keyTakeaway: "Nodes = total calls; Height = stack space." },
      { slug: "multiple-recursion", title: "Multiple Recursion", explanationEn: "Function calls itself 2+ times per frame (e.g., Fibonacci, tree left+right, subset include/exclude).", explanationTe: "ఒకే ఫంక్షన్ లోపల రెండు లేదా అంతకంటే ఎక్కువ సార్లు రికర్సివ్ కాల్స్ చేయడం.", codeExample: `return solve(n - 1) + solve(n - 2);`, keyTakeaway: "Branching factor `b` and depth `d` → O(b^d) work without memoization." },
      { slug: "tail-recursion", title: "Tail Recursion", explanationEn: "Recursive call is the very last operation — no pending work remains on return.", explanationTe: "రికర్సివ్ కాల్ చివరి స్టేట్‌మెంట్ అయితే దానిని tail recursion అంటారు.", codeExample: `int sumTail(int n, int acc = 0) {
    if (n == 0) return acc;
    return sumTail(n - 1, acc + n);
}`, keyTakeaway: "Easy to convert directly into a simple `while` loop (O(1) space)." },
      { slug: "recursion-complexity", title: "Recursion Complexity", explanationEn: "Time = (number of calls) × (work per call). Space = (max stack depth) × (frame size).", explanationTe: "టైమ్ = మొత్తం కాల్స్ × ప్రతి కాల్ పని. స్పేస్ = గరిష్ట లోతు.", codeExample: `// Fast power(x, n): O(log n) calls & O(log n) depth`, keyTakeaway: "Never pass large vectors by value inside recursion!" },
    ],
    easyExamples: [
      {
        title: "Sum of Digits Recursively",
        problemStatement: "Given non-negative integer `n`, return the sum of its digits using recursion.",
        input: "n = 472",
        output: "13",
        explanation: "2 + 7 + 4 = 13.",
        teluguExplanation: "`n % 10` చివరి అంకెను ఇస్తుంది; `sumDigits(n / 10)` మిగిలిన అంకెల మొత్తం ఇస్తుంది. `n == 0` బేస్ కేసు!",
        approach: "Base case `n == 0 → return 0`. Otherwise `(n % 10) + sumDigits(n / 10)`.",
        cppCode: `#include <iostream>
using namespace std;

int sumDigits(int n) {
    if (n == 0) return 0;
    return (n % 10) + sumDigits(n / 10);
}

int main() {
    cout << sumDigits(472) << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "sumDigits(472) = 2 + sumDigits(47)",
          "sumDigits(47)  = 7 + sumDigits(4)",
          "sumDigits(4)   = 4 + sumDigits(0)",
          "sumDigits(0)   = 0 (base case!)",
          "Unwind: 4+0=4 → 7+4=11 → 2+11=13",
        ],
        dryRunColumns: ["call", "n % 10", "next call", "returned value"],
        dryRunRows: [
          { step: 1, state: { call: "sumDigits(472)", "n % 10": 2, "next call": "sumDigits(47)", "returned value": 13 }, action: "Wait & add 2" },
          { step: 2, state: { call: "sumDigits(47)", "n % 10": 7, "next call": "sumDigits(4)", "returned value": 11 }, action: "Wait & add 7" },
          { step: 3, state: { call: "sumDigits(4)", "n % 10": 4, "next call": "sumDigits(0)", "returned value": 4 }, action: "Wait & add 4" },
          { step: 4, state: { call: "sumDigits(0)", "n % 10": "-", "next call": "none", "returned value": 0 }, action: "Base case!" },
        ],
        timeComplexity: "O(log₁₀ n) (number of digits).",
        spaceComplexity: "O(log₁₀ n) call stack.",
      },
      {
        title: "Check If Array Is Strictly Increasing (Recursive)",
        problemStatement: "Given an array `arr`, recursively check whether every element is strictly less than the next element.",
        input: "arr = [2, 5, 8, 12]",
        output: "true",
        explanation: "2 < 5, 5 < 8, 8 < 12 → strictly increasing.",
        teluguExplanation: "`i` చివరికి చేరుకుంటే `true`. లేకపోతే `arr[i] < arr[i+1]` చెక్ చేసి `i + 1` తో మళ్లీ పిలుస్తాం.",
        approach: "Base case: `i >= n - 1 → true`. If `arr[i] >= arr[i+1]` return `false`, else recurse `i + 1`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

bool isSorted(const vector<int>& arr, int i) {
    if (i >= (int)arr.size() - 1) return true;
    if (arr[i] >= arr[i + 1]) return false;
    return isSorted(arr, i + 1);
}

int main() {
    vector<int> arr = {2, 5, 8, 12};
    cout << (isSorted(arr, 0) ? "true" : "false") << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0: 2 < 5 → recurse i=1",
          "i=1: 5 < 8 → recurse i=2",
          "i=2: 8 < 12 → recurse i=3",
          "i=3: i >= 3 (base case!) → return true",
        ],
        dryRunColumns: ["i", "arr[i]", "arr[i+1]", "result"],
        dryRunRows: [
          { step: 1, state: { i: 0, "arr[i]": 2, "arr[i+1]": 5, result: "call(1)" }, action: "2 < 5 ok" },
          { step: 2, state: { i: 1, "arr[i]": 5, "arr[i+1]": 8, result: "call(2)" }, action: "5 < 8 ok" },
          { step: 3, state: { i: 2, "arr[i]": 8, "arr[i+1]": 12, result: "call(3)" }, action: "8 < 12 ok" },
          { step: 4, state: { i: 3, "arr[i]": 12, "arr[i+1]": "-", result: "true" }, action: "Base case" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(n) call stack.",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Total calls × work per call. Halving → O(log n), linear → O(n), two branches → O(2ⁿ).",
      spaceSummary: "Max call stack depth (NOT total calls!).",
      examples: [
        { caseName: "Linear recursion", time: "O(n)", space: "O(n)", reason: "n stack frames." },
        { caseName: "Fast exponentiation", time: "O(log n)", space: "O(log n)", reason: "Halves exponent each call." },
      ],
    },
    commonMistakes: [
      { mistake: "Missing or unreachable base case (Stack Overflow).", fix: "Verify every recursive call strictly approaches the base case." },
      { mistake: "Passing `vector<int>` by value.", fix: "Pass `const vector<int>&` or `vector<int>&`!" },
    ],
    interviewTips: ["Always draw a tiny recursion tree for `n = 3` — it reveals both complexity and overlapping subproblems immediately."],
    quickRevision: {
      summary: "Base case + strictly smaller subproblem + pass-by-reference. Call stack depth sets your auxiliary space.",
      summaryTe: "బేస్ కేసు + చిన్న సమస్య + రిఫరెన్స్ (`&`) ద్వారా ప్యాస్ చేయడం మర్చిపోకండి.",
      flashcards: [
        { front: "What determines the auxiliary space of a recursive function?", backEn: "The maximum depth of the call stack (times any per-frame allocation).", backTe: "కాల్ స్టాక్ యొక్క గరిష్ట లోతు (max depth)." },
      ],
    },
    teachingScript:
      "Recursion feels magical once you stop tracing 10 levels deep in your head. Trust your base case, make sure the problem shrinks, and let the call stack do the bookkeeping!",
  },
  {
    id: "pat-12",
    patternNumber: 12,
    slug: "backtracking",
    title: "Backtracking",
    difficulty: "Advanced",
    estimatedMinutes: 165,
    isComplete: true,
    definitionEn:
      "Backtracking systematically explores all possible choices along a decision tree using the 3-step rhythm: **Choose → Explore → Unchoose (Undo)**, pruning invalid branches early.",
    definitionTe:
      "Backtracking అంటే **ఎంచుకో → అన్వేషించు → వెనక్కి తీసుకో (Choose → Explore → Unchoose)** అనే 3 దశల ద్వారా అన్ని సాధ్యమైన జతలను/మార్గాలను నిర్మించడం. తప్పు మార్గాలను మధ్యలోనే ఆపేయడం (pruning) దీని ప్రత్యేకత.",
    coreIdea: "Build candidate solutions incrementally and undo your last choice cleanly before trying the next branch.",
    specialFeatures: {
      characteristics: ["Explores decision trees depth-first.", "Mutates a single shared `path` vector and undoes (`pop_back`) on return.", "Pruning invalid branches avoids wasting huge subtrees."],
      whatMakesItDifferent: "Unlike plain recursion, Backtracking explicitly restores shared state after each recursive branch returns.",
      strengths: ["Cleanly generates all subsets, permutations, combinations, and constraint-satisfaction boards (N-Queens, Sudoku)."],
      limitations: ["Exponential time complexity (O(2ⁿ) or O(n!)) — only works for small inputs."],
    },
    uses: {
      realWorld: ["Constraint solvers (Sudoku, scheduling)", "Compiler parsing/regex backtracking", "Route/puzzle exploration"],
      algorithmic: ["Subsets / Power Set", "Permutations", "Combination Sum", "N-Queens & Word Search"],
      scenarios: ["'Return ALL valid combinations/permutations/paths' with small `n <= 15..20`."],
    },
    problemClues: {
      keywords: ["generate all", "all subsets", "all permutations", "all combinations", "place N queens", "small constraints (n <= 15..20)"],
      questionStructures: ["Output a list of all valid configurations satisfying constraints."],
    },
    whenToUse: {
      usefulConditions: ["Must enumerate all valid solutions (not just count or max!).", "Input size is small (`n <= 20` for subsets, `n <= 10` for permutations)."],
      notAppropriate: ["When only optimal count/max is asked for `n = 1000` (use DP instead!)."],
      constraintHints: ["n <= 12 → permutations/N-Queens; n <= 20 → subsets/combinations."],
    },
    howToUse: {
      steps: [
        "Define base case: when is `path` a complete valid answer? Push copy into `result` and `return`.",
        "Loop through all allowed choices from the current state.",
        "PRUNE invalid choices early (`continue`).",
        "**Choose:** `path.push_back(choice);` (and mark `used[i] = true` if needed).",
        "**Explore:** recurse to next step.",
        "**Unchoose:** `path.pop_back();` (and `used[i] = false`).",
      ],
      cppTemplate: `void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& res) {
    res.push_back(path); // record every subset
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);          // CHOOSE
        backtrack(i + 1, nums, path, res);// EXPLORE
        path.pop_back();                  // UNCHOOSE
    }
}`,
      pointerMovementNote: "`start` moves forward (`i + 1`) for combinations/subsets so items aren't reused or duplicated.",
      visualSteps: ["CHOOSE item", "EXPLORE children recursively", "UNCHOOSE (pop_back) so sibling branches start clean"],
    },
    comparisons: [
      {
        otherPattern: "Dynamic Programming",
        whenThisIsBetter: "When you must return **every actual valid solution**.",
        whenOtherIsBetter: "When you only need the **count or best value** and subproblems overlap.",
        keyDifference: "Backtracking enumerates paths; DP collapses overlapping counts/optima.",
      },
    ],
    subtopics: [
      { slug: "choose-explore-unchoose", title: "Choose, Explore, Unchoose", explanationEn: "Push choice, recurse, then pop choice so the next iteration sees the exact previous state.", explanationTe: "ఎంచుకోవడం → రికర్సివ్‌గా వెళ్లడం → తిరిగి వచ్చినప్పుడు తీసేయడం!", codeExample: `path.push_back(x);\nbacktrack(i + 1);\npath.pop_back();`, keyTakeaway: "Forgetting the Unchoose step corrupts every sibling branch!" },
      { slug: "decision-trees", title: "Decision Trees", explanationEn: "Visualize each call as a node and each loop iteration as a branch edge.", explanationTe: "ప్రతి నిర్ణయాన్ని ఒక చెట్టు కొమ్మలా ఊహించుకోండి.", codeExample: `// Include / Exclude binary tree for subsets`, keyTakeaway: "Leaves (or all nodes for subsets) correspond to answers." },
      { slug: "subsets", title: "Subsets", explanationEn: "For each element, branch into include vs exclude (or loop `start..n-1`) → `2ⁿ` subsets.", explanationTe: "ప్రతి ఎలిమెంట్‌ను తీసుకోవడం లేదా వదిలేయడం వల్ల `2ⁿ` subsets వస్తాయి.", codeExample: `res.push_back(path); // record at every node`, keyTakeaway: "Sort first and skip `if (i > start && a[i] == a[i-1]) continue;` to handle duplicates!" },
      { slug: "permutations", title: "Permutations", explanationEn: "Track `vector<bool> used(n)` so each item appears exactly once in every ordering (`n!`).", explanationTe: "`used[]` array వాడి ఏ ఎలిమెంట్‌ను మళ్లీ వాడకుండా అన్ని అమరికలు (`n!`) తయారు చేస్తాము.", codeExample: `if (used[i]) continue;\nused[i] = true; path.push_back(a[i]);\ndfs(); path.pop_back(); used[i] = false;`, keyTakeaway: "Always reset `used[i] = false` on backtrack." },
      { slug: "combinations", title: "Combinations", explanationEn: "Choose `k` items where order doesn't matter by passing `start = i + 1`.", explanationTe: "క్రమం ముఖ్యం కానప్పుడు `i + 1` పంపి `k` వస్తువులను ఎంచుకుంటాము.", codeExample: `if (path.size() == k) { res.push_back(path); return; }`, keyTakeaway: "Prune if remaining elements < `k - path.size()`." },
      { slug: "constraint-checking", title: "Constraint Checking", explanationEn: "Validate board rules (row, col, diagonal sets in N-Queens) before placing a candidate.", explanationTe: "ఎలిమెంట్ పెట్టే ముందే అది నియమాలను పాటిస్తుందో లేదో O(1) లో చెక్ చేయండి.", codeExample: `if (col[c] || d1[r - c + n] || d2[r + c]) continue;`, keyTakeaway: "Use boolean arrays instead of scanning the board repeatedly." },
      { slug: "pruning", title: "Pruning", explanationEn: "Cut dead branches immediately (e.g., `if (sum > target) return;`).", explanationTe: "సమాధానం రాని కొమ్మలను ముందుగానే కత్తిరించడాన్నే pruning అంటారు.", codeExample: `if (remain < 0) return; // dead branch`, keyTakeaway: "Sorting first lets you `break` instead of `continue`!" },
    ],
    easyExamples: [
      {
        title: "Generate All Binary Strings of Length N",
        problemStatement: "Generate all binary strings of length `n` in lexicographical order using backtracking.",
        input: "n = 2",
        output: "00, 01, 10, 11",
        explanation: "At each position choose '0' or '1', recurse, then pop.",
        teluguExplanation: "ప్రతి స్థానంలో ముందు '0' ఉంచి రికర్షన్ చేసి వెనక్కి తీసుకుంటాం, తర్వాత '1' ఉంచి చేస్తాం.",
        approach: "Choose `'0'`, recurse, pop; choose `'1'`, recurse, pop.",
        cppCode: `#include <iostream>
#include <string>
using namespace std;

void gen(int n, string& path) {
    if ((int)path.size() == n) {
        cout << path << "\\n";
        return;
    }
    for (char bit : {'0', '1'}) {
        path.push_back(bit);   // CHOOSE
        gen(n, path);          // EXPLORE
        path.pop_back();       // UNCHOOSE
    }
}

int main() {
    string path;
    gen(2, path);
    return 0;
}`,
        dryRunNarrative: [
          "\"\" → choose '0' → \"0\" → choose '0' → emit \"00\" → pop",
          "\"0\" → choose '1' → emit \"01\" → pop → pop",
          "\"\" → choose '1' → \"1\" → choose '0' → emit \"10\" → pop",
          "\"1\" → choose '1' → emit \"11\" → pop → pop",
        ],
        dryRunColumns: ["path", "choice", "new path", "action"],
        dryRunRows: [
          { step: 1, state: { path: "\"\"", choice: "'0'", "new path": "\"0\"", action: "recurse" }, action: "Left branch" },
          { step: 2, state: { path: "\"0\"", choice: "'0'", "new path": "\"00\"", action: "print 00" }, action: "Base & pop" },
          { step: 3, state: { path: "\"0\"", choice: "'1'", "new path": "\"01\"", action: "print 01" }, action: "Base & pop" },
          { step: 4, state: { path: "\"\"", choice: "'1'", "new path": "\"1\"", action: "recurse" }, action: "Right branch" },
          { step: 5, state: { path: "\"1\"", choice: "'0'", "new path": "\"10\"", action: "print 10" }, action: "Base & pop" },
          { step: 6, state: { path: "\"1\"", choice: "'1'", "new path": "\"11\"", action: "print 11" }, action: "Base & pop" },
        ],
        timeComplexity: "O(n * 2ⁿ).",
        spaceComplexity: "O(n) stack & path.",
      },
      {
        title: "All Pairs Choosing 2 Items From N (Ordered-Free)",
        problemStatement: "Given `n = 3`, generate all subsets of size 2 from `{1, 2, 3}` using `start` index backtracking.",
        input: "nums = [1, 2, 3], k = 2",
        output: "[1,2], [1,3], [2,3]",
        explanation: "Using `start = i + 1` prevents duplicate sets like `[2,1]`.",
        teluguExplanation: "`start = i + 1` పంపడం వల్ల `[1,2]` తర్వాత `[2,1]` లాంటి డూప్లికేట్ జతలు రావు.",
        approach: "Loop `i = start..n-1`, push `nums[i]`, recurse with `i + 1`, then pop.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

void combine(int start, int k, const vector<int>& nums, vector<int>& path) {
    if ((int)path.size() == k) {
        cout << "[" << path[0] << "," << path[1] << "] ";
        return;
    }
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);
        combine(i + 1, k, nums, path);
        path.pop_back();
    }
}

int main() {
    vector<int> nums = {1, 2, 3}, path;
    combine(0, 2, nums, path);
    cout << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0: path=[1] → i=1: path=[1,2] emit → pop → i=2: path=[1,3] emit → pop → pop",
          "i=1: path=[2] → i=2: path=[2,3] emit → pop → pop",
          "i=2: path=[3] → loop ends → pop",
        ],
        dryRunColumns: ["start", "i", "path", "event"],
        dryRunRows: [
          { step: 1, state: { start: 0, i: 0, path: "[1]", event: "recurse(1)" }, action: "Pick 1" },
          { step: 2, state: { start: 1, i: 1, path: "[1,2]", event: "emit [1,2]" }, action: "Hit k=2" },
          { step: 3, state: { start: 1, i: 2, path: "[1,3]", event: "emit [1,3]" }, action: "Hit k=2" },
          { step: 4, state: { start: 0, i: 1, path: "[2]", event: "recurse(2)" }, action: "Pick 2" },
          { step: 5, state: { start: 2, i: 2, path: "[2,3]", event: "emit [2,3]" }, action: "Hit k=2" },
        ],
        timeComplexity: "O(k * C(n, k)).",
        spaceComplexity: "O(k).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Exponential: O(n * 2ⁿ) for subsets, O(n * n!) for permutations (improved practically by pruning).",
      spaceSummary: "O(n) recursion depth + path storage (excluding output list).",
      examples: [
        { caseName: "Subsets", time: "O(n * 2ⁿ)", space: "O(n)", reason: "2ⁿ subsets copied." },
        { caseName: "Permutations", time: "O(n * n!)", space: "O(n)", reason: "n! orderings." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting to undo (`pop_back()` / `used[i] = false`).", fix: "Every Choose MUST have a matching Unchoose immediately after the recursive call." },
      { mistake: "Passing `start + 1` instead of `i + 1` inside the loop.", fix: "Pass `i + 1` (or `i` if reusing the same element is allowed)." },
    ],
    interviewTips: ["State the exact template ('Choose, Explore, Unchoose') and add one clean pruning rule to impress interviewers."],
    quickRevision: {
      summary: "Choose → Explore → Unchoose! Use `i + 1` for subsets/combinations, `used[]` for permutations, and prune early.",
      summaryTe: "ఎంచుకో → అన్వేషించు → వెనక్కి తీసుకో! ఈ 3 దశలే Backtracking ప్రాణం.",
      flashcards: [
        { front: "Why pass `i + 1` instead of `start + 1` in combinations?", backEn: "So subsequent choices only look strictly AFTER the currently chosen element `i`, preventing duplicates.", backTe: "డూప్లికేట్ జతలు రాకుండా ప్రస్తుత `i` తర్వాతి ఎలిమెంట్లను మాత్రమే తీసుకోవడానికి." },
      ],
    },
    teachingScript:
      "Every backtracking problem is just walking a decision tree with one tiny notebook (`path`). Write down your choice, step forward, and erase it when you come back!",
  },
];
