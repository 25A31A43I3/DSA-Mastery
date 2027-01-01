import type { DsaPattern } from "@/types/dsa";

export const PATTERNS_BATCH_1: DsaPattern[] = [
  {
    id: "pat-1",
    patternNumber: 1,
    slug: "brute-force",
    title: "Brute Force",
    difficulty: "Beginner",
    estimatedMinutes: 100,
    isComplete: true,
    definitionEn:
      "Brute Force is the straightforward problem-solving strategy of checking every possible candidate solution directly until you find the correct answer (or the best answer) without relying on clever shortcuts.",
    definitionTe:
      "Brute Force అంటే ఏలాంటి షార్ట్‌కట్ లేకుండా, సాధ్యమైన ప్రతి ఒక్క అవకాశాన్ని నేరుగా పరీక్షించి సరైన సమాధానం కనుగొనే సులభమైన పద్ధతి. బిగినర్లు ముందుగా ఈ పద్ధతిలో ఆలోచిస్తే సమస్య పూర్తిగా అర్థమవుతుంది.",
    coreIdea: "Guarantee correctness first by enumerating the search space cleanly, then identify repeated work to optimize.",
    specialFeatures: {
      characteristics: [
        "Zero complex data structures required — usually just loops and conditionals.",
        "Always produces the exact optimal answer when constraints are small enough.",
        "Serves as a mental benchmark and stress-test oracle for optimized solutions.",
      ],
      whatMakesItDifferent:
        "Unlike greedy, DP, or hashing, Brute Force never skips candidates or caches intermediate work; it relies on pure exhaustive verification.",
      strengths: [
        "Very easy to reason about, write, and verify in interviews.",
        "Works reliably for small input sizes (e.g., n <= 500 or n <= 20 for subsets).",
        "Helps verify edge cases before optimizing.",
      ],
      limitations: [
        "Slow on large inputs — O(n²), O(n³), or O(2ⁿ) quickly hits Time Limit Exceeded.",
        "Repeats identical calculations many times.",
      ],
    },
    uses: {
      realWorld: [
        "Small-scale PIN/password strength testing.",
        "Checking small schedules or seating combinations.",
        "Validating optimized algorithms against a ground-truth solver (stress testing).",
      ],
      algorithmic: [
        "Pair/triplet checking in small arrays.",
        "Naive substring matching.",
        "Establishing a baseline O(n²) answer before introducing Hashing or Two Pointers.",
      ],
      scenarios: [
        "First 3 minutes of an interview to confirm you understood the problem statement.",
        "Problems explicitly constrained to n <= 100 or n <= 1000.",
      ],
    },
    problemClues: {
      keywords: [
        "find any pair/triplet",
        "check all possible subarrays",
        "count pairs satisfying condition",
        "small constraints (n <= 100 / 1000)",
      ],
      questionStructures: [
        "Count all pairs (i, j) with i < j where condition(arr[i], arr[j]) holds.",
        "Check if any contiguous range matches a target property.",
        "Find the maximum/minimum over all possible triplets.",
      ],
    },
    whenToUse: {
      usefulConditions: [
        "When n is small enough that O(n²) or O(n³) stays under ~10⁷ operations.",
        "As your initial interview explanation before proposing an optimization.",
        "When you need a quick oracle to test tricky edge cases.",
      ],
      notAppropriate: [
        "When n >= 10⁵ and the solution requires nested loops over all pairs.",
        "When repeated subproblems explode exponentially without memoization.",
      ],
      constraintHints: [
        "n <= 10⁴ (simple O(n²) often passes)",
        "n <= 500 (O(n³) passes)",
        "n <= 20 (O(2ⁿ) exhaustive enumeration passes)",
      ],
    },
    howToUse: {
      steps: [
        "Clearly define what one candidate solution looks like (a single index, a pair (i, j), a triplet (i, j, k), or a subarray [l..r]).",
        "Write loops to visit every valid candidate exactly once (e.g., j starts at i + 1 for unordered pairs).",
        "Check the problem's condition on each candidate and track the best/count/answer.",
        "Test small cases and edge cases (empty array, duplicates, negative values).",
        "Once correct, ask: 'What work am I repeating?' — that points directly to Hashing, Prefix Sum, or Two Pointers.",
      ],
      cppTemplate: `// Generic Brute Force Pair Checking Template
int countValidPairs(const vector<int>& arr, int target) {
    int n = arr.size();
    int count = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] + arr[j] == target) {
                count++;
            }
        }
    }
    return count;
}`,
      pointerMovementNote: "Outer index `i` fixes the first item; inner index `j` sweeps strictly after `i` (`i+1 .. n-1`) so no pair is duplicated or self-paired.",
      visualSteps: [
        "Fix i = 0 → test j = 1, 2, 3, ..., n-1",
        "Fix i = 1 → test j = 2, 3, ..., n-1",
        "Repeat until i = n-2 → test j = n-1",
      ],
    },
    comparisons: [
      {
        otherPattern: "Hashing",
        whenThisIsBetter: "When memory is strictly O(1) and n is tiny.",
        whenOtherIsBetter: "When n is large (10⁵+) and you can trade O(n) extra space for O(n) time.",
        keyDifference: "Brute force re-scans the array to find a partner; Hashing remembers seen values in O(1).",
      },
      {
        otherPattern: "Two Pointers",
        whenThisIsBetter: "When input is unsorted and you must preserve indices without extra space.",
        whenOtherIsBetter: "When input is sorted or monotonic — collapses O(n²) loops into O(n).",
        keyDifference: "Two pointers intelligently eliminates impossible pairs instead of testing all of them.",
      },
    ],
    subtopics: [
      {
        slug: "exhaustive-search",
        title: "Exhaustive Search",
        explanationEn: "Visit every element or state in the defined search space without pruning until the goal is satisfied or all states are evaluated.",
        explanationTe: "ప్రతి ఒక్క సాధ్యమైన స్థితిని వదలకుండా పరీక్షించి సరైన జవాబు కనుగొనడాన్ని exhaustive search అంటారు.",
        codeExample: `int linearFind(const vector<int>& a, int key) {
    for (int i = 0; i < (int)a.size(); i++)
        if (a[i] == key) return i;
    return -1;
}`,
        expectedOutput: "Returns first index of key or -1",
        keyTakeaway: "Always ensure your loop bounds cover the very first and very last candidates.",
      },
      {
        slug: "nested-loops",
        title: "Nested Loops",
        explanationEn: "Place one loop inside another to explore 2D combinations such as subarrays [l..r] or matrix cells (r, c).",
        explanationTe: "ఒక లూప్ లోపల మరో లూప్ పెట్టి జతలు, subarrays లేదా 2D గ్రిడ్ సెల్స్ అన్నీ తనిఖీ చేస్తాము.",
        codeExample: `for (int l = 0; l < n; l++) {
    int sum = 0;
    for (int r = l; r < n; r++) {
        sum += a[r]; // subarray [l..r]
    }
}`,
        keyTakeaway: "Maintain a running `sum` inside the inner loop to cut O(n³) down to O(n²)!",
      },
      {
        slug: "pair-checking",
        title: "Pair Checking",
        explanationEn: "Enumerate unordered pairs (i, j) with `0 <= i < j < n` — exactly n*(n-1)/2 pairs.",
        explanationTe: "డూప్లికేట్ జతలు రాకుండా ఉండటానికి లోపలి లూప్‌ను `j = i + 1` నుండి ప్రారంభించాలి.",
        codeExample: `for (int i = 0; i < n; i++)
    for (int j = i + 1; j < n; j++)
        check(a[i], a[j]);`,
        keyTakeaway: "Using `j = i + 1` avoids checking `(a, b)` and `(b, a)` twice.",
      },
      {
        slug: "triple-checking",
        title: "Triple Checking",
        explanationEn: "Extend pair checking to three indices `i < j < k` — roughly n³/6 triplets.",
        explanationTe: "మూడు వేర్వేరు ఎలిమెంట్ల జతలను (`i < j < k`) చెక్ చేయడానికి మూడు nested లూప్స్ వాడతాం.",
        codeExample: `for (int i = 0; i < n - 2; i++)
    for (int j = i + 1; j < n - 1; j++)
        for (int k = j + 1; k < n; k++)
            check(a[i], a[j], a[k]);`,
        keyTakeaway: "Only viable when n <= ~400; otherwise sort + Two Pointers reduces O(n³) to O(n²).",
      },
      {
        slug: "linear-search",
        title: "Linear Search",
        explanationEn: "Scan elements one by one from left to right. Best choice when data is unsorted and queried once.",
        explanationTe: "సార్ట్ చేయని డేటాలో ఒకే ఒక్కసారి వెతకడానికి ఎడమ నుండి కుడికి ఒక్కొక్కటిగా చూడటమే Linear Search.",
        codeExample: `bool exists(const vector<int>& a, int target) {
    for (int x : a) if (x == target) return true;
    return false;
}`,
        keyTakeaway: "Takes O(n) worst case, O(1) space — no sorting overhead needed for one-off queries.",
      },
      {
        slug: "brute-force-optimization",
        title: "Brute-Force Optimization",
        explanationEn: "Simple early exits (`break`), running totals, or tighter loop bounds drastically cut work before switching to a totally different pattern.",
        explanationTe: "అవసరం లేని పనిని ఆపడానికి `break`, running sum, మరియు సరిగ్గా ఉన్న లూప్ హద్దులను వాడండి.",
        codeExample: `// Check divisors only up to sqrt(n) instead of n-1
bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; 1LL * d * d <= n; d++)
        if (n % d == 0) return false;
    return true;
}`,
        keyTakeaway: "Asking 'what work is redundant?' is the bridge from Brute Force to optimal DSA.",
      },
    ],
    easyExamples: [
      {
        title: "Count Pairs Whose Sum Is Even",
        problemStatement: "Given an integer array `arr`, count how many pairs `(i, j)` with `i < j` have an even sum `arr[i] + arr[j]`.",
        input: "arr = [2, 3, 4, 5]",
        output: "2",
        explanation: "Check all 6 unordered pairs: (2,3)=5 odd, (2,4)=6 even, (2,5)=7 odd, (3,4)=7 odd, (3,5)=8 even, (4,5)=9 odd. Total even-sum pairs = 2.",
        teluguExplanation: "ప్రతి జత `(i, j)` ను తీసుకుని వాటి మొత్తం `2` తో నిశ్శేషంగా భాగించబడుతుందా (`% 2 == 0`) అని చెక్ చేస్తాము. `(2,4)` మరియు `(3,5)` సరి సంఖ్యలు కాబట్టి జవాబు `2`.",
        approach: "Use two nested loops with `j = i + 1`. Increment `count` whenever `(arr[i] + arr[j]) % 2 == 0`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int countEvenSumPairs(const vector<int>& arr) {
    int n = arr.size(), count = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if ((arr[i] + arr[j]) % 2 == 0) {
                count++;
            }
        }
    }
    return count;
}

int main() {
    vector<int> arr = {2, 3, 4, 5};
    cout << countEvenSumPairs(arr) << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0 (arr[0]=2), j=1 (3): sum=5 (odd) → count stays 0",
          "i=0 (2), j=2 (4): sum=6 (even) → count becomes 1",
          "i=0 (2), j=3 (5): sum=7 (odd) → count stays 1",
          "i=1 (3), j=2 (4): sum=7 (odd) → count stays 1",
          "i=1 (3), j=3 (5): sum=8 (even) → count becomes 2",
          "i=2 (4), j=3 (5): sum=9 (odd) → count stays 2",
        ],
        dryRunColumns: ["i", "j", "arr[i]", "arr[j]", "sum", "even?", "count"],
        dryRunRows: [
          { step: 1, state: { i: 0, j: 1, "arr[i]": 2, "arr[j]": 3, sum: 5, "even?": "No", count: 0 }, action: "Skip" },
          { step: 2, state: { i: 0, j: 2, "arr[i]": 2, "arr[j]": 4, sum: 6, "even?": "Yes", count: 1 }, action: "Increment count" },
          { step: 3, state: { i: 0, j: 3, "arr[i]": 2, "arr[j]": 5, sum: 7, "even?": "No", count: 1 }, action: "Skip" },
          { step: 4, state: { i: 1, j: 2, "arr[i]": 3, "arr[j]": 4, sum: 7, "even?": "No", count: 1 }, action: "Skip" },
          { step: 5, state: { i: 1, j: 3, "arr[i]": 3, "arr[j]": 5, sum: 8, "even?": "Yes", count: 2 }, action: "Increment count" },
          { step: 6, state: { i: 2, j: 3, "arr[i]": 4, "arr[j]": 5, sum: 9, "even?": "No", count: 2 }, action: "Skip" },
        ],
        timeComplexity: "O(n²) — checks n*(n-1)/2 pairs.",
        spaceComplexity: "O(1) — only loop indices and a counter.",
      },
      {
        title: "First Pair With Absolute Difference Exactly K",
        problemStatement: "Given an integer array `nums` and integer `k`, print the first pair `(nums[i], nums[j])` with `i < j` whose absolute difference `|nums[i] - nums[j]| == k`, or `None` if none exists.",
        input: "nums = [8, 1, 5, 3], k = 3",
        output: "(8, 5)",
        explanation: "Checking in order: |8-1|=7, |8-5|=3 → match found immediately!",
        teluguExplanation: "`i` మరియు `j = i+1` తో ప్రతి జత యొక్క వ్యత్యాసం `abs(nums[i] - nums[j]) == k` ఉందేమో చూస్తాం. మొదటి జత `(8, 5)` దొరకగానే ప్రింట్ చేసి ఆపేస్తాం.",
        approach: "Loop `i` from 0 to n-1 and `j` from i+1 to n-1. Return immediately on the first matching pair.",
        cppCode: `#include <iostream>
#include <vector>
#include <cstdlib>
using namespace std;

int main() {
    vector<int> nums = {8, 1, 5, 3};
    int k = 3;
    for (int i = 0; i < (int)nums.size(); i++) {
        for (int j = i + 1; j < (int)nums.size(); j++) {
            if (abs(nums[i] - nums[j]) == k) {
                cout << "(" << nums[i] << ", " << nums[j] << ")\\n";
                return 0;
            }
        }
    }
    cout << "None\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0 (8), j=1 (1): |8 - 1| = 7 != 3 → continue",
          "i=0 (8), j=2 (5): |8 - 5| = 3 == 3 → print (8, 5) and exit early!",
        ],
        dryRunColumns: ["i", "j", "nums[i]", "nums[j]", "|diff|", "match?"],
        dryRunRows: [
          { step: 1, state: { i: 0, j: 1, "nums[i]": 8, "nums[j]": 1, "|diff|": 7, "match?": "No" }, action: "Next j" },
          { step: 2, state: { i: 0, j: 2, "nums[i]": 8, "nums[j]": 5, "|diff|": 3, "match?": "Yes" }, action: "Return (8, 5)" },
        ],
        timeComplexity: "O(n²) worst case, faster with early exit.",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Depends on nesting depth: 1 loop → O(n), 2 loops → O(n²), 3 loops → O(n³), subsets → O(2ⁿ).",
      spaceSummary: "Usually O(1) extra space since it checks candidates directly without auxiliary tables.",
      examples: [
        { caseName: "Linear search", time: "O(n)", space: "O(1)", reason: "Visits each element at most once." },
        { caseName: "All pairs", time: "O(n²)", space: "O(1)", reason: "Checks n*(n-1)/2 pairs." },
        { caseName: "All subarrays (running sum)", time: "O(n²)", space: "O(1)", reason: "Fixed start l, extends end r." },
      ],
    },
    commonMistakes: [
      { mistake: "Starting inner loop at `j = 0` when pairs must be distinct.", fix: "Start at `j = i + 1` to avoid self-pairs and duplicates." },
      { mistake: "Jumping straight into complex optimizations without validating a simple brute-force idea.", fix: "Always verbalize the brute force in 30 seconds first, then optimize." },
      { mistake: "Recomputing subarray sums with a 3rd loop.", fix: "Keep a running sum in the 2nd loop to drop O(n³) to O(n²)." },
    ],
    interviewTips: [
      "Always state the brute-force approach AND its Big O complexity first — interviewers love structured thinking.",
      "Immediately point out the bottleneck (e.g., 'the inner loop repeatedly searches for target - x') to motivate Hashing or Two Pointers.",
    ],
    quickRevision: {
      summary: "Check every valid candidate cleanly with proper loop bounds (`j = i + 1`). Verify correctness first, then remove repeated work.",
      summaryTe: "ముందుగా సరైన loop bounds తో అన్ని అవకాశాలు చెక్ చేసి కరెక్ట్‌నెస్ నిర్ధారించండి; ఆ తర్వాతే ఆప్టిమైజ్ చేయండి.",
      flashcards: [
        { front: "How many unordered pairs exist in an array of size n?", backEn: "n * (n - 1) / 2 pairs — O(n²).", backTe: "n * (n - 1) / 2 జతలు (O(n²))." },
        { front: "How do you avoid checking the same pair twice?", backEn: "Start the inner loop at `j = i + 1`.", backTe: "లోపలి లూప్ `j = i + 1` నుండి ప్రారంభించండి." },
      ],
    },
    teachingScript:
      "Start every DSA problem by asking: 'How would a human solve this with pen and paper?' That is Brute Force! Write clean nested loops, verify your output on a small example, and then look closely at what you re-compute on every iteration.",
  },
  {
    id: "pat-2",
    patternNumber: 2,
    slug: "array-traversal",
    title: "Array Traversal",
    difficulty: "Beginner",
    estimatedMinutes: 95,
    isComplete: true,
    definitionEn:
      "Array Traversal is the fundamental technique of visiting every element of an array in a deliberate order (forward, reverse, multi-pass, or in-place) while tracking useful state like min, max, sum, or counts.",
    definitionTe:
      "Array Traversal అంటే ఒక array లోని ప్రతి ఎలిమెంట్‌ను క్రమబద్ధంగా (ముందు నుండి వెనక్కి, వెనక నుండి ముందుకు, లేదా ఒకటి కంటే ఎక్కువ సార్లు) తిరుగుతూ గరిష్టం, కనిష్టం, మొత్తం లేదా కౌంట్‌లను ట్రాక్ చేయడం.",
    coreIdea: "Compute answers cleanly in one or two linear passes using small state variables.",
    specialFeatures: {
      characteristics: [
        "Cache-friendly contiguous memory access makes O(n) scans extraordinarily fast.",
        "Minimal state variables (running max, count, index).",
        "Foundation for almost every other array pattern.",
      ],
      whatMakesItDifferent:
        "Traversal focuses strictly on orderly single/multiple passes and in-place updates rather than searching windows or hash lookups.",
      strengths: ["O(n) time, typically O(1) extra space.", "Very clean and bug-resistant when using range loops or clear invariants."],
      limitations: ["Cannot directly jump to arbitrary matching pairs without extra structure or sorting."],
    },
    uses: {
      realWorld: ["Scanning logs for errors", "Computing monthly revenue totals or peaks", "Filtering invalid sensor readings in place"],
      algorithmic: ["Finding min/max/second max", "In-place array shifting or reversing", "Building frequency counts"],
      scenarios: ["When the answer depends on inspecting every element at least once."],
    },
    problemClues: {
      keywords: ["find max/min/sum", "count elements satisfying", "traverse backwards", "modify array in-place", "running state"],
      questionStructures: ["Given an array, return a single summary value or update elements sequentially."],
    },
    whenToUse: {
      usefulConditions: ["Every element must be inspected to guarantee the answer.", "You can maintain the needed state in O(1) variables."],
      notAppropriate: ["When input is sorted and you only need to locate a single value (use Binary Search)."],
      constraintHints: ["Works cleanly even up to n = 10⁷ because of O(n) linear speed."],
    },
    howToUse: {
      steps: [
        "Choose traversal direction: forward (`0 → n-1`), reverse (`n-1 → 0`), or two passes.",
        "Initialize accumulator/state carefully (e.g., `maxVal = arr[0]` or `INT_MIN`, NOT `0`!).",
        "Update state cleanly at every step `i`.",
        "Watch boundary indices (`0` and `n-1`) and empty-array edge cases.",
      ],
      cppTemplate: `int best = INT_MIN;
for (int i = 0; i < (int)arr.size(); i++) {
    best = max(best, arr[i]);
}`,
      pointerMovementNote: "Index `i` advances by +1 (forward) or -1 (reverse) per iteration.",
      visualSteps: ["[a0] → [a1] → [a2] → ... → [an-1] (Forward)", "[an-1] → ... → [a1] → [a0] (Reverse)"],
    },
    comparisons: [
      {
        otherPattern: "Two Pointers",
        whenThisIsBetter: "When one independent scan accumulates state.",
        whenOtherIsBetter: "When comparing or swapping elements from two positions simultaneously.",
        keyDifference: "Traversal uses one cursor; Two Pointers coordinates two cursors.",
      },
      {
        otherPattern: "Prefix Sum",
        whenThisIsBetter: "When you only need one total sum or single pass.",
        whenOtherIsBetter: "When you must answer many range-sum queries quickly.",
        keyDifference: "Traversal discards history after updating state; Prefix Sum stores every cumulative sum.",
      },
    ],
    subtopics: [
      {
        slug: "forward-traversal",
        title: "Forward Traversal",
        explanationEn: "Iterate from index `0` to `n - 1` when current decisions depend on earlier elements.",
        explanationTe: "ఇండెక్స్ `0` నుండి `n - 1` వరకు ముందుకు తిరుగుతూ విలువలు ప్రాసెస్ చేయడం.",
        codeExample: `int sum = 0;
for (int i = 0; i < (int)a.size(); i++) sum += a[i];`,
        keyTakeaway: "Ideal for prefix tracking, max-so-far, and range-based reads.",
      },
      {
        slug: "reverse-traversal",
        title: "Reverse Traversal",
        explanationEn: "Iterate from `n - 1` down to `0` when you need information from the right side (e.g., array leaders, suffix max).",
        explanationTe: "కుడి వైపు నుండి ఎడమకు (`n - 1` → `0`) తిరగడం — leaders లేదా right-max సమస్యలకు బెస్ట్.",
        codeExample: `int rightMax = INT_MIN;
for (int i = (int)a.size() - 1; i >= 0; i--) {
    if (a[i] > rightMax) rightMax = a[i];
}`,
        keyTakeaway: "Use signed `int i` — NEVER `size_t i >= 0`, which causes an infinite loop!",
      },
      {
        slug: "multiple-traversal",
        title: "Multiple Traversal",
        explanationEn: "Run two or three sequential O(n) passes (e.g., Pass 1 finds max, Pass 2 counts elements equal to max). Still O(n)!",
        explanationTe: "రెండు వేర్వేరు O(n) లూప్స్ వరుసగా నడిపినా మొత్తం కాంప్లెక్సిటీ O(n) నే అవుతుంది.",
        codeExample: `int mx = *max_element(a.begin(), a.end());
int cnt = 0;
for (int x : a) if (x == mx) cnt++;`,
        keyTakeaway: "Two clean passes are often easier and less bug-prone than one convoluted pass.",
      },
      {
        slug: "nested-traversal",
        title: "Nested Traversal",
        explanationEn: "When comparing each element against others or scanning rows × columns.",
        explanationTe: "2D గ్రిడ్ లేదా ప్రతి ఎలిమెంట్‌ను మిగతావాటితో పోల్చేటప్పుడు వాడతాము.",
        codeExample: `for (int r = 0; r < rows; r++)
    for (int c = 0; c < cols; c++)
        total += grid[r][c];`,
        keyTakeaway: "Always check total cells `rows * cols` to ensure runtime stays fast.",
      },
      {
        slug: "in-place-modification",
        title: "In-Place Modification",
        explanationEn: "Overwrite or swap elements directly inside the input vector to achieve O(1) auxiliary space.",
        explanationTe: "కొత్త array వాడకుండా ఉన్న array లోనే మార్పులు చేసి O(1) స్పేస్ సాధించవచ్చు.",
        codeExample: `int write = 0;
for (int x : a) if (x != 0) a[write++] = x;
while (write < (int)a.size()) a[write++] = 0;`,
        keyTakeaway: "Track a separate `write` index that never overtakes the `read` index.",
      },
      {
        slug: "frequency-counting",
        title: "Frequency Counting",
        explanationEn: "For small fixed value ranges (like lowercase `'a'..'z'`), a fixed array counts occurrences in O(n) time & O(1) space.",
        explanationTe: "చిన్న అక్షరాలు (`'a'..'z'`) లేదా చిన్న సంఖ్యల కోసం fixed array వాడి లెక్కలు సులభంగా చేయవచ్చు.",
        codeExample: `int freq[26] = {0};
for (char c : s) freq[c - 'a']++;`,
        keyTakeaway: "Fixed array counting beats hash maps on speed and cache locality.",
      },
    ],
    easyExamples: [
      {
        title: "Find All Leader Elements (From Right)",
        problemStatement: "An element is a leader if it is strictly greater than every element to its right. Return leaders in the order found from right to left.",
        input: "arr = [16, 17, 4, 3, 5, 2]",
        output: "[2, 5, 17]",
        explanation: "Walking from the right: 2 is always a leader; 5 > 2; 3 < 5; 4 < 5; 17 > 5; 16 < 17.",
        teluguExplanation: "కుడి వైపు నుండి వెనక్కి వస్తూ ఇప్పటి వరకు చూసిన గరిష్ట విలువ (`maxFromRight`) కంటే పెద్దది కనిపిస్తే అదే leader!",
        approach: "Traverse backwards maintaining `maxFromRight`. Whenever `arr[i] > maxFromRight`, record it and update `maxFromRight`.",
        cppCode: `#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int main() {
    vector<int> arr = {16, 17, 4, 3, 5, 2};
    int maxRight = INT_MIN;
    for (int i = (int)arr.size() - 1; i >= 0; i--) {
        if (arr[i] > maxRight) {
            cout << arr[i] << " ";
            maxRight = arr[i];
        }
    }
    cout << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=5 (2): 2 > INT_MIN → leader! maxRight = 2",
          "i=4 (5): 5 > 2 → leader! maxRight = 5",
          "i=3 (3): 3 <= 5 → skip",
          "i=2 (4): 4 <= 5 → skip",
          "i=1 (17): 17 > 5 → leader! maxRight = 17",
          "i=0 (16): 16 <= 17 → skip",
        ],
        dryRunColumns: ["i", "arr[i]", "maxRight (before)", "is leader?", "maxRight (after)"],
        dryRunRows: [
          { step: 1, state: { i: 5, "arr[i]": 2, "maxRight (before)": "-inf", "is leader?": "Yes", "maxRight (after)": 2 }, action: "Emit 2" },
          { step: 2, state: { i: 4, "arr[i]": 5, "maxRight (before)": 2, "is leader?": "Yes", "maxRight (after)": 5 }, action: "Emit 5" },
          { step: 3, state: { i: 3, "arr[i]": 3, "maxRight (before)": 5, "is leader?": "No", "maxRight (after)": 5 }, action: "Skip" },
          { step: 4, state: { i: 2, "arr[i]": 4, "maxRight (before)": 5, "is leader?": "No", "maxRight (after)": 5 }, action: "Skip" },
          { step: 5, state: { i: 1, "arr[i]": 17, "maxRight (before)": 5, "is leader?": "Yes", "maxRight (after)": 17 }, action: "Emit 17" },
          { step: 6, state: { i: 0, "arr[i]": 16, "maxRight (before)": 17, "is leader?": "No", "maxRight (after)": 17 }, action: "Skip" },
        ],
        timeComplexity: "O(n) single backward pass.",
        spaceComplexity: "O(1) extra space.",
      },
      {
        title: "Count Elements Strictly Greater Than Average",
        problemStatement: "Given a non-empty integer array, count how many elements are strictly greater than the array's average.",
        input: "arr = [2, 5, 1, 8, 4]",
        output: "2",
        explanation: "Sum = 20, count = 5, average = 4.0. Elements > 4.0 are 5 and 8 → 2 elements.",
        teluguExplanation: "మొదటి లూప్‌లో మొత్తం (`sum`) లెక్కిస్తాము. రెండవ లూప్‌లో `arr[i] * n > sum` ఉందేమో చెక్ చేసి (decimal లోపం లేకుండా!) లెక్కిస్తాము.",
        approach: "Pass 1: compute total `long long sum`. Pass 2: count elements where `1LL * x * n > sum` (avoids floating-point precision bugs!).",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {2, 5, 1, 8, 4};
    long long sum = 0;
    for (int x : arr) sum += x;
    int n = arr.size(), count = 0;
    for (int x : arr) {
        if (1LL * x * n > sum) count++;
    }
    cout << count << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Pass 1: sum = 2 + 5 + 1 + 8 + 4 = 20, n = 5",
          "Pass 2: x=2 → 10>20 No; x=5 → 25>20 Yes (1); x=1 → 5>20 No; x=8 → 40>20 Yes (2); x=4 → 20>20 No",
        ],
        dryRunColumns: ["x", "x * n", "sum", "strictly >?", "count"],
        dryRunRows: [
          { step: 1, state: { x: 2, "x * n": 10, sum: 20, "strictly >?": "No", count: 0 }, action: "Skip" },
          { step: 2, state: { x: 5, "x * n": 25, sum: 20, "strictly >?": "Yes", count: 1 }, action: "Increment" },
          { step: 3, state: { x: 1, "x * n": 5, sum: 20, "strictly >?": "No", count: 1 }, action: "Skip" },
          { step: 4, state: { x: 8, "x * n": 40, sum: 20, "strictly >?": "Yes", count: 2 }, action: "Increment" },
          { step: 5, state: { x: 4, "x * n": 20, sum: 20, "strictly >?": "No", count: 2 }, action: "Skip" },
        ],
        timeComplexity: "O(n) two linear passes.",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) per full pass. Two or three sequential passes remain O(n).",
      spaceSummary: "O(1) extra space when maintaining scalar state variables.",
      examples: [
        { caseName: "Single scan max", time: "O(n)", space: "O(1)", reason: "Visits each element once." },
        { caseName: "Right-to-left leaders", time: "O(n)", space: "O(1)", reason: "Avoids O(n²) right-side re-scan." },
      ],
    },
    commonMistakes: [
      { mistake: "Initializing `maxVal = 0` for arrays containing all negative numbers.", fix: "Use `arr[0]` or `INT_MIN`." },
      { mistake: "Using unsigned `size_t i` in a reverse loop `i >= 0`.", fix: "Use signed `int i = (int)arr.size() - 1`." },
    ],
    interviewTips: [
      "Always ask whether traversing from **right to left** removes a nested loop!",
      "Cross-multiply (`1LL * x * n > sum`) instead of dividing to avoid floating-point rounding bugs.",
    ],
    quickRevision: {
      summary: "Scan forward, backward, or in multiple O(n) passes with careful initialization (`INT_MIN`/`INT_MAX`) and signed loop indices.",
      summaryTe: "ముందుకు/వెనక్కి లేదా రెండు O(n) లూప్స్‌లో సరిగ్గా initialize చేసి సులభంగా సాల్వ్ చేయండి.",
      flashcards: [
        { front: "Why avoid `for (size_t i = n-1; i >= 0; i--)`?", backEn: "`size_t` is unsigned, so after 0 it wraps to a huge positive integer (infinite loop!).", backTe: "`size_t` unsigned కాబట్టి 0 తర్వాత పెద్ద సంఖ్యకు మారి infinite loop వస్తుంది." },
      ],
    },
    teachingScript:
      "Before reaching for advanced structures, ask: 'Can I solve this with one or two clean walks over the array?' Reverse traversal alone eliminates countless O(n²) traps.",
  },
  {
    id: "pat-3",
    patternNumber: 3,
    slug: "hashing",
    title: "Hashing",
    difficulty: "Beginner",
    estimatedMinutes: 130,
    isComplete: true,
    definitionEn:
      "Hashing maps keys (numbers, characters, strings) to array bucket indices using a hash function so you can insert, delete, and look up values in O(1) average time using `unordered_map` and `unordered_set`.",
    definitionTe:
      "Hashing అంటే ఏదైనా కీని (సంఖ్య/స్ట్రింగ్) హాష్ ఫంక్షన్ ద్వారా ఒక స్థానంలో దాచి, ఆ తర్వాత **O(1)** సగటు సమయంలో వెంటనే వెతికే టెక్నిక్. C++ లో దీని కోసం `unordered_map` మరియు `unordered_set` వాడతాము.",
    coreIdea: "Trade O(n) extra memory to eliminate repeated O(n) searches — turning O(n²) into O(n)!",
    specialFeatures: {
      characteristics: [
        "Average O(1) insert, lookup, and delete.",
        "Unordered storage (use `std::map`/`std::set` when sorted order is needed).",
        "Perfect for complement lookups (`target - x`) and frequency maps.",
      ],
      whatMakesItDifferent:
        "Hashing lets you ask 'Have I seen X before?' instantaneously without sorting or binary searching.",
      strengths: ["Massive speedup from O(n²) to O(n).", "Handles sparse, huge, or negative keys and strings effortlessly."],
      limitations: ["Uses O(n) extra memory.", "Worst-case O(n) per operation under adversarial hash collisions."],
    },
    uses: {
      realWorld: ["Database indexes", "Caching (Redis / LRU Cache)", "Duplicate detection in pipelines", "Spell checkers"],
      algorithmic: ["Frequency counting", "Anagram checking", "Two-sum style complement search", "Prefix-sum frequency tracking"],
      scenarios: ["When you need instant membership checks or counts per unique value."],
    },
    problemClues: {
      keywords: ["frequency / occurrences", "duplicate / unique", "seen before", "anagram", "pair sum (unsorted)", "group by key"],
      questionStructures: ["Find if a complement exists", "Count occurrences of every item", "Check if two arrays/strings contain identical multisets"],
    },
    whenToUse: {
      usefulConditions: ["Unsorted data where you repeatedly check 'does X exist?'", "n up to 10⁵–10⁶ and O(n) memory is permitted."],
      notAppropriate: ["When problem strictly requires O(1) extra space.", "When you need range queries like min/max between two keys (use ordered `map`/`set`)."],
      constraintHints: ["n <= 2×10⁵ with unsorted elements and 'find matching element' → strong Hashing signal."],
    },
    howToUse: {
      steps: [
        "Decide what to store: `unordered_set` (presence only) vs `unordered_map<Key, Value>` (frequency or index).",
        "Choose the key type (number, char, normalized string, sorted anagram key).",
        "On each element `x`, FIRST query the map/set (`count`/`find`) for what you need, THEN insert/update `x`.",
        "Be careful not to accidentally insert zero-entries via `mp[key]` during read checks.",
      ],
      cppTemplate: `unordered_map<int, int> seen;
for (int i = 0; i < (int)nums.size(); i++) {
    int need = target - nums[i];
    if (seen.count(need)) {
        return {seen[need], i};
    }
    seen[nums[i]] = i;
}`,
      pointerMovementNote: "Single left-to-right pass; hash table serves as instant memory of everything strictly to the left.",
      visualSteps: ["Check if complement exists in map", "If yes → answer found!", "Else → store current value & index in map"],
    },
    comparisons: [
      {
        otherPattern: "Sorting + Two Pointers",
        whenThisIsBetter: "When original indices must be preserved or O(n) time is needed.",
        whenOtherIsBetter: "When O(1) extra space is required (and sorting is allowed).",
        keyDifference: "Hashing costs O(n) space / O(n) time; Sorting costs O(1) space / O(n log n) time.",
      },
      {
        otherPattern: "Brute Force",
        whenThisIsBetter: "Almost always when n > 1000.",
        whenOtherIsBetter: "When n is tiny and zero extra memory is allowed.",
        keyDifference: "Hashing replaces the inner O(n) search loop with an O(1) lookup.",
      },
    ],
    subtopics: [
      {
        slug: "hash-maps",
        title: "Hash Maps (unordered_map)",
        explanationEn: "Maps keys to values (counts, indices, lists) in O(1) average time.",
        explanationTe: "key → value జతలను O(1) సగటు సమయంలో స్టోర్ మరియు వెతికేందుకు `unordered_map` వాడతాము.",
        codeExample: `unordered_map<string, int> score;
score["Arjun"] = 95;
if (score.count("Arjun")) cout << score["Arjun"];`,
        keyTakeaway: "Always use `count()` or `find()` to check existence before reading `mp[key]`.",
      },
      {
        slug: "hash-sets",
        title: "Hash Sets (unordered_set)",
        explanationEn: "Tracks unique keys when you only care whether an item was seen (no value needed).",
        explanationTe: "విలువ అవసరం లేకుండా 'ఇది ఇప్పటికే వచ్చిందా?' అని చెక్ చేయడానికి `unordered_set` ఉత్తమం.",
        codeExample: `unordered_set<int> s;
s.insert(42);
bool found = s.count(42) > 0;`,
        keyTakeaway: "Lighter memory footprint than `unordered_map<int, bool>`.",
      },
      {
        slug: "frequency-maps",
        title: "Frequency Maps",
        explanationEn: "Count how many times each element appears using `freq[x]++`.",
        explanationTe: "ప్రతి ఎలిమెంట్ ఎన్ని సార్లు వచ్చిందో లెక్కించడానికి `freq[x]++` వాడతాము.",
        codeExample: `unordered_map<int, int> freq;
for (int x : arr) freq[x]++;`,
        keyTakeaway: "Core building block for anagrams, majority elements, and sliding windows.",
      },
      {
        slug: "duplicate-detection",
        title: "Duplicate Detection",
        explanationEn: "Detect duplicates in a single pass: if `seen.insert(x).second == false`, `x` is a duplicate!",
        explanationTe: "`seen.count(x)` నిజమైతే `x` మళ్లీ వచ్చినట్లు (డూప్లికేట్) గుర్తించవచ్చు.",
        codeExample: `unordered_set<int> seen;
for (int x : arr) {
    if (!seen.insert(x).second) return true;
}
return false;`,
        keyTakeaway: "`insert()` returns `{iterator, bool inserted}` so you avoid hashing twice!",
      },
      {
        slug: "lookup-optimization",
        title: "Lookup Optimization",
        explanationEn: "Convert 'check if complement exists' from nested scan O(n²) into single-pass O(n).",
        explanationTe: "లోపలి లూప్‌లో వెతకడానికి బదులు హాష్ మ్యాప్‌లో O(1) లో కనుగొనవచ్చు.",
        codeExample: `// Need y such that x + y == target => y = target - x
if (seen.count(target - x)) { /* found! */ }`,
        keyTakeaway: "Always query BEFORE inserting so an element doesn't pair with itself!",
      },
      {
        slug: "collision-concepts",
        title: "Collision Concepts",
        explanationEn: "Two distinct keys can hash to the same bucket. C++ handles collisions via chaining (linked lists/buckets). Poor hashes degrade O(1) toward O(n).",
        explanationTe: "రెండు వేర్వేరు కీలు ఒకే bucket కి రావడాన్ని **collision** అంటారు. C++ దీనిని chaining ద్వారా నిర్వహిస్తుంది.",
        codeExample: `// Tip: Call reserve() if you know approx size to reduce rehashing!
unordered_map<int, int> mp;
mp.reserve(100000);`,
        keyTakeaway: "Use `mp.reserve(n)` for large inputs to avoid repeated expensive rehashes.",
      },
    ],
    easyExamples: [
      {
        title: "Count Pairs With Given Difference K (Using Set)",
        problemStatement: "Given an array of distinct integers and positive integer `k`, count how many pairs `(a, b)` satisfy `b - a == k`.",
        input: "nums = [1, 5, 3, 4, 2], k = 2",
        output: "3",
        explanation: "Valid pairs are (1,3), (2,4), (3,5) → 3 pairs.",
        teluguExplanation: "అన్ని సంఖ్యలను `unordered_set` లో వేసి, ప్రతి `x` కోసం `x + k` సెట్‌లో ఉందా అని O(1) లో చెక్ చేస్తాము.",
        approach: "Insert all numbers into an `unordered_set`, then count how many `x` have `x + k` inside the set.",
        cppCode: `#include <iostream>
#include <vector>
#include <unordered_set>
using namespace std;

int main() {
    vector<int> nums = {1, 5, 3, 4, 2};
    int k = 2;
    unordered_set<int> s(nums.begin(), nums.end());
    int count = 0;
    for (int x : nums) {
        if (s.count(x + k)) count++;
    }
    cout << count << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Set s = {1, 2, 3, 4, 5}",
          "x=1 → x+2=3 in s? Yes → count=1",
          "x=5 → x+2=7 in s? No → count=1",
          "x=3 → x+2=5 in s? Yes → count=2",
          "x=4 → x+2=6 in s? No → count=2",
          "x=2 → x+2=4 in s? Yes → count=3",
        ],
        dryRunColumns: ["x", "x + k", "in set?", "count"],
        dryRunRows: [
          { step: 1, state: { x: 1, "x + k": 3, "in set?": "Yes", count: 1 }, action: "Increment" },
          { step: 2, state: { x: 5, "x + k": 7, "in set?": "No", count: 1 }, action: "Skip" },
          { step: 3, state: { x: 3, "x + k": 5, "in set?": "Yes", count: 2 }, action: "Increment" },
          { step: 4, state: { x: 4, "x + k": 6, "in set?": "No", count: 2 }, action: "Skip" },
          { step: 5, state: { x: 2, "x + k": 4, "in set?": "Yes", count: 3 }, action: "Increment" },
        ],
        timeComplexity: "O(n) average.",
        spaceComplexity: "O(n) for the hash set.",
      },
      {
        title: "Most Frequent Word in a List",
        problemStatement: "Given a list of words, find the word that appears most frequently (assume unique winner).",
        input: "words = [\"cat\", \"dog\", \"cat\", \"bird\", \"cat\", \"dog\"]",
        output: "cat (3)",
        explanation: "cat appears 3 times, dog 2 times, bird 1 time.",
        teluguExplanation: "`unordered_map<string, int>` లో ప్రతి పదం యొక్క కౌంట్ పెంచుతూ, గరిష్ట కౌంట్ ఉన్న పదాన్ని ట్రాక్ చేస్తాము.",
        approach: "Update `freq[word]++` and simultaneously track `bestWord` and `bestCount`.",
        cppCode: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    vector<string> words = {"cat", "dog", "cat", "bird", "cat", "dog"};
    unordered_map<string, int> freq;
    string bestWord;
    int bestCount = 0;
    for (const string& w : words) {
        int c = ++freq[w];
        if (c > bestCount) {
            bestCount = c;
            bestWord = w;
        }
    }
    cout << bestWord << " (" << bestCount << ")\\n";
    return 0;
}`,
        dryRunNarrative: [
          "\"cat\" → freq[cat]=1 → best=\"cat\" (1)",
          "\"dog\" → freq[dog]=1 → best=\"cat\" (1)",
          "\"cat\" → freq[cat]=2 → best=\"cat\" (2)",
          "\"bird\" → freq[bird]=1 → best=\"cat\" (2)",
          "\"cat\" → freq[cat]=3 → best=\"cat\" (3)",
          "\"dog\" → freq[dog]=2 → best=\"cat\" (3)",
        ],
        dryRunColumns: ["word", "new freq", "bestWord", "bestCount"],
        dryRunRows: [
          { step: 1, state: { word: "cat", "new freq": 1, bestWord: "cat", bestCount: 1 }, action: "Update best" },
          { step: 2, state: { word: "dog", "new freq": 1, bestWord: "cat", bestCount: 1 }, action: "Keep best" },
          { step: 3, state: { word: "cat", "new freq": 2, bestWord: "cat", bestCount: 2 }, action: "Update best" },
          { step: 4, state: { word: "bird", "new freq": 1, bestWord: "cat", bestCount: 2 }, action: "Keep best" },
          { step: 5, state: { word: "cat", "new freq": 3, bestWord: "cat", bestCount: 3 }, action: "Update best" },
          { step: 6, state: { word: "dog", "new freq": 2, bestWord: "cat", bestCount: 3 }, action: "Keep best" },
        ],
        timeComplexity: "O(n * L) where L is average word length.",
        spaceComplexity: "O(n * L) for storing unique words.",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Average O(1) per insert/find/erase → O(n) total. Worst-case O(n) per op on collisions (rare).",
      spaceSummary: "O(k) where k is the number of distinct keys stored (at most O(n)).",
      examples: [
        { caseName: "Frequency count", time: "O(n)", space: "O(n)", reason: "One hash insert/update per element." },
        { caseName: "Sorted std::map", time: "O(n log n)", space: "O(n)", reason: "Balanced BST guarantees worst-case O(log n) per op." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `mp[key]` inside an `if` condition just to check existence.", fix: "Use `mp.count(key)` or `mp.find(key) != mp.end()` so you don't insert dummy zeros." },
      { mistake: "Forgetting to query BEFORE inserting in complement-pair problems.", fix: "Check `target - x` first, then execute `seen[x] = i`." },
    ],
    interviewTips: [
      "Mention worst-case O(n) collision behavior of `unordered_map` and say you can fall back to `std::map` (guaranteed O(log n)) or a custom hash if needed.",
      "Whenever you have lowercase letters only, prefer `int freq[26]` over a hash map!",
    ],
    quickRevision: {
      summary: "Remember seen values with `unordered_set` or counts/indices with `unordered_map` to cut O(n²) scans down to O(n).",
      summaryTe: "ముందు చూసిన విలువలు గుర్తుంచుకోవడానికి `unordered_set` / `unordered_map` వాడి O(n²) ను O(n) చేయండి.",
      flashcards: [
        { front: "Difference between `map` and `unordered_map`?", backEn: "`map` is sorted (Red-Black Tree, O(log n)); `unordered_map` is unsorted (Hash Table, avg O(1)).", backTe: "`map` సార్ట్ అయి ఉంటుంది (O(log n)); `unordered_map` సగటున O(1) కానీ సార్ట్ ఉండదు." },
      ],
    },
    teachingScript:
      "Ask yourself: 'Is my inner loop just asking if a value already appeared?' If yes, replace that inner loop with an `unordered_map` or `unordered_set` and watch your time complexity drop from quadratic to linear.",
  },
  {
    id: "pat-4",
    patternNumber: 4,
    slug: "two-pointers",
    title: "Two Pointers",
    difficulty: "Beginner",
    estimatedMinutes: 120,
    isComplete: true,
    definitionEn:
      "Two Pointers uses two indices that move through a linear structure (array, string, or linked list) in a coordinated way — either toward each other from opposite ends, or in the same direction — to solve problems in O(n) time and O(1) space.",
    definitionTe:
      "Two Pointers అంటే ఒక array లేదా స్ట్రింగ్‌పై రెండు ఇండెక్స్‌లను (`left`, `right` లేదా `slow`, `fast`) సమన్వయంతో కదుపుతూ **O(n)** సమయం మరియు **O(1)** మెమొరీలో సమస్యలు పరిష్కరించే శక్తివంతమైన టెక్నిక్.",
    coreIdea: "Leverage sorted order or symmetry so every pointer move safely rules out an entire group of impossible answers.",
    specialFeatures: {
      characteristics: ["Zero extra memory — pure O(1) auxiliary space.", "Each pointer traverses the array at most once → O(n).", "Works on both arrays/strings and linked lists."],
      whatMakesItDifferent: "Unlike Hashing, Two Pointers needs no extra hash table; unlike Sliding Window, it often compares non-contiguous endpoints.",
      strengths: ["O(n) time, O(1) space.", "Clean, concise code ideal for interviews."],
      limitations: ["Pair-sum variant requires **sorted** input (which costs O(n log n) if not pre-sorted)."],
    },
    uses: {
      realWorld: ["Merging sorted logs/streams", "Symmetric palindrome validation", "Memory compaction / deduplication"],
      algorithmic: ["Pair sum on sorted array", "3Sum (fix one + two pointers)", "Reversing & partitioning", "Cycle detection (fast/slow)"],
      scenarios: ["Sorted arrays, palindromes, in-place element removal, or merging two sorted sequences."],
    },
    problemClues: {
      keywords: ["sorted array", "pair/triplet sum", "palindrome", "in-place remove/move", "merge two sorted", "O(1) extra space"],
      questionStructures: ["Find two elements meeting a condition in a sorted list.", "Reorder elements in-place without extra arrays."],
    },
    whenToUse: {
      usefulConditions: ["Array is already sorted (or sorting is allowed).", "Problem checks symmetry from both ends.", "In-place filtering or compaction."],
      notAppropriate: ["Unsorted array where original indices matter and sorting breaks them (use Hashing instead)."],
      constraintHints: ["n up to 10⁶ with O(1) space requirement."],
    },
    howToUse: {
      steps: [
        "Pick the variant: Opposite-direction (`l = 0, r = n-1`), Same-direction (`slow = 0, fast = 0`), or Fast/Slow (`1x` vs `2x`).",
        "Define the exact pointer invariant (what region is guaranteed processed?).",
        "Decide clearly when to advance `l++`, decrement `r--`, or move both.",
        "Stop safely (`while (l < r)` or `while (fast < n)`).",
      ],
      cppTemplate: `int l = 0, r = (int)nums.size() - 1;
while (l < r) {
    int sum = nums[l] + nums[r];
    if (sum == target) return {l, r};
    if (sum < target) l++;
    else r--;
}`,
      pointerMovementNote: "Because the array is sorted: if sum < target we MUST move `l` right to increase sum; if sum > target we MUST move `r` left to decrease sum.",
      visualSteps: ["[1, 2, 4, 6, 9]  l=0(1), r=4(9) → sum=10", "If target=8: 10 > 8 → move r left → r=3(6)", "sum=1+6=7 < 8 → move l right → l=1(2) → sum=2+6=8 ✓"],
    },
    comparisons: [
      {
        otherPattern: "Sliding Window",
        whenThisIsBetter: "When comparing endpoints, merging sorted arrays, or checking pairs (not contiguous subarray properties).",
        whenOtherIsBetter: "When optimizing a **contiguous subarray/substring** length, sum, or character frequency.",
        keyDifference: "Two pointers can jump/compare any two ends; Sliding Window specifically tracks the contents *inside* `[l..r]`.",
      },
      {
        otherPattern: "Hashing",
        whenThisIsBetter: "When sorted input is given or O(1) space is mandatory.",
        whenOtherIsBetter: "When unsorted input requires preserving original indices in O(n) time.",
        keyDifference: "Two pointers saves memory; Hashing saves sorting time.",
      },
    ],
    subtopics: [
      {
        slug: "opposite-direction",
        title: "Opposite Direction",
        explanationEn: "Start `l = 0`, `r = n - 1` and move inward until `l >= r`. Classic for sorted pair sums and palindromes.",
        explanationTe: "`l = 0`, `r = n - 1` నుండి మొదలై మధ్యలో కలిసే వరకు కదుపుతాము.",
        codeExample: `int l = 0, r = n - 1;
while (l < r) { swap(a[l++], a[r--]); }`,
        keyTakeaway: "Total steps <= n/2.",
      },
      {
        slug: "same-direction",
        title: "Same Direction",
        explanationEn: "Two pointers move left-to-right at different speeds — e.g., merging two sorted lists or finding intersections.",
        explanationTe: "రెండు పాయింటర్లు ఒకే దిశలో (ఎడమ నుండి కుడికి) వేర్వేరు వేగాలతో కదులుతాయి.",
        codeExample: `int i = 0, j = 0;
while (i < n && j < m) {
    if (a[i] < b[j]) i++;
    else if (a[i] > b[j]) j++;
    else { common.push_back(a[i]); i++; j++; }
}`,
        keyTakeaway: "O(n + m) total work.",
      },
      {
        slug: "fast-and-slow-pointers",
        title: "Fast and Slow Pointers",
        explanationEn: "`slow` moves 1 step while `fast` moves 2 steps. Finds the middle of a list or detects cycles in O(1) space.",
        explanationTe: "`slow` ఒక అడుగు, `fast` రెండు అడుగులు వేస్తుంది — మధ్య భాగం మరియు cycle కనుగొనడానికి బెస్ట్.",
        codeExample: `ListNode* slow = head;
ListNode* fast = head;
while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
}`,
        keyTakeaway: "If there's a cycle, `fast` gains 1 step per turn and MUST collide with `slow`.",
      },
      {
        slug: "read-and-write-pointers",
        title: "Read and Write Pointers",
        explanationEn: "`read` scans every item; `write` stores the next kept item at the front for O(1)-space filtering.",
        explanationTe: "`read` అన్నింటినీ చూస్తుంది, `write` ఉంచాల్సిన వాటిని మాత్రమే ముందు భాగంలో రాస్తుంది.",
        codeExample: `int write = 0;
for (int read = 0; read < n; read++)
    if (a[read] != val) a[write++] = a[read];`,
        keyTakeaway: "After the loop, `write` equals the new valid length.",
      },
      {
        slug: "pair-sum",
        title: "Pair Sum (Sorted)",
        explanationEn: "Check `nums[l] + nums[r]` against target; move `l++` if too small, `r--` if too large.",
        explanationTe: "మొత్తం తక్కువగా ఉంటే `l++`, ఎక్కువగా ఉంటే `r--` చేస్తాము.",
        codeExample: `if (nums[l] + nums[r] < target) l++;
else if (nums[l] + nums[r] > target) r--;`,
        keyTakeaway: "Also powers 3Sum (outer loop + sorted Two Pointers).",
      },
      {
        slug: "palindrome-checking",
        title: "Palindrome Checking",
        explanationEn: "Verify `s[l] == s[r]` moving inward; return false at the first mismatch.",
        explanationTe: "రెండు చివర్ల అక్షరాలు సమానంగా ఉన్నాయో లేదో లోపలికి వెళ్తూ పోలుస్తాం.",
        codeExample: `bool isPal(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) if (s[l++] != s[r--]) return false;
    return true;
}`,
        keyTakeaway: "O(n) time, O(1) space — beats reversing into a new string.",
      },
    ],
    easyExamples: [
      {
        title: "Sorted Squares Check (Find Zero-Sum Pair)",
        problemStatement: "Given a sorted integer array (may have negatives), check whether there exists a pair of distinct elements that sum to `0`.",
        input: "arr = [-5, -2, 0, 1, 2, 4]",
        output: "true (-2, 2)",
        explanation: "-2 + 2 = 0 found in O(n) without any hash set.",
        teluguExplanation: "`l` ఎడమ చివర, `r` కుడి చివర ఉంచి మొత్తం `0` తో పోలుస్తాము. `-5 + 4 = -1 < 0` కాబట్టి `l++`, ఆపై `-2 + 4 = 2 > 0` కాబట్టి `r--`!",
        approach: "Opposite-direction two pointers comparing `arr[l] + arr[r]` to 0.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {-5, -2, 0, 1, 2, 4};
    int l = 0, r = (int)arr.size() - 1;
    while (l < r) {
        int s = arr[l] + arr[r];
        if (s == 0) {
            cout << "true (" << arr[l] << ", " << arr[r] << ")\\n";
            return 0;
        } else if (s < 0) {
            l++;
        } else {
            r--;
        }
    }
    cout << "false\\n";
    return 0;
}`,
        dryRunNarrative: [
          "l=0 (-5), r=5 (4): sum=-1 < 0 → l++",
          "l=1 (-2), r=5 (4): sum=2 > 0 → r--",
          "l=1 (-2), r=4 (2): sum=0 → FOUND (-2, 2)!",
        ],
        dryRunColumns: ["l", "r", "arr[l]", "arr[r]", "sum", "move"],
        dryRunRows: [
          { step: 1, state: { l: 0, r: 5, "arr[l]": -5, "arr[r]": 4, sum: -1, move: "l++" }, action: "Sum too small" },
          { step: 2, state: { l: 1, r: 5, "arr[l]": -2, "arr[r]": 4, sum: 2, move: "r--" }, action: "Sum too big" },
          { step: 3, state: { l: 1, r: 4, "arr[l]": -2, "arr[r]": 2, sum: 0, move: "stop" }, action: "Return true" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Count Common Elements in Two Sorted Arrays",
        problemStatement: "Given two sorted arrays `a` and `b` of distinct integers, count how many elements appear in both.",
        input: "a = [1, 3, 4, 7, 9], b = [2, 3, 5, 7, 10]",
        output: "2",
        explanation: "Both arrays contain 3 and 7 → count = 2.",
        teluguExplanation: "రెండు arrays సార్ట్ అయి ఉన్నాయి కాబట్టి ఏ విలువ చిన్నదో ఆ పాయింటర్ ముందుకు జరుపుతాం. సమానమైతే కౌంట్ పెంచి రెండింటినీ జరుపుతాం.",
        approach: "Same-direction two pointers `i` on `a`, `j` on `b`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {1, 3, 4, 7, 9};
    vector<int> b = {2, 3, 5, 7, 10};
    int i = 0, j = 0, common = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] == b[j]) { common++; i++; j++; }
        else if (a[i] < b[j]) i++;
        else j++;
    }
    cout << common << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0(1), j=0(2): 1<2 → i++",
          "i=1(3), j=0(2): 3>2 → j++",
          "i=1(3), j=1(3): match! common=1, i++, j++",
          "i=2(4), j=2(5): 4<5 → i++",
          "i=3(7), j=2(5): 7>5 → j++",
          "i=3(7), j=3(7): match! common=2, i++, j++",
          "i=4(9), j=4(10): 9<10 → i++ (end)",
        ],
        dryRunColumns: ["i", "j", "a[i]", "b[j]", "compare", "common"],
        dryRunRows: [
          { step: 1, state: { i: 0, j: 0, "a[i]": 1, "b[j]": 2, compare: "a<b (i++)", common: 0 }, action: "Advance i" },
          { step: 2, state: { i: 1, j: 0, "a[i]": 3, "b[j]": 2, compare: "a>b (j++)", common: 0 }, action: "Advance j" },
          { step: 3, state: { i: 1, j: 1, "a[i]": 3, "b[j]": 3, compare: "equal", common: 1 }, action: "Count & both++" },
          { step: 4, state: { i: 2, j: 2, "a[i]": 4, "b[j]": 5, compare: "a<b (i++)", common: 1 }, action: "Advance i" },
          { step: 5, state: { i: 3, j: 2, "a[i]": 7, "b[j]": 5, compare: "a>b (j++)", common: 1 }, action: "Advance j" },
          { step: 6, state: { i: 3, j: 3, "a[i]": 7, "b[j]": 7, compare: "equal", common: 2 }, action: "Count & both++" },
          { step: 7, state: { i: 4, j: 4, "a[i]": 9, "b[j]": 10, compare: "a<b (i++)", common: 2 }, action: "Done" },
        ],
        timeComplexity: "O(n + m).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) (or O(n + m) for two arrays). If sorting is required first: O(n log n).",
      spaceSummary: "O(1) auxiliary space.",
      examples: [
        { caseName: "Sorted pair sum", time: "O(n)", space: "O(1)", reason: "Each step shrinks r - l by 1." },
        { caseName: "Read/write compaction", time: "O(n)", space: "O(1)", reason: "Single pass overwrite." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `while (l <= r)` when two distinct indices are required.", fix: "Use `while (l < r)` so the same element isn't paired with itself." },
      { mistake: "Forgetting to skip duplicate values in 3Sum / unique-triplet problems.", fix: "Advance `while (l < r && nums[l] == nums[l-1]) l++;` after a match." },
    ],
    interviewTips: [
      "Draw the array and clearly explain *why* moving the chosen pointer can never skip the optimal answer!",
    ],
    quickRevision: {
      summary: "Two pointers eliminate nested loops on sorted, symmetric, or in-place tasks in O(n) time and O(1) space.",
      summaryTe: "సార్ట్ చేసిన arrays లేదా పాలీండ్రోమ్ సమస్యలను O(n) టైమ్ & O(1) స్పేస్ లో సాల్వ్ చేయడానికి Two Pointers బెస్ట్.",
      flashcards: [
        { front: "In sorted Pair Sum, why move `l++` when `sum < target`?", backEn: "Because pairing `nums[l]` with any smaller index than `r` would only make the sum even smaller.", backTe: "`r` కంటే చిన్న సంఖ్యలతో `nums[l]` కలిపితే మొత్తం ఇంకా తగ్గుతుంది కాబట్టి `l` ను పెంచాలి." },
      ],
    },
    teachingScript:
      "Think of Two Pointers like pinching an array from both ends. Every single comparison lets you permanently discard one side — that's why O(n²) collapses into O(n)!",
  },
];
