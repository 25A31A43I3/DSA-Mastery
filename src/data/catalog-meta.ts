// AUTO-GENERATED lightweight metadata catalog for fast initial page loads & routing.
// Run: node scripts/generate-catalog-meta.mjs whenever curriculum data changes.
import type { ProblemDifficulty } from "@/types/dsa";

export interface PatternMeta {
  id: string;
  patternNumber: number;
  slug: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  coreIdea: string;
  subtopicTitles: string[];
  batch: 1 | 2 | 3 | 4 | 5;
}

export interface LessonMeta {
  id: string;
  lessonNumber: number;
  slug: string;
  title: string;
  category: string;
  estimatedMinutes: number;
}

export interface QuizMeta {
  id: string;
  scope: "foundation" | "pattern" | "mixed" | "final-assessment";
  passPercentage: number;
}

export interface ProblemMeta {
  id: string;
  leetcodeNumber: number;
  slug: string;
  title: string;
  leetcodeUrl: string;
  difficulty: ProblemDifficulty;
  primaryPatternSlug: string;
  tags: string[];
  shortDescription: string;
  isCompulsory: boolean;
}

export const PATTERN_META: PatternMeta[] = [
  {
    "id": "pat-1",
    "patternNumber": 1,
    "slug": "brute-force",
    "title": "Brute Force",
    "difficulty": "Beginner",
    "estimatedMinutes": 100,
    "coreIdea": "Guarantee correctness first by enumerating the search space cleanly, then identify repeated work to optimize.",
    "subtopicTitles": [
      "Exhaustive Search",
      "Nested Loops",
      "Pair Checking",
      "Triple Checking",
      "Linear Search",
      "Brute-Force Optimization"
    ],
    "batch": 1
  },
  {
    "id": "pat-2",
    "patternNumber": 2,
    "slug": "array-traversal",
    "title": "Array Traversal",
    "difficulty": "Beginner",
    "estimatedMinutes": 95,
    "coreIdea": "Compute answers cleanly in one or two linear passes using small state variables.",
    "subtopicTitles": [
      "Forward Traversal",
      "Reverse Traversal",
      "Multiple Traversal",
      "Nested Traversal",
      "In-Place Modification",
      "Frequency Counting"
    ],
    "batch": 1
  },
  {
    "id": "pat-3",
    "patternNumber": 3,
    "slug": "hashing",
    "title": "Hashing",
    "difficulty": "Beginner",
    "estimatedMinutes": 130,
    "coreIdea": "Trade O(n) extra memory to eliminate repeated O(n) searches — turning O(n²) into O(n)!",
    "subtopicTitles": [
      "Hash Maps (unordered_map)",
      "Hash Sets (unordered_set)",
      "Frequency Maps",
      "Duplicate Detection",
      "Lookup Optimization",
      "Collision Concepts"
    ],
    "batch": 1
  },
  {
    "id": "pat-4",
    "patternNumber": 4,
    "slug": "two-pointers",
    "title": "Two Pointers",
    "difficulty": "Beginner",
    "estimatedMinutes": 120,
    "coreIdea": "Leverage sorted order or symmetry so every pointer move safely rules out an entire group of impossible answers.",
    "subtopicTitles": [
      "Opposite Direction",
      "Same Direction",
      "Fast and Slow Pointers",
      "Read and Write Pointers",
      "Pair Sum (Sorted)",
      "Palindrome Checking"
    ],
    "batch": 1
  },
  {
    "id": "pat-5",
    "patternNumber": 5,
    "slug": "sliding-window",
    "title": "Sliding Window",
    "difficulty": "Beginner",
    "estimatedMinutes": 135,
    "coreIdea": "Add the incoming right element, remove the outgoing left element — never recompute the overlapping middle!",
    "subtopicTitles": [
      "Fixed-Size Window",
      "Variable-Size Window",
      "Expanding and Shrinking",
      "Window Frequency Maps",
      "Maximum / Minimum Window",
      "Substring Problems"
    ],
    "batch": 2
  },
  {
    "id": "pat-6",
    "patternNumber": 6,
    "slug": "prefix-sum",
    "title": "Prefix Sum",
    "difficulty": "Beginner",
    "estimatedMinutes": 110,
    "coreIdea": "Precompute once in O(n), then answer any range-sum query in O(1) — even with negative numbers!",
    "subtopicTitles": [
      "Basic Prefix Sum",
      "Range Sum Query",
      "Prefix and Suffix Sums",
      "2D Prefix Sum",
      "Difference Arrays",
      "Prefix Sum with Hashing"
    ],
    "batch": 2
  },
  {
    "id": "pat-7",
    "patternNumber": 7,
    "slug": "sorting",
    "title": "Sorting",
    "difficulty": "Beginner",
    "estimatedMinutes": 140,
    "coreIdea": "Pay O(n log n) once to organize chaos — unlocking Two Pointers, Binary Search, Greedy, and adjacent-duplicate checks.",
    "subtopicTitles": [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
      "Counting Sort",
      "Custom Comparator",
      "Sorting-Based Problem Solving"
    ],
    "batch": 2
  },
  {
    "id": "pat-8",
    "patternNumber": 8,
    "slug": "binary-search",
    "title": "Binary Search",
    "difficulty": "Intermediate",
    "estimatedMinutes": 150,
    "coreIdea": "Any time a condition flips cleanly from `false...false → true...true` (monotonic), you can binary search the boundary!",
    "subtopicTitles": [
      "Basic Binary Search",
      "First and Last Occurrence",
      "Lower Bound",
      "Upper Bound",
      "Search in Rotated Array",
      "Binary Search on Answer",
      "Search in 2D Matrices"
    ],
    "batch": 2
  },
  {
    "id": "pat-9",
    "patternNumber": 9,
    "slug": "stack",
    "title": "Stack",
    "difficulty": "Intermediate",
    "estimatedMinutes": 135,
    "coreIdea": "Remember unresolved items until the matching closing token or greater/smaller neighbor arrives.",
    "subtopicTitles": [
      "Stack Fundamentals",
      "Balanced Parentheses",
      "Monotonic Increasing Stack",
      "Monotonic Decreasing Stack",
      "Next Greater Element",
      "Previous Smaller Element",
      "Expression Problems"
    ],
    "batch": 3
  },
  {
    "id": "pat-10",
    "patternNumber": 10,
    "slug": "queue",
    "title": "Queue",
    "difficulty": "Intermediate",
    "estimatedMinutes": 120,
    "coreIdea": "Process tasks, events, and graph nodes strictly in arrival order (or priority order with heaps).",
    "subtopicTitles": [
      "Normal Queue",
      "Circular Queue",
      "Deque (Double-Ended Queue)",
      "Monotonic Queue",
      "Priority Queue (Heap)",
      "BFS Applications"
    ],
    "batch": 3
  },
  {
    "id": "pat-11",
    "patternNumber": 11,
    "slug": "recursion",
    "title": "Recursion",
    "difficulty": "Intermediate",
    "estimatedMinutes": 140,
    "coreIdea": "Trust the recursive leap of faith: handle the base case, reduce the problem strictly, and combine the sub-result.",
    "subtopicTitles": [
      "Base Case",
      "Recursive Case",
      "Call Stack",
      "Recursion Tree",
      "Multiple Recursion",
      "Tail Recursion",
      "Recursion Complexity"
    ],
    "batch": 3
  },
  {
    "id": "pat-12",
    "patternNumber": 12,
    "slug": "backtracking",
    "title": "Backtracking",
    "difficulty": "Advanced",
    "estimatedMinutes": 165,
    "coreIdea": "Build candidate solutions incrementally and undo your last choice cleanly before trying the next branch.",
    "subtopicTitles": [
      "Choose, Explore, Unchoose",
      "Decision Trees",
      "Subsets",
      "Permutations",
      "Combinations",
      "Constraint Checking",
      "Pruning"
    ],
    "batch": 3
  },
  {
    "id": "pat-13",
    "patternNumber": 13,
    "slug": "linked-list",
    "title": "Linked List",
    "difficulty": "Intermediate",
    "estimatedMinutes": 135,
    "coreIdea": "Master pointer rewiring safely using a `dummy` node, `prev/curr/next` trio, and `slow/fast` pointers.",
    "subtopicTitles": [
      "Singly Linked List",
      "Doubly Linked List",
      "Reversal",
      "Fast and Slow Pointers",
      "Cycle Detection (Floyd's)",
      "Merge Sorted Lists",
      "Dummy Nodes"
    ],
    "batch": 4
  },
  {
    "id": "pat-14",
    "patternNumber": 14,
    "slug": "matrix-traversal",
    "title": "Matrix Traversal",
    "difficulty": "Intermediate",
    "estimatedMinutes": 120,
    "coreIdea": "Keep clean boundary pointers (`top, bottom, left, right`) and direction vectors to eliminate messy nested `if` chains.",
    "subtopicTitles": [
      "Row Traversal",
      "Column Traversal",
      "Boundary Traversal",
      "Spiral Traversal",
      "Diagonal Traversal",
      "Flood Fill",
      "Grid Traversal (Direction Vectors)"
    ],
    "batch": 4
  },
  {
    "id": "pat-15",
    "patternNumber": 15,
    "slug": "greedy",
    "title": "Greedy",
    "difficulty": "Intermediate",
    "estimatedMinutes": 135,
    "coreIdea": "Commit to the best immediate choice (often after sorting) — fast O(n) or O(n log n) when the greedy-choice property holds!",
    "subtopicTitles": [
      "Local Optimal Choice",
      "Sorting-Based Greedy",
      "Interval Scheduling",
      "Activity Selection",
      "Min/Max Selection",
      "Greedy Correctness Intuition"
    ],
    "batch": 4
  },
  {
    "id": "pat-16",
    "patternNumber": 16,
    "slug": "dynamic-programming",
    "title": "Dynamic Programming",
    "difficulty": "Advanced",
    "estimatedMinutes": 190,
    "coreIdea": "Recursion + Memory! Define the state cleanly, write the transition, set base cases, and optimize space.",
    "subtopicTitles": [
      "Overlapping Subproblems",
      "Optimal Substructure",
      "Memoization (Top-Down)",
      "Tabulation (Bottom-Up)",
      "1D DP",
      "2D DP",
      "0/1 & Unbounded Knapsack",
      "Grid DP",
      "Subsequence DP (LIS / LCS)",
      "State Transitions",
      "Space Optimization"
    ],
    "batch": 4
  },
  {
    "id": "pat-17",
    "patternNumber": 17,
    "slug": "bfs",
    "title": "BFS (Breadth-First Search)",
    "difficulty": "Intermediate",
    "estimatedMinutes": 145,
    "coreIdea": "Expand like ripples on water — mark visited WHEN ENQUEUEING so every node enters the queue exactly once.",
    "subtopicTitles": [
      "Queue-Based Traversal",
      "Level-Order Traversal",
      "Shortest Path in Unweighted Graphs",
      "Multi-Source BFS",
      "Grid BFS",
      "Visited Tracking"
    ],
    "batch": 5
  },
  {
    "id": "pat-18",
    "patternNumber": 18,
    "slug": "dfs",
    "title": "DFS (Depth-First Search)",
    "difficulty": "Intermediate",
    "estimatedMinutes": 145,
    "coreIdea": "Dive deep down one path, mark visited immediately, and return seamlessly when a branch finishes.",
    "subtopicTitles": [
      "Recursive DFS",
      "Iterative DFS",
      "Graph Traversal",
      "Tree Traversal (Pre/In/Post)",
      "Connected Components",
      "Cycle Detection",
      "Grid DFS"
    ],
    "batch": 5
  },
  {
    "id": "pat-19",
    "patternNumber": 19,
    "slug": "divide-and-conquer",
    "title": "Divide and Conquer",
    "difficulty": "Advanced",
    "estimatedMinutes": 130,
    "coreIdea": "Split in half (often O(log n) levels) × O(n) combine work = blazing O(n log n)!",
    "subtopicTitles": [
      "Divide",
      "Conquer",
      "Combine",
      "Merge Sort",
      "Quick Sort",
      "Recursive Decomposition",
      "Complexity Analysis (Master Theorem)"
    ],
    "batch": 5
  },
  {
    "id": "pat-20",
    "patternNumber": 20,
    "slug": "bit-manipulation",
    "title": "Bit Manipulation",
    "difficulty": "Intermediate",
    "estimatedMinutes": 130,
    "coreIdea": "Master the 5 magic bit identities — especially `x ^ x = 0`, `x & (x - 1)` (clears lowest set bit), and `1 << k` (bitmask).",
    "subtopicTitles": [
      "Binary Representation",
      "AND, OR, XOR, NOT",
      "Left and Right Shifts",
      "Set a Bit",
      "Clear a Bit",
      "Toggle a Bit",
      "Check a Bit",
      "Bit Masks",
      "Counting Set Bits",
      "XOR-Based Problems"
    ],
    "batch": 5
  }
];

