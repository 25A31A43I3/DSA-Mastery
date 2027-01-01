import type { InterviewQuestion } from "@/types/dsa";
import { CORE_DS_QUESTIONS } from "./interview/core-ds";
import { TREES_GRAPHS_DP_QUESTIONS } from "./interview/trees-graphs-dp";
import { ALGO_OOP_CPP_QUESTIONS } from "./interview/algo-oop-cpp";

const ORIGINAL_INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "iq-1",
    category: "Conceptual",
    difficulty: "Easy",
    question: "What is the difference between an Array and a Linked List, and when would you pick each?",
    answerEn:
      "Arrays store elements contiguously (O(1) random access, great cache locality, O(n) middle insert/delete). Linked Lists chain heap nodes via pointers (O(1) insert/delete at a known node, O(n) access, extra pointer memory). Pick arrays by default; pick doubly linked lists when splicing/evicting at arbitrary positions in O(1) (like LRU Cache).",
    answerTe:
      "Array లో డేటా వరుసగా ఉంటుంది (O(1) యాక్సెస్). Linked List లో పాయింటర్లతో కలుపుతాము (తెలిసిన నోడ్ వద్ద insert/delete O(1)). ఎక్కువసార్లు index తో చదవాలంటే Array, LRU Cache లాంటి O(1) splice కోసం Linked List.",
    followUp: "How does `std::vector` achieve amortized O(1) `push_back`?",
    relatedPatternSlug: "linked-list",
    sourceType: "Verified Classic",
  },
  {
    id: "iq-2",
    category: "C++ STL",
    difficulty: "Easy",
    question: "Compare `std::map` and `std::unordered_map` in C++ STL.",
    answerEn:
      "`std::map` is a Red-Black Tree: keys sorted, guaranteed O(log n) insert/lookup/erase, supports `lower_bound`. `std::unordered_map` is a Hash Table: unsorted, average O(1) lookup, worst-case O(n) under heavy collisions. Use `unordered_map` by default for frequency/complement lookups, `map` when ordering or range queries matter.",
    answerTe:
      "`map` సార్ట్ అయి ఉంటుంది (O(log n)). `unordered_map` హాష్ టేబుల్ (సగటున O(1), సార్ట్ ఉండదు). ఆర్డర్ అవసరం లేకపోతే `unordered_map` వాడండి.",
    followUp: "Why shouldn't you use `mp[key]` just to test if `key` exists?",
    relatedPatternSlug: "hashing",
    sourceType: "Verified Classic",
  },
  {
    id: "iq-3",
    category: "Pattern Identification",
    difficulty: "Medium",
    question: "How do you decide quickly between Sliding Window and Prefix Sum + Hash Map for a subarray sum problem?",
    answerEn:
      "Check if values can be **negative**. If all elements are non-negative (or you track character counts), Sliding Window runs in O(n) time and O(1) space. If negative numbers can appear, shrinking the window does NOT guarantee the sum decreases — immediately switch to Prefix Sum + `unordered_map`.",
    answerTe:
      "నెగటివ్ సంఖ్యలు లేకపోతే Sliding Window (O(1) స్పేస్). నెగటివ్ సంఖ్యలు ఉంటే మాత్రం తప్పనిసరిగా **Prefix Sum + Hash Map** వాడాలి!",
    relatedPatternSlug: "prefix-sum",
    sourceType: "General Interview Practice",
  },
  {
    id: "iq-4",
    category: "Complexity",
    difficulty: "Medium",
    question: "Why does a nested `while (left < right)` inside a `for (right = 0; right < n; right++)` loop still run in O(n) for Sliding Window?",
    answerEn:
      "Because `left` is monotonically non-decreasing — it NEVER moves backward. Across the entire algorithm, `right` increments `n` times and `left` increments at most `n` times, giving at most `2n` total loop steps → **O(n)** amortized time.",
    answerTe:
      "`left` ఎప్పుడూ వెనక్కి రాదు! మొత్తం ప్రోగ్రామ్‌లో `right` n సార్లు, `left` గరిష్టంగా n సార్లే పెరుగుతాయి → 2n = **O(n)**.",
    relatedPatternSlug: "sliding-window",
    sourceType: "Verified Classic",
  },
  {
    id: "iq-5",
    category: "Conceptual",
    difficulty: "Medium",
    question: "When does Greedy fail even though it feels intuitive? Give a concrete counterexample.",
    answerEn:
      "Greedy fails when taking the locally best item traps you away from a better global combination. Classic counterexample: Coin Change with coins `{1, 3, 4}` and target `6`. Greedy picks `4 + 1 + 1` (3 coins), whereas optimal DP finds `3 + 3` (2 coins)!",
    answerTe:
      "నాణేలు `{1, 3, 4}` ఇచ్చి మొత్తం `6` కావాలంటే Greedy `4+1+1` (3 నాణేలు) ఇస్తుంది, కానీ నిజమైన ఉత్తమ జవాబు `3+3` (2 నాణేలు)! ఇలాంటి చోట DP వాడాలి.",
    followUp: "How would you verify a greedy interval-scheduling rule?",
    relatedPatternSlug: "greedy",
    sourceType: "Verified Classic",
  },
  {
    id: "iq-6",
    category: "C++ STL",
    difficulty: "Medium",
    question: "What is Strict Weak Ordering in `std::sort` custom comparators, and what bug breaks it?",
    answerEn:
      "A comparator `cmp(a, b)` must return `false` when `a == b` (irreflexive), and be transitive. Writing `return a <= b;` instead of `return a < b;` violates strict weak ordering and causes undefined behavior / segmentation faults inside Introsort.",
    answerTe:
      "కస్టమ్ comparator లో సమాన విలువలకు `false` రావాలి. `<=` లేదా `>=` వాడితే క్రాష్ అవుతుంది — ఎప్పుడూ `<` లేదా `>` మాత్రమే వాడండి!",
    relatedPatternSlug: "sorting",
    sourceType: "Verified Classic",
  },
  {
    id: "iq-7",
    category: "Follow-up",
    difficulty: "Hard",
    question: "In BFS vs DFS, when is iterative DFS preferred over recursive DFS in production C++ code?",
    answerEn:
      "On deeply skewed trees or graphs with 10⁵+ vertices forming a single chain, recursive DFS pushes 10⁵+ call stack frames and can trigger a Stack Overflow (SIGSEGV). An explicit heap-allocated `std::stack` avoids OS thread-stack limits safely.",
    answerTe:
      "10⁵ నోడ్స్ ఉన్న లోతైన గ్రాఫ్‌లలో recursive DFS వల్ల Stack Overflow వస్తుంది; అప్పుడు explicit `stack` వాడాలి.",
    relatedPatternSlug: "dfs",
    sourceType: "General Interview Practice",
  },
  {
    id: "iq-8",
    category: "Coding Challenge",
    difficulty: "Medium",
    question: "Explain how to transform a naive exponential DP recursion into O(1)-space bottom-up code (e.g., House Robber).",
    answerEn:
      "Step 1: Write recurrence `rob(i) = max(rob(i-1), nums[i] + rob(i-2))`. Step 2: Cache in `memo[i]`. Step 3: Fill `dp[i]` iteratively from `0` to `n-1`. Step 4: Notice `dp[i]` only reads the previous two values, so replace the array with two scalars `prev2` and `prev1`!",
    answerTe:
      "1) రికర్షన్ రాయండి → 2) Memoization → 3) Tabulation లూప్ → 4) చివరి 2 విలువలు మాత్రమే వాడుతూ `prev2`, `prev1` తో O(1) స్పేస్ సాధించండి!",
    relatedPatternSlug: "dynamic-programming",
    sourceType: "General Interview Practice",
  },
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  ...ORIGINAL_INTERVIEW_QUESTIONS,
  ...CORE_DS_QUESTIONS,
  ...TREES_GRAPHS_DP_QUESTIONS,
  ...ALGO_OOP_CPP_QUESTIONS,
];

export const INTERVIEW_TOPICS: string[] = [
  "Arrays",
  "Strings",
  "Linked Lists",
  "Stacks",
  "Queues",
  "Trees",
  "Graphs",
  "Recursion",
  "Dynamic Programming",
  "Sorting",
  "Searching",
  "OOP",
  "C++ STL",
  "Complexity",
];