export const LESSON_META: LessonMeta[] = [
  {
    "id": "cpp-1",
    "lessonNumber": 1,
    "slug": "introduction-to-cpp",
    "title": "Introduction to C++",
    "category": "Basics",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-2",
    "lessonNumber": 2,
    "slug": "installing-and-understanding-a-compiler",
    "title": "Installing and Understanding a Compiler",
    "category": "Basics",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-3",
    "lessonNumber": 3,
    "slug": "variables-and-data-types",
    "title": "Variables and Data Types",
    "category": "Basics",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-4",
    "lessonNumber": 4,
    "slug": "input-and-output",
    "title": "Input and Output",
    "category": "Basics",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-5",
    "lessonNumber": 5,
    "slug": "operators",
    "title": "Operators",
    "category": "Basics",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-6",
    "lessonNumber": 6,
    "slug": "conditional-statements",
    "title": "Conditional Statements",
    "category": "Control Flow",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-7",
    "lessonNumber": 7,
    "slug": "loops",
    "title": "Loops (for, while, do-while)",
    "category": "Control Flow",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-8",
    "lessonNumber": 8,
    "slug": "nested-loops",
    "title": "Nested Loops",
    "category": "Control Flow",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-9",
    "lessonNumber": 9,
    "slug": "functions",
    "title": "Functions",
    "category": "Core Structures",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-10",
    "lessonNumber": 10,
    "slug": "arrays",
    "title": "Arrays",
    "category": "Core Structures",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-11",
    "lessonNumber": 11,
    "slug": "strings",
    "title": "Strings",
    "category": "Core Structures",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-12",
    "lessonNumber": 12,
    "slug": "pointers-and-references",
    "title": "Pointers and References",
    "category": "Core Structures",
    "estimatedMinutes": 30
  },
  {
    "id": "cpp-13",
    "lessonNumber": 13,
    "slug": "structures",
    "title": "Structures (struct)",
    "category": "Core Structures",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-14",
    "lessonNumber": 14,
    "slug": "classes-and-objects",
    "title": "Classes and Objects",
    "category": "OOP",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-15",
    "lessonNumber": 15,
    "slug": "stl-introduction",
    "title": "STL Introduction",
    "category": "STL",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-16",
    "lessonNumber": 16,
    "slug": "vector",
    "title": "std::vector",
    "category": "STL",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-17",
    "lessonNumber": 17,
    "slug": "pair",
    "title": "std::pair",
    "category": "STL",
    "estimatedMinutes": 15
  },
  {
    "id": "cpp-18",
    "lessonNumber": 18,
    "slug": "stack-stl",
    "title": "std::stack",
    "category": "STL",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-19",
    "lessonNumber": 19,
    "slug": "queue-stl",
    "title": "std::queue",
    "category": "STL",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-20",
    "lessonNumber": 20,
    "slug": "map-and-unordered-map",
    "title": "map and unordered_map",
    "category": "STL",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-21",
    "lessonNumber": 21,
    "slug": "set-and-unordered-set",
    "title": "set and unordered_set",
    "category": "STL",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-22",
    "lessonNumber": 22,
    "slug": "sorting-stl-functions",
    "title": "Sorting STL Functions",
    "category": "STL",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-23",
    "lessonNumber": 23,
    "slug": "time-complexity",
    "title": "Time Complexity",
    "category": "Complexity",
    "estimatedMinutes": 25
  },
  {
    "id": "cpp-24",
    "lessonNumber": 24,
    "slug": "space-complexity",
    "title": "Space Complexity",
    "category": "Complexity",
    "estimatedMinutes": 20
  },
  {
    "id": "cpp-25",
    "lessonNumber": 25,
    "slug": "big-o-notation",
    "title": "Big O Notation",
    "category": "Complexity",
    "estimatedMinutes": 25
  }
];

export const QUIZ_META: QuizMeta[] = [
  {
    "id": "quiz-foundations-basics",
    "scope": "foundation",
    "passPercentage": 70
  },
  {
    "id": "quiz-pattern-arrays-window",
    "scope": "pattern",
    "passPercentage": 70
  },
  {
    "id": "quiz-pattern-search-stack-ll",
    "scope": "pattern",
    "passPercentage": 70
  },
  {
    "id": "quiz-pattern-advanced",
    "scope": "mixed",
    "passPercentage": 70
  },
  {
    "id": "final-assessment",
    "scope": "final-assessment",
    "passPercentage": 75
  }
];

export const PROBLEM_META: ProblemMeta[] = [
  {
    "id": "bf-1",
    "leetcodeNumber": 1512,
    "slug": "number-of-good-pairs",
    "title": "Number of Good Pairs",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-good-pairs/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Counting"
    ],
    "shortDescription": "Count pairs (i, j) with i < j where nums[i] == nums[j].",
    "isCompulsory": true
  },
  {
    "id": "bf-2",
    "leetcodeNumber": 1365,
    "slug": "how-many-numbers-are-smaller-than-the-current-number",
    "title": "How Many Numbers Are Smaller Than the Current Number",
    "leetcodeUrl": "https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Counting"
    ],
    "shortDescription": "For each element, count how many other elements are strictly smaller.",
    "isCompulsory": true
  },
  {
    "id": "bf-3",
    "leetcodeNumber": 2006,
    "slug": "count-number-of-pairs-with-absolute-difference-k",
    "title": "Count Number of Pairs With Absolute Difference K",
    "leetcodeUrl": "https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Count pairs (i, j) with i < j such that |nums[i] - nums[j]| == k.",
    "isCompulsory": true
  },
  {
    "id": "bf-4",
    "leetcodeNumber": 1534,
    "slug": "count-good-triplets",
    "title": "Count Good Triplets",
    "leetcodeUrl": "https://leetcode.com/problems/count-good-triplets/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Enumeration"
    ],
    "shortDescription": "Count triplets (i, j, k) meeting three pairwise absolute-difference bounds.",
    "isCompulsory": true
  },
  {
    "id": "bf-5",
    "leetcodeNumber": 1995,
    "slug": "count-special-quadruplets",
    "title": "Count Special Quadruplets",
    "leetcodeUrl": "https://leetcode.com/problems/count-special-quadruplets/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Enumeration"
    ],
    "shortDescription": "Count quadruplets a < b < c < d such that nums[a]+nums[b]+nums[c] == nums[d].",
    "isCompulsory": true
  },
  {
    "id": "bf-6",
    "leetcodeNumber": 1588,
    "slug": "sum-of-all-odd-length-subarrays",
    "title": "Sum of All Odd Length Subarrays",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-all-odd-length-subarrays/",
    "difficulty": "Easy",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Compute the sum of every contiguous subarray having odd length.",
    "isCompulsory": true
  },
  {
    "id": "bf-7",
    "leetcodeNumber": 1395,
    "slug": "count-number-of-teams",
    "title": "Count Number of Teams",
    "leetcodeUrl": "https://leetcode.com/problems/count-number-of-teams/",
    "difficulty": "Medium",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "shortDescription": "Count strictly increasing or decreasing triplets of soldiers' ratings.",
    "isCompulsory": true
  },
  {
    "id": "bf-8",
    "leetcodeNumber": 1814,
    "slug": "count-nice-pairs-in-an-array",
    "title": "Count Nice Pairs in an Array",
    "leetcodeUrl": "https://leetcode.com/problems/count-nice-pairs-in-an-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Count pairs where nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]).",
    "isCompulsory": true
  },
  {
    "id": "bf-9",
    "leetcodeNumber": 611,
    "slug": "valid-triangle-number",
    "title": "Valid Triangle Number",
    "leetcodeUrl": "https://leetcode.com/problems/valid-triangle-number/",
    "difficulty": "Medium",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Count triplets that can form non-degenerate triangles.",
    "isCompulsory": true
  },
  {
    "id": "bf-10",
    "leetcodeNumber": 493,
    "slug": "reverse-pairs",
    "title": "Reverse Pairs",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-pairs/",
    "difficulty": "Hard",
    "primaryPatternSlug": "brute-force",
    "tags": [
      "Array",
      "Divide and Conquer"
    ],
    "shortDescription": "Count pairs (i, j) with i < j and nums[i] > 2 * nums[j]. Start with brute force, then optimize via Merge Sort.",
    "isCompulsory": true
  },
  {
    "id": "at-1",
    "leetcodeNumber": 1920,
    "slug": "build-array-from-permutation",
    "title": "Build Array from Permutation",
    "leetcodeUrl": "https://leetcode.com/problems/build-array-from-permutation/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Simulation"
    ],
    "shortDescription": "Construct ans[i] = nums[nums[i]] for every valid index.",
    "isCompulsory": true
  },
  {
    "id": "at-2",
    "leetcodeNumber": 1480,
    "slug": "running-sum-of-1d-array",
    "title": "Running Sum of 1d Array",
    "leetcodeUrl": "https://leetcode.com/problems/running-sum-of-1d-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Compute cumulative sum at every index in a single forward scan.",
    "isCompulsory": true
  },
  {
    "id": "at-3",
    "leetcodeNumber": 485,
    "slug": "max-consecutive-ones",
    "title": "Max Consecutive Ones",
    "leetcodeUrl": "https://leetcode.com/problems/max-consecutive-ones/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array"
    ],
    "shortDescription": "Return the longest contiguous streak of 1s in a binary array.",
    "isCompulsory": true
  },
  {
    "id": "at-4",
    "leetcodeNumber": 1295,
    "slug": "find-numbers-with-even-number-of-digits",
    "title": "Find Numbers with Even Number of Digits",
    "leetcodeUrl": "https://leetcode.com/problems/find-numbers-with-even-number-of-digits/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Math"
    ],
    "shortDescription": "Count integers in the array that contain an even number of digits.",
    "isCompulsory": true
  },
  {
    "id": "at-5",
    "leetcodeNumber": 1431,
    "slug": "kids-with-the-greatest-number-of-candies",
    "title": "Kids With the Greatest Number of Candies",
    "leetcodeUrl": "https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array"
    ],
    "shortDescription": "Determine which kids can match or exceed the maximum candy count.",
    "isCompulsory": true
  },
  {
    "id": "at-6",
    "leetcodeNumber": 1299,
    "slug": "replace-elements-with-greatest-element-on-right-side",
    "title": "Replace Elements with Greatest Element on Right Side",
    "leetcodeUrl": "https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/",
    "difficulty": "Easy",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array"
    ],
    "shortDescription": "Replace each element with the greatest element strictly to its right using reverse traversal.",
    "isCompulsory": true
  },
  {
    "id": "at-7",
    "leetcodeNumber": 189,
    "slug": "rotate-array",
    "title": "Rotate Array",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Rotate an array right by k steps in-place.",
    "isCompulsory": true
  },
  {
    "id": "at-8",
    "leetcodeNumber": 238,
    "slug": "product-of-array-except-self",
    "title": "Product of Array Except Self",
    "leetcodeUrl": "https://leetcode.com/problems/product-of-array-except-self/",
    "difficulty": "Medium",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Compute product of all elements except nums[i] without division.",
    "isCompulsory": true
  },
  {
    "id": "at-9",
    "leetcodeNumber": 53,
    "slug": "maximum-subarray",
    "title": "Maximum Subarray",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-subarray/",
    "difficulty": "Medium",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Dynamic Programming"
    ],
    "shortDescription": "Find the contiguous subarray with the largest sum (Kadane's traversal).",
    "isCompulsory": true
  },
  {
    "id": "at-10",
    "leetcodeNumber": 41,
    "slug": "first-missing-positive",
    "title": "First Missing Positive",
    "leetcodeUrl": "https://leetcode.com/problems/first-missing-positive/",
    "difficulty": "Hard",
    "primaryPatternSlug": "array-traversal",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Find the smallest missing positive integer in O(n) time and O(1) space via cyclic placement.",
    "isCompulsory": true
  },
  {
    "id": "hs-1",
    "leetcodeNumber": 1,
    "slug": "two-sum",
    "title": "Two Sum",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Return indices of two numbers that add up to target.",
    "isCompulsory": true
  },
  {
    "id": "hs-2",
    "leetcodeNumber": 217,
    "slug": "contains-duplicate",
    "title": "Contains Duplicate",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Array",
      "Hash Set"
    ],
    "shortDescription": "Return true if any value appears at least twice.",
    "isCompulsory": true
  },
  {
    "id": "hs-3",
    "leetcodeNumber": 242,
    "slug": "valid-anagram",
    "title": "Valid Anagram",
    "leetcodeUrl": "https://leetcode.com/problems/valid-anagram/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "String",
      "Hash Table"
    ],
    "shortDescription": "Check if two strings are anagrams of each other.",
    "isCompulsory": true
  },
  {
    "id": "hs-4",
    "leetcodeNumber": 387,
    "slug": "first-unique-character-in-a-string",
    "title": "First Unique Character in a String",
    "leetcodeUrl": "https://leetcode.com/problems/first-unique-character-in-a-string/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "String",
      "Counting"
    ],
    "shortDescription": "Return the index of the first non-repeating character.",
    "isCompulsory": true
  },
  {
    "id": "hs-5",
    "leetcodeNumber": 349,
    "slug": "intersection-of-two-arrays",
    "title": "Intersection of Two Arrays",
    "leetcodeUrl": "https://leetcode.com/problems/intersection-of-two-arrays/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Array",
      "Hash Set"
    ],
    "shortDescription": "Return unique elements present in both arrays.",
    "isCompulsory": true
  },
  {
    "id": "hs-6",
    "leetcodeNumber": 383,
    "slug": "ransom-note",
    "title": "Ransom Note",
    "leetcodeUrl": "https://leetcode.com/problems/ransom-note/",
    "difficulty": "Easy",
    "primaryPatternSlug": "hashing",
    "tags": [
      "String",
      "Counting"
    ],
    "shortDescription": "Check if ransomNote can be built using characters from magazine.",
    "isCompulsory": true
  },
  {
    "id": "hs-7",
    "leetcodeNumber": 49,
    "slug": "group-anagrams",
    "title": "Group Anagrams",
    "leetcodeUrl": "https://leetcode.com/problems/group-anagrams/",
    "difficulty": "Medium",
    "primaryPatternSlug": "hashing",
    "tags": [
      "String",
      "Hash Table"
    ],
    "shortDescription": "Group strings that are anagrams together using a canonical key.",
    "isCompulsory": true
  },
  {
    "id": "hs-8",
    "leetcodeNumber": 128,
    "slug": "longest-consecutive-sequence",
    "title": "Longest Consecutive Sequence",
    "leetcodeUrl": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "difficulty": "Medium",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Array",
      "Hash Set"
    ],
    "shortDescription": "Find length of the longest consecutive integer sequence in O(n).",
    "isCompulsory": true
  },
  {
    "id": "hs-9",
    "leetcodeNumber": 347,
    "slug": "top-k-frequent-elements",
    "title": "Top K Frequent Elements",
    "leetcodeUrl": "https://leetcode.com/problems/top-k-frequent-elements/",
    "difficulty": "Medium",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Array",
      "Heap"
    ],
    "shortDescription": "Return the k most frequent elements.",
    "isCompulsory": true
  },
  {
    "id": "hs-10",
    "leetcodeNumber": 149,
    "slug": "max-points-on-a-line",
    "title": "Max Points on a Line",
    "leetcodeUrl": "https://leetcode.com/problems/max-points-on-a-line/",
    "difficulty": "Hard",
    "primaryPatternSlug": "hashing",
    "tags": [
      "Geometry",
      "Hash Table"
    ],
    "shortDescription": "Find the maximum number of points lying on the same straight line using normalized slopes.",
    "isCompulsory": true
  },
  {
    "id": "tp-1",
    "leetcodeNumber": 125,
    "slug": "valid-palindrome",
    "title": "Valid Palindrome",
    "leetcodeUrl": "https://leetcode.com/problems/valid-palindrome/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "String",
      "Two Pointers"
    ],
    "shortDescription": "Check if a string is a palindrome ignoring non-alphanumeric characters and case.",
    "isCompulsory": true
  },
  {
    "id": "tp-2",
    "leetcodeNumber": 344,
    "slug": "reverse-string",
    "title": "Reverse String",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-string/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "String",
      "Two Pointers"
    ],
    "shortDescription": "Reverse a character vector in-place using O(1) memory.",
    "isCompulsory": true
  },
  {
    "id": "tp-3",
    "leetcodeNumber": 283,
    "slug": "move-zeroes",
    "title": "Move Zeroes",
    "leetcodeUrl": "https://leetcode.com/problems/move-zeroes/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Move all zeroes to the end while keeping non-zero order intact.",
    "isCompulsory": true
  },
  {
    "id": "tp-4",
    "leetcodeNumber": 26,
    "slug": "remove-duplicates-from-sorted-array",
    "title": "Remove Duplicates from Sorted Array",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Remove duplicates in-place and return the unique count.",
    "isCompulsory": true
  },
  {
    "id": "tp-5",
    "leetcodeNumber": 27,
    "slug": "remove-element",
    "title": "Remove Element",
    "leetcodeUrl": "https://leetcode.com/problems/remove-element/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Remove all occurrences of val in-place.",
    "isCompulsory": true
  },
  {
    "id": "tp-6",
    "leetcodeNumber": 977,
    "slug": "squares-of-a-sorted-array",
    "title": "Squares of a Sorted Array",
    "leetcodeUrl": "https://leetcode.com/problems/squares-of-a-sorted-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Return sorted squares of a sorted array with possible negatives in O(n).",
    "isCompulsory": true
  },
  {
    "id": "tp-7",
    "leetcodeNumber": 167,
    "slug": "two-sum-ii-input-array-is-sorted",
    "title": "Two Sum II - Input Array Is Sorted",
    "leetcodeUrl": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "difficulty": "Medium",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Find 1-indexed pair summing to target in a sorted array with O(1) space.",
    "isCompulsory": true
  },
  {
    "id": "tp-8",
    "leetcodeNumber": 15,
    "slug": "3sum",
    "title": "3Sum",
    "leetcodeUrl": "https://leetcode.com/problems/3sum/",
    "difficulty": "Medium",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers",
      "Sorting"
    ],
    "shortDescription": "Return all unique triplets summing to zero.",
    "isCompulsory": true
  },
  {
    "id": "tp-9",
    "leetcodeNumber": 11,
    "slug": "container-with-most-water",
    "title": "Container With Most Water",
    "leetcodeUrl": "https://leetcode.com/problems/container-with-most-water/",
    "difficulty": "Medium",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers",
      "Greedy"
    ],
    "shortDescription": "Find two lines trapping the maximum amount of water.",
    "isCompulsory": true
  },
  {
    "id": "tp-10",
    "leetcodeNumber": 42,
    "slug": "trapping-rain-water",
    "title": "Trapping Rain Water",
    "leetcodeUrl": "https://leetcode.com/problems/trapping-rain-water/",
    "difficulty": "Hard",
    "primaryPatternSlug": "two-pointers",
    "tags": [
      "Array",
      "Two Pointers",
      "Stack"
    ],
    "shortDescription": "Compute total trapped rainwater between elevation bars.",
    "isCompulsory": true
  },
  {
    "id": "sw-1",
    "leetcodeNumber": 643,
    "slug": "maximum-average-subarray-i",
    "title": "Maximum Average Subarray I",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-average-subarray-i/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "Array",
      "Sliding Window"
    ],
    "shortDescription": "Find contiguous subarray of length k with the maximum average.",
    "isCompulsory": true
  },
  {
    "id": "sw-2",
    "leetcodeNumber": 1876,
    "slug": "substrings-of-size-three-with-distinct-characters",
    "title": "Substrings of Size Three with Distinct Characters",
    "leetcodeUrl": "https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Count substrings of length 3 where all characters are unique.",
    "isCompulsory": true
  },
  {
    "id": "sw-3",
    "leetcodeNumber": 219,
    "slug": "contains-duplicate-ii",
    "title": "Contains Duplicate II",
    "leetcodeUrl": "https://leetcode.com/problems/contains-duplicate-ii/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "Array",
      "Hash Set"
    ],
    "shortDescription": "Check if duplicate values appear within distance k.",
    "isCompulsory": true
  },
  {
    "id": "sw-4",
    "leetcodeNumber": 1984,
    "slug": "minimum-difference-between-highest-and-lowest-of-k-scores",
    "title": "Minimum Difference Between Highest and Lowest of K Scores",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "Array",
      "Sorting"
    ],
    "shortDescription": "Sort and slide a window of size k to minimize max - min.",
    "isCompulsory": true
  },
  {
    "id": "sw-5",
    "leetcodeNumber": 2269,
    "slug": "find-the-k-beauty-of-a-number",
    "title": "Find the K-Beauty of a Number",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-k-beauty-of-a-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Count length-k digit substrings that divide the integer num.",
    "isCompulsory": true
  },
  {
    "id": "sw-6",
    "leetcodeNumber": 2379,
    "slug": "minimum-recolors-to-get-k-consecutive-black-blocks",
    "title": "Minimum Recolors to Get K Consecutive Black Blocks",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Find minimum 'W' blocks inside any fixed window of size k.",
    "isCompulsory": true
  },
  {
    "id": "sw-7",
    "leetcodeNumber": 3,
    "slug": "longest-substring-without-repeating-characters",
    "title": "Longest Substring Without Repeating Characters",
    "leetcodeUrl": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Hash Table"
    ],
    "shortDescription": "Length of longest substring containing no duplicate characters.",
    "isCompulsory": true
  },
  {
    "id": "sw-8",
    "leetcodeNumber": 209,
    "slug": "minimum-size-subarray-sum",
    "title": "Minimum Size Subarray Sum",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-size-subarray-sum/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "Array",
      "Sliding Window"
    ],
    "shortDescription": "Smallest contiguous subarray of positive ints with sum >= target.",
    "isCompulsory": true
  },
  {
    "id": "sw-9",
    "leetcodeNumber": 424,
    "slug": "longest-repeating-character-replacement",
    "title": "Longest Repeating Character Replacement",
    "leetcodeUrl": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Longest substring convertible to one letter with at most k replacements.",
    "isCompulsory": true
  },
  {
    "id": "sw-10",
    "leetcodeNumber": 76,
    "slug": "minimum-window-substring",
    "title": "Minimum Window Substring",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-window-substring/",
    "difficulty": "Hard",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Hash Table"
    ],
    "shortDescription": "Smallest substring of s containing all characters of t.",
    "isCompulsory": true
  },
  {
    "id": "sw-ex1",
    "leetcodeNumber": 567,
    "slug": "permutation-in-string",
    "title": "Permutation in String",
    "leetcodeUrl": "https://leetcode.com/problems/permutation-in-string/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Check if s2 contains any permutation of s1.",
    "isCompulsory": false
  },
  {
    "id": "sw-ex2",
    "leetcodeNumber": 438,
    "slug": "find-all-anagrams-in-a-string",
    "title": "Find All Anagrams in a String",
    "leetcodeUrl": "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sliding-window",
    "tags": [
      "String",
      "Sliding Window"
    ],
    "shortDescription": "Return all start indices of s1's anagrams in s2.",
    "isCompulsory": false
  },
  {
    "id": "ps-1",
    "leetcodeNumber": 303,
    "slug": "range-sum-query-immutable",
    "title": "Range Sum Query - Immutable",
    "leetcodeUrl": "https://leetcode.com/problems/range-sum-query-immutable/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Precompute prefix sums to answer multiple range sum queries in O(1).",
    "isCompulsory": true
  },
  {
    "id": "ps-2",
    "leetcodeNumber": 724,
    "slug": "find-pivot-index",
    "title": "Find Pivot Index",
    "leetcodeUrl": "https://leetcode.com/problems/find-pivot-index/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Find leftmost index where left sum strictly equals right sum.",
    "isCompulsory": true
  },
  {
    "id": "ps-3",
    "leetcodeNumber": 1732,
    "slug": "find-the-highest-altitude",
    "title": "Find the Highest Altitude",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-highest-altitude/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Find highest point reached by accumulating altitude gain deltas.",
    "isCompulsory": true
  },
  {
    "id": "ps-4",
    "leetcodeNumber": 1413,
    "slug": "minimum-value-to-get-positive-step-by-step-sum",
    "title": "Minimum Value to Get Positive Step by Step Sum",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Find smallest positive start value keeping every prefix sum >= 1.",
    "isCompulsory": true
  },
  {
    "id": "ps-5",
    "leetcodeNumber": 1991,
    "slug": "find-the-middle-index-in-array",
    "title": "Find the Middle Index in Array",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-middle-index-in-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Return the leftmost equilibrium index where left and right totals match.",
    "isCompulsory": true
  },
  {
    "id": "ps-6",
    "leetcodeNumber": 2574,
    "slug": "left-and-right-sum-differences",
    "title": "Left and Right Sum Differences",
    "leetcodeUrl": "https://leetcode.com/problems/left-and-right-sum-differences/",
    "difficulty": "Easy",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Build array of |leftSum[i] - rightSum[i]|.",
    "isCompulsory": true
  },
  {
    "id": "ps-7",
    "leetcodeNumber": 560,
    "slug": "subarray-sum-equals-k",
    "title": "Subarray Sum Equals K",
    "leetcodeUrl": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "difficulty": "Medium",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Count contiguous subarrays summing to k (includes negatives!).",
    "isCompulsory": true
  },
  {
    "id": "ps-8",
    "leetcodeNumber": 525,
    "slug": "contiguous-array",
    "title": "Contiguous Array",
    "leetcodeUrl": "https://leetcode.com/problems/contiguous-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Hash Table"
    ],
    "shortDescription": "Longest subarray with equal count of 0s and 1s.",
    "isCompulsory": true
  },
  {
    "id": "ps-9",
    "leetcodeNumber": 974,
    "slug": "subarray-sums-divisible-by-k",
    "title": "Subarray Sums Divisible by K",
    "leetcodeUrl": "https://leetcode.com/problems/subarray-sums-divisible-by-k/",
    "difficulty": "Medium",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Array",
      "Prefix Sum"
    ],
    "shortDescription": "Count subarrays whose sum is divisible by k using normalized remainders.",
    "isCompulsory": true
  },
  {
    "id": "ps-10",
    "leetcodeNumber": 1074,
    "slug": "number-of-submatrices-that-sum-to-target",
    "title": "Number of Submatrices That Sum to Target",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-submatrices-that-sum-to-target/",
    "difficulty": "Hard",
    "primaryPatternSlug": "prefix-sum",
    "tags": [
      "Matrix",
      "Hash Table"
    ],
    "shortDescription": "Extend 1D Subarray Sum Equals K to 2D submatrices.",
    "isCompulsory": true
  },
  {
    "id": "so-1",
    "leetcodeNumber": 88,
    "slug": "merge-sorted-array",
    "title": "Merge Sorted Array",
    "leetcodeUrl": "https://leetcode.com/problems/merge-sorted-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Merge nums2 into nums1 in sorted order in-place.",
    "isCompulsory": true
  },
  {
    "id": "so-2",
    "leetcodeNumber": 169,
    "slug": "majority-element",
    "title": "Majority Element",
    "leetcodeUrl": "https://leetcode.com/problems/majority-element/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Sorting"
    ],
    "shortDescription": "Find the element appearing more than n/2 times.",
    "isCompulsory": true
  },
  {
    "id": "so-3",
    "leetcodeNumber": 268,
    "slug": "missing-number",
    "title": "Missing Number",
    "leetcodeUrl": "https://leetcode.com/problems/missing-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Bit Manipulation"
    ],
    "shortDescription": "Find the missing integer from [0..n].",
    "isCompulsory": true
  },
  {
    "id": "so-4",
    "leetcodeNumber": 1200,
    "slug": "minimum-absolute-difference",
    "title": "Minimum Absolute Difference",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-absolute-difference/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Sorting"
    ],
    "shortDescription": "Return all pairs having the minimum absolute difference.",
    "isCompulsory": true
  },
  {
    "id": "so-5",
    "leetcodeNumber": 1051,
    "slug": "height-checker",
    "title": "Height Checker",
    "leetcodeUrl": "https://leetcode.com/problems/height-checker/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Counting Sort"
    ],
    "shortDescription": "Count indices where heights differ from sorted expected order.",
    "isCompulsory": true
  },
  {
    "id": "so-6",
    "leetcodeNumber": 1356,
    "slug": "sort-integers-by-the-number-of-1-bits",
    "title": "Sort Integers by The Number of 1 Bits",
    "leetcodeUrl": "https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/",
    "difficulty": "Easy",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Sorting",
      "Bit Manipulation"
    ],
    "shortDescription": "Sort with a custom comparator using popcount then value.",
    "isCompulsory": true
  },
  {
    "id": "so-7",
    "leetcodeNumber": 56,
    "slug": "merge-intervals",
    "title": "Merge Intervals",
    "leetcodeUrl": "https://leetcode.com/problems/merge-intervals/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Intervals"
    ],
    "shortDescription": "Sort by start time and merge all overlapping intervals.",
    "isCompulsory": true
  },
  {
    "id": "so-8",
    "leetcodeNumber": 75,
    "slug": "sort-colors",
    "title": "Sort Colors",
    "leetcodeUrl": "https://leetcode.com/problems/sort-colors/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Two Pointers"
    ],
    "shortDescription": "Sort 0s, 1s, and 2s in a single pass (Dutch National Flag).",
    "isCompulsory": true
  },
  {
    "id": "so-9",
    "leetcodeNumber": 179,
    "slug": "largest-number",
    "title": "Largest Number",
    "leetcodeUrl": "https://leetcode.com/problems/largest-number/",
    "difficulty": "Medium",
    "primaryPatternSlug": "sorting",
    "tags": [
      "String",
      "Custom Comparator"
    ],
    "shortDescription": "Arrange integers to form the largest possible concatenated number.",
    "isCompulsory": true
  },
  {
    "id": "so-10",
    "leetcodeNumber": 164,
    "slug": "maximum-gap",
    "title": "Maximum Gap",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-gap/",
    "difficulty": "Hard",
    "primaryPatternSlug": "sorting",
    "tags": [
      "Array",
      "Bucket Sort"
    ],
    "shortDescription": "Find maximum difference between successive sorted elements in O(n).",
    "isCompulsory": true
  },
  {
    "id": "bs-1",
    "leetcodeNumber": 704,
    "slug": "binary-search",
    "title": "Binary Search",
    "leetcodeUrl": "https://leetcode.com/problems/binary-search/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Classic O(log n) target lookup in a sorted array.",
    "isCompulsory": true
  },
  {
    "id": "bs-2",
    "leetcodeNumber": 35,
    "slug": "search-insert-position",
    "title": "Search Insert Position",
    "leetcodeUrl": "https://leetcode.com/problems/search-insert-position/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Return target index or where it should be inserted (lower bound).",
    "isCompulsory": true
  },
  {
    "id": "bs-3",
    "leetcodeNumber": 278,
    "slug": "first-bad-version",
    "title": "First Bad Version",
    "leetcodeUrl": "https://leetcode.com/problems/first-bad-version/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Binary Search"
    ],
    "shortDescription": "Find the first failing version using minimal API calls.",
    "isCompulsory": true
  },
  {
    "id": "bs-4",
    "leetcodeNumber": 374,
    "slug": "guess-number-higher-or-lower",
    "title": "Guess Number Higher or Lower",
    "leetcodeUrl": "https://leetcode.com/problems/guess-number-higher-or-lower/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Binary Search"
    ],
    "shortDescription": "Locate the picked number from 1..n in O(log n) guesses.",
    "isCompulsory": true
  },
  {
    "id": "bs-5",
    "leetcodeNumber": 69,
    "slug": "sqrtx",
    "title": "Sqrt(x)",
    "leetcodeUrl": "https://leetcode.com/problems/sqrtx/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Math",
      "Binary Search"
    ],
    "shortDescription": "Compute integer floor square root using binary search on answer.",
    "isCompulsory": true
  },
  {
    "id": "bs-6",
    "leetcodeNumber": 744,
    "slug": "find-smallest-letter-greater-than-target",
    "title": "Find Smallest Letter Greater Than Target",
    "leetcodeUrl": "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
    "difficulty": "Easy",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Circular upper-bound lookup over sorted characters.",
    "isCompulsory": true
  },
  {
    "id": "bs-7",
    "leetcodeNumber": 34,
    "slug": "find-first-and-last-position-of-element-in-sorted-array",
    "title": "Find First and Last Position of Element in Sorted Array",
    "leetcodeUrl": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Find starting and ending indices of target in O(log n).",
    "isCompulsory": true
  },
  {
    "id": "bs-8",
    "leetcodeNumber": 33,
    "slug": "search-in-rotated-sorted-array",
    "title": "Search in Rotated Sorted Array",
    "leetcodeUrl": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Search a target in a rotated distinct sorted array in O(log n).",
    "isCompulsory": true
  },
  {
    "id": "bs-9",
    "leetcodeNumber": 875,
    "slug": "koko-eating-bananas",
    "title": "Koko Eating Bananas",
    "leetcodeUrl": "https://leetcode.com/problems/koko-eating-bananas/",
    "difficulty": "Medium",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "BS on Answer"
    ],
    "shortDescription": "Find minimum eating speed finishing all piles within h hours.",
    "isCompulsory": true
  },
  {
    "id": "bs-10",
    "leetcodeNumber": 4,
    "slug": "median-of-two-sorted-arrays",
    "title": "Median of Two Sorted Arrays",
    "leetcodeUrl": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "difficulty": "Hard",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Array",
      "Binary Search"
    ],
    "shortDescription": "Partition two sorted arrays in O(log(min(m,n))) to find median.",
    "isCompulsory": true
  },
  {
    "id": "bs-ex1",
    "leetcodeNumber": 1011,
    "slug": "capacity-to-ship-packages-within-d-days",
    "title": "Capacity To Ship Packages Within D Days",
    "leetcodeUrl": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "difficulty": "Medium",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "BS on Answer"
    ],
    "shortDescription": "Find minimum ship weight capacity to ship within given days.",
    "isCompulsory": false
  },
  {
    "id": "bs-ex2",
    "leetcodeNumber": 74,
    "slug": "search-a-2d-matrix",
    "title": "Search a 2D Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/search-a-2d-matrix/",
    "difficulty": "Medium",
    "primaryPatternSlug": "binary-search",
    "tags": [
      "Matrix",
      "Binary Search"
    ],
    "shortDescription": "Binary search a globally sorted matrix in O(log(m*n)).",
    "isCompulsory": false
  },
  {
    "id": "st-1",
    "leetcodeNumber": 20,
    "slug": "valid-parentheses",
    "title": "Valid Parentheses",
    "leetcodeUrl": "https://leetcode.com/problems/valid-parentheses/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "String",
      "Stack"
    ],
    "shortDescription": "Verify every opening bracket is matched in proper LIFO order.",
    "isCompulsory": true
  },
  {
    "id": "st-2",
    "leetcodeNumber": 1047,
    "slug": "remove-all-adjacent-duplicates-in-string",
    "title": "Remove All Adjacent Duplicates In String",
    "leetcodeUrl": "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "String",
      "Stack"
    ],
    "shortDescription": "Repeatedly cancel matching adjacent letters using a stack.",
    "isCompulsory": true
  },
  {
    "id": "st-3",
    "leetcodeNumber": 496,
    "slug": "next-greater-element-i",
    "title": "Next Greater Element I",
    "leetcodeUrl": "https://leetcode.com/problems/next-greater-element-i/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "Array",
      "Monotonic Stack"
    ],
    "shortDescription": "Precompute next greater values using a monotonic decreasing stack.",
    "isCompulsory": true
  },
  {
    "id": "st-4",
    "leetcodeNumber": 844,
    "slug": "backspace-string-compare",
    "title": "Backspace String Compare",
    "leetcodeUrl": "https://leetcode.com/problems/backspace-string-compare/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "String",
      "Stack"
    ],
    "shortDescription": "Compare two strings after applying '#' backspace edits.",
    "isCompulsory": true
  },
  {
    "id": "st-5",
    "leetcodeNumber": 1614,
    "slug": "maximum-nesting-depth-of-the-parentheses",
    "title": "Maximum Nesting Depth of the Parentheses",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "String",
      "Stack"
    ],
    "shortDescription": "Track max open parenthesis depth across a valid expression.",
    "isCompulsory": true
  },
  {
    "id": "st-6",
    "leetcodeNumber": 682,
    "slug": "baseball-game",
    "title": "Baseball Game",
    "leetcodeUrl": "https://leetcode.com/problems/baseball-game/",
    "difficulty": "Easy",
    "primaryPatternSlug": "stack",
    "tags": [
      "Array",
      "Stack"
    ],
    "shortDescription": "Simulate score operations with C (pop), D (double), + (sum top 2).",
    "isCompulsory": true
  },
  {
    "id": "st-7",
    "leetcodeNumber": 155,
    "slug": "min-stack",
    "title": "Min Stack",
    "leetcodeUrl": "https://leetcode.com/problems/min-stack/",
    "difficulty": "Medium",
    "primaryPatternSlug": "stack",
    "tags": [
      "Design",
      "Stack"
    ],
    "shortDescription": "Design a stack supporting push, pop, top, and getMin in O(1).",
    "isCompulsory": true
  },
  {
    "id": "st-8",
    "leetcodeNumber": 739,
    "slug": "daily-temperatures",
    "title": "Daily Temperatures",
    "leetcodeUrl": "https://leetcode.com/problems/daily-temperatures/",
    "difficulty": "Medium",
    "primaryPatternSlug": "stack",
    "tags": [
      "Array",
      "Monotonic Stack"
    ],
    "shortDescription": "For each day, find how many days until a warmer temperature.",
    "isCompulsory": true
  },
  {
    "id": "st-9",
    "leetcodeNumber": 150,
    "slug": "evaluate-reverse-polish-notation",
    "title": "Evaluate Reverse Polish Notation",
    "leetcodeUrl": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "difficulty": "Medium",
    "primaryPatternSlug": "stack",
    "tags": [
      "Array",
      "Stack"
    ],
    "shortDescription": "Evaluate a postfix arithmetic expression using a stack.",
    "isCompulsory": true
  },
  {
    "id": "st-10",
    "leetcodeNumber": 84,
    "slug": "largest-rectangle-in-histogram",
    "title": "Largest Rectangle in Histogram",
    "leetcodeUrl": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "difficulty": "Hard",
    "primaryPatternSlug": "stack",
    "tags": [
      "Array",
      "Monotonic Stack"
    ],
    "shortDescription": "Find largest rectangular area in histogram bars in O(n).",
    "isCompulsory": true
  },
  {
    "id": "qu-1",
    "leetcodeNumber": 933,
    "slug": "number-of-recent-calls",
    "title": "Number of Recent Calls",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-recent-calls/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Design",
      "Queue"
    ],
    "shortDescription": "Count requests received in the sliding window [t - 3000, t].",
    "isCompulsory": true
  },
  {
    "id": "qu-2",
    "leetcodeNumber": 225,
    "slug": "implement-stack-using-queues",
    "title": "Implement Stack using Queues",
    "leetcodeUrl": "https://leetcode.com/problems/implement-stack-using-queues/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Design",
      "Queue"
    ],
    "shortDescription": "Simulate LIFO stack operations using FIFO queue(s).",
    "isCompulsory": true
  },
  {
    "id": "qu-3",
    "leetcodeNumber": 232,
    "slug": "implement-queue-using-stacks",
    "title": "Implement Queue using Stacks",
    "leetcodeUrl": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Design",
      "Stack"
    ],
    "shortDescription": "Simulate FIFO queue operations in amortized O(1) using two stacks.",
    "isCompulsory": true
  },
  {
    "id": "qu-4",
    "leetcodeNumber": 1700,
    "slug": "number-of-students-unable-to-eat-lunch",
    "title": "Number of Students Unable to Eat Lunch",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Queue",
      "Simulation"
    ],
    "shortDescription": "Simulate student queue cycling around sandwich preferences.",
    "isCompulsory": true
  },
  {
    "id": "qu-5",
    "leetcodeNumber": 2073,
    "slug": "time-needed-to-buy-tickets",
    "title": "Time Needed to Buy Tickets",
    "leetcodeUrl": "https://leetcode.com/problems/time-needed-to-buy-tickets/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Queue",
      "Simulation"
    ],
    "shortDescription": "Determine seconds until person k finishes buying tickets.",
    "isCompulsory": true
  },
  {
    "id": "qu-6",
    "leetcodeNumber": 1046,
    "slug": "last-stone-weight",
    "title": "Last Stone Weight",
    "leetcodeUrl": "https://leetcode.com/problems/last-stone-weight/",
    "difficulty": "Easy",
    "primaryPatternSlug": "queue",
    "tags": [
      "Heap",
      "Priority Queue"
    ],
    "shortDescription": "Repeatedly smash the two heaviest stones using a max-heap.",
    "isCompulsory": true
  },
  {
    "id": "qu-7",
    "leetcodeNumber": 622,
    "slug": "design-circular-queue",
    "title": "Design Circular Queue",
    "leetcodeUrl": "https://leetcode.com/problems/design-circular-queue/",
    "difficulty": "Medium",
    "primaryPatternSlug": "queue",
    "tags": [
      "Design",
      "Queue"
    ],
    "shortDescription": "Implement fixed-size ring buffer circular queue with modulo indexing.",
    "isCompulsory": true
  },
  {
    "id": "qu-8",
    "leetcodeNumber": 649,
    "slug": "dota2-senate",
    "title": "Dota2 Senate",
    "leetcodeUrl": "https://leetcode.com/problems/dota2-senate/",
    "difficulty": "Medium",
    "primaryPatternSlug": "queue",
    "tags": [
      "Queue",
      "Greedy"
    ],
    "shortDescription": "Simulate round-by-round voting bans with two queues.",
    "isCompulsory": true
  },
  {
    "id": "qu-9",
    "leetcodeNumber": 215,
    "slug": "kth-largest-element-in-an-array",
    "title": "Kth Largest Element in an Array",
    "leetcodeUrl": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "queue",
    "tags": [
      "Heap",
      "Priority Queue"
    ],
    "shortDescription": "Find kth largest element using a bounded min-heap of size k.",
    "isCompulsory": true
  },
  {
    "id": "qu-10",
    "leetcodeNumber": 239,
    "slug": "sliding-window-maximum",
    "title": "Sliding Window Maximum",
    "leetcodeUrl": "https://leetcode.com/problems/sliding-window-maximum/",
    "difficulty": "Hard",
    "primaryPatternSlug": "queue",
    "tags": [
      "Deque",
      "Monotonic Queue"
    ],
    "shortDescription": "Track max inside every size-k window in O(n) using a monotonic deque.",
    "isCompulsory": true
  },
  {
    "id": "rc-1",
    "leetcodeNumber": 509,
    "slug": "fibonacci-number",
    "title": "Fibonacci Number",
    "leetcodeUrl": "https://leetcode.com/problems/fibonacci-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Math"
    ],
    "shortDescription": "Compute the nth Fibonacci number — foundational recursion tree problem.",
    "isCompulsory": true
  },
  {
    "id": "rc-2",
    "leetcodeNumber": 231,
    "slug": "power-of-two",
    "title": "Power of Two",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-two/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Bit Manipulation"
    ],
    "shortDescription": "Check if n is a power of two (base case n==1, recurse n/2).",
    "isCompulsory": true
  },
  {
    "id": "rc-3",
    "leetcodeNumber": 326,
    "slug": "power-of-three",
    "title": "Power of Three",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-three/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Math"
    ],
    "shortDescription": "Determine if n is a power of three recursively.",
    "isCompulsory": true
  },
  {
    "id": "rc-4",
    "leetcodeNumber": 342,
    "slug": "power-of-four",
    "title": "Power of Four",
    "leetcodeUrl": "https://leetcode.com/problems/power-of-four/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Math"
    ],
    "shortDescription": "Determine if n is a power of four recursively.",
    "isCompulsory": true
  },
  {
    "id": "rc-5",
    "leetcodeNumber": 104,
    "slug": "maximum-depth-of-binary-tree",
    "title": "Maximum Depth of Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Tree",
      "Recursion"
    ],
    "shortDescription": "Return height of a binary tree as 1 + max(left, right).",
    "isCompulsory": true
  },
  {
    "id": "rc-6",
    "leetcodeNumber": 226,
    "slug": "invert-binary-tree",
    "title": "Invert Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/invert-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Tree",
      "Recursion"
    ],
    "shortDescription": "Swap left and right subtrees recursively.",
    "isCompulsory": true
  },
  {
    "id": "rc-7",
    "leetcodeNumber": 50,
    "slug": "powx-n",
    "title": "Pow(x, n)",
    "leetcodeUrl": "https://leetcode.com/problems/powx-n/",
    "difficulty": "Medium",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Divide and Conquer"
    ],
    "shortDescription": "Compute x^n in O(log n) handling negative exponents safely.",
    "isCompulsory": true
  },
  {
    "id": "rc-8",
    "leetcodeNumber": 779,
    "slug": "k-th-symbol-in-grammar",
    "title": "K-th Symbol in Grammar",
    "leetcodeUrl": "https://leetcode.com/problems/k-th-symbol-in-grammar/",
    "difficulty": "Medium",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Bit Manipulation"
    ],
    "shortDescription": "Find kth symbol in row n by mapping back to its parent in row n-1.",
    "isCompulsory": true
  },
  {
    "id": "rc-9",
    "leetcodeNumber": 1823,
    "slug": "find-the-winner-of-the-circular-game",
    "title": "Find the Winner of the Circular Game",
    "leetcodeUrl": "https://leetcode.com/problems/find-the-winner-of-the-circular-game/",
    "difficulty": "Medium",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "Queue"
    ],
    "shortDescription": "Solve Josephus elimination recursively in O(n) time.",
    "isCompulsory": true
  },
  {
    "id": "rc-10",
    "leetcodeNumber": 273,
    "slug": "integer-to-english-words",
    "title": "Integer to English Words",
    "leetcodeUrl": "https://leetcode.com/problems/integer-to-english-words/",
    "difficulty": "Hard",
    "primaryPatternSlug": "recursion",
    "tags": [
      "Recursion",
      "String"
    ],
    "shortDescription": "Recursively decompose large integers into English words.",
    "isCompulsory": true
  },
  {
    "id": "bt-1",
    "leetcodeNumber": 257,
    "slug": "binary-tree-paths",
    "title": "Binary Tree Paths",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-paths/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Tree",
      "Backtracking"
    ],
    "shortDescription": "Return all root-to-leaf paths using push/pop backtracking.",
    "isCompulsory": true
  },
  {
    "id": "bt-2",
    "leetcodeNumber": 401,
    "slug": "binary-watch",
    "title": "Binary Watch",
    "leetcodeUrl": "https://leetcode.com/problems/binary-watch/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Backtracking",
      "Bit Manipulation"
    ],
    "shortDescription": "Enumerate all valid times with exactly turnedOn LEDs lit.",
    "isCompulsory": true
  },
  {
    "id": "bt-3",
    "leetcodeNumber": 1863,
    "slug": "sum-of-all-subset-xor-totals",
    "title": "Sum of All Subset XOR Totals",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-all-subset-xor-totals/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Backtracking",
      "Bit Manipulation"
    ],
    "shortDescription": "Explore include/exclude choices to sum XOR of every subset.",
    "isCompulsory": true
  },
  {
    "id": "bt-4",
    "leetcodeNumber": 112,
    "slug": "path-sum",
    "title": "Path Sum",
    "leetcodeUrl": "https://leetcode.com/problems/path-sum/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Check if a root-to-leaf path sums to targetSum.",
    "isCompulsory": true
  },
  {
    "id": "bt-5",
    "leetcodeNumber": 100,
    "slug": "same-tree",
    "title": "Same Tree",
    "leetcodeUrl": "https://leetcode.com/problems/same-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Tree",
      "Recursion"
    ],
    "shortDescription": "Recursively check structural and value equality of two binary trees.",
    "isCompulsory": true
  },
  {
    "id": "bt-6",
    "leetcodeNumber": 101,
    "slug": "symmetric-tree",
    "title": "Symmetric Tree",
    "leetcodeUrl": "https://leetcode.com/problems/symmetric-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Tree",
      "Recursion"
    ],
    "shortDescription": "Verify left and right subtrees are mirror images.",
    "isCompulsory": true
  },
  {
    "id": "bt-7",
    "leetcodeNumber": 78,
    "slug": "subsets",
    "title": "Subsets",
    "leetcodeUrl": "https://leetcode.com/problems/subsets/",
    "difficulty": "Medium",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Array",
      "Backtracking"
    ],
    "shortDescription": "Generate the complete power set using Choose-Explore-Unchoose.",
    "isCompulsory": true
  },
  {
    "id": "bt-8",
    "leetcodeNumber": 46,
    "slug": "permutations",
    "title": "Permutations",
    "leetcodeUrl": "https://leetcode.com/problems/permutations/",
    "difficulty": "Medium",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Array",
      "Backtracking"
    ],
    "shortDescription": "Generate all n! orderings of distinct integers.",
    "isCompulsory": true
  },
  {
    "id": "bt-9",
    "leetcodeNumber": 39,
    "slug": "combination-sum",
    "title": "Combination Sum",
    "leetcodeUrl": "https://leetcode.com/problems/combination-sum/",
    "difficulty": "Medium",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Array",
      "Backtracking"
    ],
    "shortDescription": "Find unique combinations summing to target with unlimited reuse.",
    "isCompulsory": true
  },
  {
    "id": "bt-10",
    "leetcodeNumber": 51,
    "slug": "n-queens",
    "title": "N-Queens",
    "leetcodeUrl": "https://leetcode.com/problems/n-queens/",
    "difficulty": "Hard",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Backtracking",
      "Matrix"
    ],
    "shortDescription": "Place n queens on an n×n board with no attacks using column/diagonal pruning.",
    "isCompulsory": true
  },
  {
    "id": "bt-ex1",
    "leetcodeNumber": 79,
    "slug": "word-search",
    "title": "Word Search",
    "leetcodeUrl": "https://leetcode.com/problems/word-search/",
    "difficulty": "Medium",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Matrix",
      "Backtracking"
    ],
    "shortDescription": "Check if a word exists in a grid via adjacent non-reused cells.",
    "isCompulsory": false
  },
  {
    "id": "bt-ex2",
    "leetcodeNumber": 22,
    "slug": "generate-parentheses",
    "title": "Generate Parentheses",
    "leetcodeUrl": "https://leetcode.com/problems/generate-parentheses/",
    "difficulty": "Medium",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "String",
      "Backtracking"
    ],
    "shortDescription": "Generate all well-formed parentheses combinations for n pairs.",
    "isCompulsory": false
  },
  {
    "id": "bt-ex3",
    "leetcodeNumber": 37,
    "slug": "sudoku-solver",
    "title": "Sudoku Solver",
    "leetcodeUrl": "https://leetcode.com/problems/sudoku-solver/",
    "difficulty": "Hard",
    "primaryPatternSlug": "backtracking",
    "tags": [
      "Matrix",
      "Backtracking"
    ],
    "shortDescription": "Fill empty Sudoku cells obeying row, column, and 3×3 box constraints.",
    "isCompulsory": false
  },
  {
    "id": "ll-1",
    "leetcodeNumber": 206,
    "slug": "reverse-linked-list",
    "title": "Reverse Linked List",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-linked-list/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List"
    ],
    "shortDescription": "Reverse a singly linked list iteratively or recursively in O(1) extra space.",
    "isCompulsory": true
  },
  {
    "id": "ll-2",
    "leetcodeNumber": 876,
    "slug": "middle-of-the-linked-list",
    "title": "Middle of the Linked List",
    "leetcodeUrl": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Two Pointers"
    ],
    "shortDescription": "Find middle node using slow/fast pointers.",
    "isCompulsory": true
  },
  {
    "id": "ll-3",
    "leetcodeNumber": 141,
    "slug": "linked-list-cycle",
    "title": "Linked List Cycle",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Two Pointers"
    ],
    "shortDescription": "Detect cycle using Floyd's tortoise and hare algorithm.",
    "isCompulsory": true
  },
  {
    "id": "ll-4",
    "leetcodeNumber": 21,
    "slug": "merge-two-sorted-lists",
    "title": "Merge Two Sorted Lists",
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List"
    ],
    "shortDescription": "Merge two sorted lists cleanly using a dummy sentinel node.",
    "isCompulsory": true
  },
  {
    "id": "ll-5",
    "leetcodeNumber": 83,
    "slug": "remove-duplicates-from-sorted-list",
    "title": "Remove Duplicates from Sorted List",
    "leetcodeUrl": "https://leetcode.com/problems/remove-duplicates-from-sorted-list/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List"
    ],
    "shortDescription": "Skip adjacent duplicate nodes in a sorted linked list.",
    "isCompulsory": true
  },
  {
    "id": "ll-6",
    "leetcodeNumber": 203,
    "slug": "remove-linked-list-elements",
    "title": "Remove Linked List Elements",
    "leetcodeUrl": "https://leetcode.com/problems/remove-linked-list-elements/",
    "difficulty": "Easy",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List"
    ],
    "shortDescription": "Delete all nodes matching val safely with a dummy node.",
    "isCompulsory": true
  },
  {
    "id": "ll-7",
    "leetcodeNumber": 19,
    "slug": "remove-nth-node-from-end-of-list",
    "title": "Remove Nth Node From End of List",
    "leetcodeUrl": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "difficulty": "Medium",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Two Pointers"
    ],
    "shortDescription": "Use a fixed gap of n nodes between fast and slow pointers.",
    "isCompulsory": true
  },
  {
    "id": "ll-8",
    "leetcodeNumber": 2,
    "slug": "add-two-numbers",
    "title": "Add Two Numbers",
    "leetcodeUrl": "https://leetcode.com/problems/add-two-numbers/",
    "difficulty": "Medium",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Math"
    ],
    "shortDescription": "Sum two reversed-digit linked lists propagating carry.",
    "isCompulsory": true
  },
  {
    "id": "ll-9",
    "leetcodeNumber": 142,
    "slug": "linked-list-cycle-ii",
    "title": "Linked List Cycle II",
    "leetcodeUrl": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "difficulty": "Medium",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Two Pointers"
    ],
    "shortDescription": "Locate the exact node where the cycle begins.",
    "isCompulsory": true
  },
  {
    "id": "ll-10",
    "leetcodeNumber": 23,
    "slug": "merge-k-sorted-lists",
    "title": "Merge k Sorted Lists",
    "leetcodeUrl": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "difficulty": "Hard",
    "primaryPatternSlug": "linked-list",
    "tags": [
      "Linked List",
      "Heap"
    ],
    "shortDescription": "Merge k sorted lists efficiently using a min-heap or divide & conquer.",
    "isCompulsory": true
  },
  {
    "id": "mx-1",
    "leetcodeNumber": 1672,
    "slug": "richest-customer-wealth",
    "title": "Richest Customer Wealth",
    "leetcodeUrl": "https://leetcode.com/problems/richest-customer-wealth/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "Array"
    ],
    "shortDescription": "Find the maximum row sum across an m×n matrix.",
    "isCompulsory": true
  },
  {
    "id": "mx-2",
    "leetcodeNumber": 1572,
    "slug": "matrix-diagonal-sum",
    "title": "Matrix Diagonal Sum",
    "leetcodeUrl": "https://leetcode.com/problems/matrix-diagonal-sum/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "Array"
    ],
    "shortDescription": "Sum both diagonals without double-counting the center cell.",
    "isCompulsory": true
  },
  {
    "id": "mx-3",
    "leetcodeNumber": 867,
    "slug": "transpose-matrix",
    "title": "Transpose Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/transpose-matrix/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix"
    ],
    "shortDescription": "Flip a rectangular matrix across its main diagonal.",
    "isCompulsory": true
  },
  {
    "id": "mx-4",
    "leetcodeNumber": 832,
    "slug": "flipping-an-image",
    "title": "Flipping an Image",
    "leetcodeUrl": "https://leetcode.com/problems/flipping-an-image/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "Two Pointers"
    ],
    "shortDescription": "Reverse each row and invert every binary digit.",
    "isCompulsory": true
  },
  {
    "id": "mx-5",
    "leetcodeNumber": 1351,
    "slug": "count-negative-numbers-in-a-sorted-matrix",
    "title": "Count Negative Numbers in a Sorted Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/count-negative-numbers-in-a-sorted-matrix/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "Binary Search"
    ],
    "shortDescription": "Walk from top-right corner exploiting row/col sorting.",
    "isCompulsory": true
  },
  {
    "id": "mx-6",
    "leetcodeNumber": 766,
    "slug": "toeplitz-matrix",
    "title": "Toeplitz Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/toeplitz-matrix/",
    "difficulty": "Easy",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix"
    ],
    "shortDescription": "Verify every descending diagonal holds identical values.",
    "isCompulsory": true
  },
  {
    "id": "mx-7",
    "leetcodeNumber": 54,
    "slug": "spiral-matrix",
    "title": "Spiral Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/spiral-matrix/",
    "difficulty": "Medium",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "Simulation"
    ],
    "shortDescription": "Return elements in clockwise spiral order using 4 shrinking walls.",
    "isCompulsory": true
  },
  {
    "id": "mx-8",
    "leetcodeNumber": 48,
    "slug": "rotate-image",
    "title": "Rotate Image",
    "leetcodeUrl": "https://leetcode.com/problems/rotate-image/",
    "difficulty": "Medium",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix"
    ],
    "shortDescription": "Rotate an n×n matrix 90° clockwise in-place (transpose + reverse rows).",
    "isCompulsory": true
  },
  {
    "id": "mx-9",
    "leetcodeNumber": 73,
    "slug": "set-matrix-zeroes",
    "title": "Set Matrix Zeroes",
    "leetcodeUrl": "https://leetcode.com/problems/set-matrix-zeroes/",
    "difficulty": "Medium",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix"
    ],
    "shortDescription": "Zero entire rows/cols of 0-cells using O(1) marker space.",
    "isCompulsory": true
  },
  {
    "id": "mx-10",
    "leetcodeNumber": 329,
    "slug": "longest-increasing-path-in-a-matrix",
    "title": "Longest Increasing Path in a Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    "difficulty": "Hard",
    "primaryPatternSlug": "matrix-traversal",
    "tags": [
      "Matrix",
      "DFS",
      "DP"
    ],
    "shortDescription": "Find longest strictly increasing path via DFS + memoization.",
    "isCompulsory": true
  },
  {
    "id": "gr-1",
    "leetcodeNumber": 455,
    "slug": "assign-cookies",
    "title": "Assign Cookies",
    "leetcodeUrl": "https://leetcode.com/problems/assign-cookies/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Greedy",
      "Sorting"
    ],
    "shortDescription": "Sort greed & cookie sizes and match smallest-to-smallest.",
    "isCompulsory": true
  },
  {
    "id": "gr-2",
    "leetcodeNumber": 860,
    "slug": "lemonade-change",
    "title": "Lemonade Change",
    "leetcodeUrl": "https://leetcode.com/problems/lemonade-change/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Greedy",
      "Simulation"
    ],
    "shortDescription": "Track $5/$10 bills and greedily return $10+$5 before three $5s.",
    "isCompulsory": true
  },
  {
    "id": "gr-3",
    "leetcodeNumber": 121,
    "slug": "best-time-to-buy-and-sell-stock",
    "title": "Best Time to Buy and Sell Stock",
    "leetcodeUrl": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "shortDescription": "Track running minimum price to maximize single-transaction profit.",
    "isCompulsory": true
  },
  {
    "id": "gr-4",
    "leetcodeNumber": 1221,
    "slug": "split-a-string-in-balanced-strings",
    "title": "Split a String in Balanced Strings",
    "leetcodeUrl": "https://leetcode.com/problems/split-a-string-in-balanced-strings/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "String",
      "Greedy"
    ],
    "shortDescription": "Greedily cut a chunk whenever running balance returns to zero.",
    "isCompulsory": true
  },
  {
    "id": "gr-5",
    "leetcodeNumber": 1710,
    "slug": "maximum-units-on-a-truck",
    "title": "Maximum Units on a Truck",
    "leetcodeUrl": "https://leetcode.com/problems/maximum-units-on-a-truck/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Greedy",
      "Sorting"
    ],
    "shortDescription": "Load boxes with highest units-per-box first (fractional-style greedy).",
    "isCompulsory": true
  },
  {
    "id": "gr-6",
    "leetcodeNumber": 605,
    "slug": "can-place-flowers",
    "title": "Can Place Flowers",
    "leetcodeUrl": "https://leetcode.com/problems/can-place-flowers/",
    "difficulty": "Easy",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "shortDescription": "Plant greedily whenever current, left, and right plots are empty.",
    "isCompulsory": true
  },
  {
    "id": "gr-7",
    "leetcodeNumber": 55,
    "slug": "jump-game",
    "title": "Jump Game",
    "leetcodeUrl": "https://leetcode.com/problems/jump-game/",
    "difficulty": "Medium",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "shortDescription": "Track farthest reachable index in one O(n) sweep.",
    "isCompulsory": true
  },
  {
    "id": "gr-8",
    "leetcodeNumber": 435,
    "slug": "non-overlapping-intervals",
    "title": "Non-overlapping Intervals",
    "leetcodeUrl": "https://leetcode.com/problems/non-overlapping-intervals/",
    "difficulty": "Medium",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Intervals",
      "Greedy",
      "Sorting"
    ],
    "shortDescription": "Sort by end time to remove minimum overlapping intervals.",
    "isCompulsory": true
  },
  {
    "id": "gr-9",
    "leetcodeNumber": 134,
    "slug": "gas-station",
    "title": "Gas Station",
    "leetcodeUrl": "https://leetcode.com/problems/gas-station/",
    "difficulty": "Medium",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "shortDescription": "Find valid starting gas station for circular tour in O(n).",
    "isCompulsory": true
  },
  {
    "id": "gr-10",
    "leetcodeNumber": 135,
    "slug": "candy",
    "title": "Candy",
    "leetcodeUrl": "https://leetcode.com/problems/candy/",
    "difficulty": "Hard",
    "primaryPatternSlug": "greedy",
    "tags": [
      "Array",
      "Greedy"
    ],
    "shortDescription": "Satisfy neighbor rating rules with left-to-right and right-to-left passes.",
    "isCompulsory": true
  },
  {
    "id": "dp-1",
    "leetcodeNumber": 70,
    "slug": "climbing-stairs",
    "title": "Climbing Stairs",
    "leetcodeUrl": "https://leetcode.com/problems/climbing-stairs/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "DP"
    ],
    "shortDescription": "Count distinct ways to climb n stairs taking 1 or 2 steps.",
    "isCompulsory": true
  },
  {
    "id": "dp-2",
    "leetcodeNumber": 746,
    "slug": "min-cost-climbing-stairs",
    "title": "Min Cost Climbing Stairs",
    "leetcodeUrl": "https://leetcode.com/problems/min-cost-climbing-stairs/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "DP"
    ],
    "shortDescription": "Minimize total step cost reaching the top floor.",
    "isCompulsory": true
  },
  {
    "id": "dp-3",
    "leetcodeNumber": 1137,
    "slug": "n-th-tribonacci-number",
    "title": "N-th Tribonacci Number",
    "leetcodeUrl": "https://leetcode.com/problems/n-th-tribonacci-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "DP"
    ],
    "shortDescription": "Compute Tribonacci term using O(1) rolling variables.",
    "isCompulsory": true
  },
  {
    "id": "dp-4",
    "leetcodeNumber": 118,
    "slug": "pascals-triangle",
    "title": "Pascal's Triangle",
    "leetcodeUrl": "https://leetcode.com/problems/pascals-triangle/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "Array",
      "DP"
    ],
    "shortDescription": "Build rows where each inner cell sums two cells directly above.",
    "isCompulsory": true
  },
  {
    "id": "dp-5",
    "leetcodeNumber": 119,
    "slug": "pascals-triangle-ii",
    "title": "Pascal's Triangle II",
    "leetcodeUrl": "https://leetcode.com/problems/pascals-triangle-ii/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "Array",
      "DP"
    ],
    "shortDescription": "Compute only the k-th row using O(k) rolling space.",
    "isCompulsory": true
  },
  {
    "id": "dp-6",
    "leetcodeNumber": 392,
    "slug": "is-subsequence",
    "title": "Is Subsequence",
    "leetcodeUrl": "https://leetcode.com/problems/is-subsequence/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "String",
      "Two Pointers"
    ],
    "shortDescription": "Check whether s is a subsequence of t.",
    "isCompulsory": true
  },
  {
    "id": "dp-7",
    "leetcodeNumber": 198,
    "slug": "house-robber",
    "title": "House Robber",
    "leetcodeUrl": "https://leetcode.com/problems/house-robber/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "1D DP"
    ],
    "shortDescription": "Maximize loot without robbing two adjacent houses.",
    "isCompulsory": true
  },
  {
    "id": "dp-8",
    "leetcodeNumber": 322,
    "slug": "coin-change",
    "title": "Coin Change",
    "leetcodeUrl": "https://leetcode.com/problems/coin-change/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "Unbounded Knapsack DP"
    ],
    "shortDescription": "Find fewest coins to make target amount (classic Greedy counterexample!).",
    "isCompulsory": true
  },
  {
    "id": "dp-9",
    "leetcodeNumber": 1143,
    "slug": "longest-common-subsequence",
    "title": "Longest Common Subsequence",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-subsequence/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "2D DP",
      "String"
    ],
    "shortDescription": "Classic 2D DP matching two strings' longest common subsequence.",
    "isCompulsory": true
  },
  {
    "id": "dp-10",
    "leetcodeNumber": 72,
    "slug": "edit-distance",
    "title": "Edit Distance",
    "leetcodeUrl": "https://leetcode.com/problems/edit-distance/",
    "difficulty": "Hard",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "2D DP",
      "String"
    ],
    "shortDescription": "Minimum insert/delete/replace operations to transform word1 into word2.",
    "isCompulsory": true
  },
  {
    "id": "dp-ex1",
    "leetcodeNumber": 300,
    "slug": "longest-increasing-subsequence",
    "title": "Longest Increasing Subsequence",
    "leetcodeUrl": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "Subsequence DP"
    ],
    "shortDescription": "Find length of longest strictly increasing subsequence.",
    "isCompulsory": false
  },
  {
    "id": "dp-ex2",
    "leetcodeNumber": 62,
    "slug": "unique-paths",
    "title": "Unique Paths",
    "leetcodeUrl": "https://leetcode.com/problems/unique-paths/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "Grid DP"
    ],
    "shortDescription": "Count robot paths from top-left to bottom-right moving right/down.",
    "isCompulsory": false
  },
  {
    "id": "dp-ex3",
    "leetcodeNumber": 416,
    "slug": "partition-equal-subset-sum",
    "title": "Partition Equal Subset Sum",
    "leetcodeUrl": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dynamic-programming",
    "tags": [
      "0/1 Knapsack DP"
    ],
    "shortDescription": "Check if array splits into two equal-sum subsets.",
    "isCompulsory": false
  },
  {
    "id": "bfs-1",
    "leetcodeNumber": 637,
    "slug": "average-of-levels-in-binary-tree",
    "title": "Average of Levels in Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/average-of-levels-in-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Tree",
      "BFS"
    ],
    "shortDescription": "Compute node average for each depth level via queue.",
    "isCompulsory": true
  },
  {
    "id": "bfs-2",
    "leetcodeNumber": 111,
    "slug": "minimum-depth-of-binary-tree",
    "title": "Minimum Depth of Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Tree",
      "BFS"
    ],
    "shortDescription": "Stop immediately at the very first leaf encountered by BFS!",
    "isCompulsory": true
  },
  {
    "id": "bfs-3",
    "leetcodeNumber": 733,
    "slug": "flood-fill",
    "title": "Flood Fill",
    "leetcodeUrl": "https://leetcode.com/problems/flood-fill/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Grid",
      "BFS",
      "DFS"
    ],
    "shortDescription": "Recolor connected region starting from (sr, sc).",
    "isCompulsory": true
  },
  {
    "id": "bfs-4",
    "leetcodeNumber": 1971,
    "slug": "find-if-path-exists-in-graph",
    "title": "Find if Path Exists in Graph",
    "leetcodeUrl": "https://leetcode.com/problems/find-if-path-exists-in-graph/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Graph",
      "BFS"
    ],
    "shortDescription": "Verify connectivity between source and destination.",
    "isCompulsory": true
  },
  {
    "id": "bfs-5",
    "leetcodeNumber": 463,
    "slug": "island-perimeter",
    "title": "Island Perimeter",
    "leetcodeUrl": "https://leetcode.com/problems/island-perimeter/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Grid",
      "Matrix"
    ],
    "shortDescription": "Compute perimeter of an island inside a binary grid.",
    "isCompulsory": true
  },
  {
    "id": "bfs-6",
    "leetcodeNumber": 965,
    "slug": "univalued-binary-tree",
    "title": "Univalued Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/univalued-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Tree",
      "BFS"
    ],
    "shortDescription": "Verify every node in the tree holds the same value.",
    "isCompulsory": true
  },
  {
    "id": "bfs-7",
    "leetcodeNumber": 102,
    "slug": "binary-tree-level-order-traversal",
    "title": "Binary Tree Level Order Traversal",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Tree",
      "BFS"
    ],
    "shortDescription": "Group binary tree values level-by-level.",
    "isCompulsory": true
  },
  {
    "id": "bfs-8",
    "leetcodeNumber": 994,
    "slug": "rotting-oranges",
    "title": "Rotting Oranges",
    "leetcodeUrl": "https://leetcode.com/problems/rotting-oranges/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Grid",
      "Multi-Source BFS"
    ],
    "shortDescription": "Find minimum minutes for rot to spread from all rotten oranges simultaneously.",
    "isCompulsory": true
  },
  {
    "id": "bfs-9",
    "leetcodeNumber": 1091,
    "slug": "shortest-path-in-binary-matrix",
    "title": "Shortest Path in Binary Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Grid",
      "BFS"
    ],
    "shortDescription": "Find shortest 8-directional clear path from top-left to bottom-right.",
    "isCompulsory": true
  },
  {
    "id": "bfs-10",
    "leetcodeNumber": 127,
    "slug": "word-ladder",
    "title": "Word Ladder",
    "leetcodeUrl": "https://leetcode.com/problems/word-ladder/",
    "difficulty": "Hard",
    "primaryPatternSlug": "bfs",
    "tags": [
      "String",
      "BFS"
    ],
    "shortDescription": "Shortest transformation sequence changing one letter at a time.",
    "isCompulsory": true
  },
  {
    "id": "bfs-ex1",
    "leetcodeNumber": 542,
    "slug": "01-matrix",
    "title": "01 Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/01-matrix/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bfs",
    "tags": [
      "Multi-Source BFS"
    ],
    "shortDescription": "Compute distance from every cell to its nearest 0.",
    "isCompulsory": false
  },
  {
    "id": "dfs-1",
    "leetcodeNumber": 94,
    "slug": "binary-tree-inorder-traversal",
    "title": "Binary Tree Inorder Traversal",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Return left → root → right node order.",
    "isCompulsory": true
  },
  {
    "id": "dfs-2",
    "leetcodeNumber": 144,
    "slug": "binary-tree-preorder-traversal",
    "title": "Binary Tree Preorder Traversal",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Return root → left → right node order.",
    "isCompulsory": true
  },
  {
    "id": "dfs-3",
    "leetcodeNumber": 145,
    "slug": "binary-tree-postorder-traversal",
    "title": "Binary Tree Postorder Traversal",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Return left → right → root node order.",
    "isCompulsory": true
  },
  {
    "id": "dfs-4",
    "leetcodeNumber": 543,
    "slug": "diameter-of-binary-tree",
    "title": "Diameter of Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Compute longest path between any two nodes in edges.",
    "isCompulsory": true
  },
  {
    "id": "dfs-5",
    "leetcodeNumber": 110,
    "slug": "balanced-binary-tree",
    "title": "Balanced Binary Tree",
    "leetcodeUrl": "https://leetcode.com/problems/balanced-binary-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Check if every subtree's left/right heights differ by at most 1.",
    "isCompulsory": true
  },
  {
    "id": "dfs-6",
    "leetcodeNumber": 617,
    "slug": "merge-two-binary-trees",
    "title": "Merge Two Binary Trees",
    "leetcodeUrl": "https://leetcode.com/problems/merge-two-binary-trees/",
    "difficulty": "Easy",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Overlay two binary trees summing overlapping nodes.",
    "isCompulsory": true
  },
  {
    "id": "dfs-7",
    "leetcodeNumber": 200,
    "slug": "number-of-islands",
    "title": "Number of Islands",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-islands/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Grid",
      "DFS",
      "BFS"
    ],
    "shortDescription": "Count connected components of '1's in a 2D map.",
    "isCompulsory": true
  },
  {
    "id": "dfs-8",
    "leetcodeNumber": 695,
    "slug": "max-area-of-island",
    "title": "Max Area of Island",
    "leetcodeUrl": "https://leetcode.com/problems/max-area-of-island/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Grid",
      "DFS"
    ],
    "shortDescription": "Find the largest connected island area.",
    "isCompulsory": true
  },
  {
    "id": "dfs-9",
    "leetcodeNumber": 207,
    "slug": "course-schedule",
    "title": "Course Schedule",
    "leetcodeUrl": "https://leetcode.com/problems/course-schedule/",
    "difficulty": "Medium",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Graph",
      "Cycle Detection"
    ],
    "shortDescription": "Detect directed cycle using 3-color DFS (or Kahn's BFS).",
    "isCompulsory": true
  },
  {
    "id": "dfs-10",
    "leetcodeNumber": 124,
    "slug": "binary-tree-maximum-path-sum",
    "title": "Binary Tree Maximum Path Sum",
    "leetcodeUrl": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "difficulty": "Hard",
    "primaryPatternSlug": "dfs",
    "tags": [
      "Tree",
      "DFS"
    ],
    "shortDescription": "Compute maximum sum along any path in a binary tree.",
    "isCompulsory": true
  },
  {
    "id": "dc-1",
    "leetcodeNumber": 108,
    "slug": "convert-sorted-array-to-binary-search-tree",
    "title": "Convert Sorted Array to Binary Search Tree",
    "leetcodeUrl": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Tree",
      "D&C"
    ],
    "shortDescription": "Pick middle element as root recursively to build a height-balanced BST.",
    "isCompulsory": true
  },
  {
    "id": "dc-2",
    "leetcodeNumber": 14,
    "slug": "longest-common-prefix",
    "title": "Longest Common Prefix",
    "leetcodeUrl": "https://leetcode.com/problems/longest-common-prefix/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "String",
      "D&C"
    ],
    "shortDescription": "Split string list in half and combine common prefixes.",
    "isCompulsory": true
  },
  {
    "id": "dc-3",
    "leetcodeNumber": 1763,
    "slug": "longest-nice-substring",
    "title": "Longest Nice Substring",
    "leetcodeUrl": "https://leetcode.com/problems/longest-nice-substring/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "String",
      "D&C"
    ],
    "shortDescription": "Split at the first unpaired character and recurse on both halves.",
    "isCompulsory": true
  },
  {
    "id": "dc-4",
    "leetcodeNumber": 190,
    "slug": "reverse-bits",
    "title": "Reverse Bits",
    "leetcodeUrl": "https://leetcode.com/problems/reverse-bits/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Bit Manipulation",
      "D&C"
    ],
    "shortDescription": "Reverse 32 bits cleanly (classic D&C mask swap or loop).",
    "isCompulsory": true
  },
  {
    "id": "dc-5",
    "leetcodeNumber": 191,
    "slug": "number-of-1-bits",
    "title": "Number of 1 Bits",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-1-bits/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Bit Manipulation"
    ],
    "shortDescription": "Count set bits in an unsigned 32-bit integer.",
    "isCompulsory": true
  },
  {
    "id": "dc-6",
    "leetcodeNumber": 1380,
    "slug": "lucky-numbers-in-a-matrix",
    "title": "Lucky Numbers in a Matrix",
    "leetcodeUrl": "https://leetcode.com/problems/lucky-numbers-in-a-matrix/",
    "difficulty": "Easy",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Matrix",
      "Array"
    ],
    "shortDescription": "Find numbers that are row-minimum and column-maximum (split row/col checks).",
    "isCompulsory": true
  },
  {
    "id": "dc-7",
    "leetcodeNumber": 912,
    "slug": "sort-an-array",
    "title": "Sort an Array",
    "leetcodeUrl": "https://leetcode.com/problems/sort-an-array/",
    "difficulty": "Medium",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Merge Sort",
      "D&C"
    ],
    "shortDescription": "Implement Merge Sort or Heap Sort in O(n log n) without built-in sort.",
    "isCompulsory": true
  },
  {
    "id": "dc-8",
    "leetcodeNumber": 148,
    "slug": "sort-list",
    "title": "Sort List",
    "leetcodeUrl": "https://leetcode.com/problems/sort-list/",
    "difficulty": "Medium",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Linked List",
      "Merge Sort"
    ],
    "shortDescription": "Sort a linked list in O(n log n) using split + merge sort.",
    "isCompulsory": true
  },
  {
    "id": "dc-9",
    "leetcodeNumber": 105,
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "leetcodeUrl": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "difficulty": "Medium",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Tree",
      "D&C"
    ],
    "shortDescription": "Partition inorder around preorder root to rebuild the tree.",
    "isCompulsory": true
  },
  {
    "id": "dc-10",
    "leetcodeNumber": 315,
    "slug": "count-of-smaller-numbers-after-self",
    "title": "Count of Smaller Numbers After Self",
    "leetcodeUrl": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
    "difficulty": "Hard",
    "primaryPatternSlug": "divide-and-conquer",
    "tags": [
      "Merge Sort",
      "D&C"
    ],
    "shortDescription": "Count right-side smaller elements while merging sorted halves.",
    "isCompulsory": true
  },
  {
    "id": "bm-1",
    "leetcodeNumber": 136,
    "slug": "single-number",
    "title": "Single Number",
    "leetcodeUrl": "https://leetcode.com/problems/single-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "XOR"
    ],
    "shortDescription": "Find the unique number where every other appears twice in O(1) space.",
    "isCompulsory": true
  },
  {
    "id": "bm-2",
    "leetcodeNumber": 461,
    "slug": "hamming-distance",
    "title": "Hamming Distance",
    "leetcodeUrl": "https://leetcode.com/problems/hamming-distance/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "XOR"
    ],
    "shortDescription": "Count differing bit positions between x and y.",
    "isCompulsory": true
  },
  {
    "id": "bm-3",
    "leetcodeNumber": 338,
    "slug": "counting-bits",
    "title": "Counting Bits",
    "leetcodeUrl": "https://leetcode.com/problems/counting-bits/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "DP"
    ],
    "shortDescription": "Return set-bit counts for every integer from 0 to n in O(n).",
    "isCompulsory": true
  },
  {
    "id": "bm-4",
    "leetcodeNumber": 1342,
    "slug": "number-of-steps-to-reduce-a-number-to-zero",
    "title": "Number of Steps to Reduce a Number to Zero",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation"
    ],
    "shortDescription": "Divide by 2 if even, subtract 1 if odd (inspect lowest bit).",
    "isCompulsory": true
  },
  {
    "id": "bm-5",
    "leetcodeNumber": 1486,
    "slug": "xor-operation-in-an-array",
    "title": "XOR Operation in an Array",
    "leetcodeUrl": "https://leetcode.com/problems/xor-operation-in-an-array/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "XOR"
    ],
    "shortDescription": "Compute XOR of arithmetic sequence start + 2*i.",
    "isCompulsory": true
  },
  {
    "id": "bm-6",
    "leetcodeNumber": 2220,
    "slug": "minimum-bit-flips-to-convert-number",
    "title": "Minimum Bit Flips to Convert Number",
    "leetcodeUrl": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/",
    "difficulty": "Easy",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "XOR"
    ],
    "shortDescription": "Count 1-bits in start ^ goal.",
    "isCompulsory": true
  },
  {
    "id": "bm-7",
    "leetcodeNumber": 137,
    "slug": "single-number-ii",
    "title": "Single Number II",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-ii/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation"
    ],
    "shortDescription": "Every element appears thrice except one — count bits modulo 3.",
    "isCompulsory": true
  },
  {
    "id": "bm-8",
    "leetcodeNumber": 260,
    "slug": "single-number-iii",
    "title": "Single Number III",
    "leetcodeUrl": "https://leetcode.com/problems/single-number-iii/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation",
      "XOR"
    ],
    "shortDescription": "Separate two unique elements using lowest set differing bit.",
    "isCompulsory": true
  },
  {
    "id": "bm-9",
    "leetcodeNumber": 371,
    "slug": "sum-of-two-integers",
    "title": "Sum of Two Integers",
    "leetcodeUrl": "https://leetcode.com/problems/sum-of-two-integers/",
    "difficulty": "Medium",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bit Manipulation"
    ],
    "shortDescription": "Add two integers using XOR (sum) and AND-shift (carry) without + or -.",
    "isCompulsory": true
  },
  {
    "id": "bm-10",
    "leetcodeNumber": 1178,
    "slug": "number-of-valid-words-for-each-puzzle",
    "title": "Number of Valid Words for Each Puzzle",
    "leetcodeUrl": "https://leetcode.com/problems/number-of-valid-words-for-each-puzzle/",
    "difficulty": "Hard",
    "primaryPatternSlug": "bit-manipulation",
    "tags": [
      "Bitmask",
      "Hash Table"
    ],
    "shortDescription": "Compress words into 26-bit masks and enumerate submasks cleanly.",
    "isCompulsory": true
  }
];

export const CORE_PROBLEM_META: ProblemMeta[] = PROBLEM_META.filter((p) => p.isCompulsory);

export function getPatternMetaBySlug(slug: string): PatternMeta | undefined {
  return PATTERN_META.find((p) => p.slug === slug);
}
