import type { DsaPattern } from "@/types/dsa";

export const PATTERNS_BATCH_2: DsaPattern[] = [
  {
    id: "pat-5",
    patternNumber: 5,
    slug: "sliding-window",
    title: "Sliding Window",
    difficulty: "Beginner",
    estimatedMinutes: 135,
    isComplete: true,
    definitionEn:
      "Sliding Window maintains a contiguous subarray or substring `[left..right]` and updates its state incrementally as `right` expands forward and `left` shrinks from behind, turning O(n×k) or O(n²) subarray loops into O(n).",
    definitionTe:
      "Sliding Window అంటే ఒక వరుస subarray లేదా substring `[left..right]` ని కిటికీ (window) లాగా ముందుకు జరుపుతూ, ప్రతి సారి మొత్తం మళ్లీ లెక్కించకుండా **O(n)** సమయంలో సమాధానం కనుగొనడం.",
    coreIdea: "Add the incoming right element, remove the outgoing left element — never recompute the overlapping middle!",
    specialFeatures: {
      characteristics: ["Always deals with **contiguous** elements (subarrays / substrings).", "Each pointer moves strictly forward — total moves <= 2n → O(n).", "Comes in Fixed-Size and Variable-Size variants."],
      whatMakesItDifferent: "Unlike generic Two Pointers, Sliding Window tracks aggregate state (sum, count, frequency map) of *everything inside* the window.",
      strengths: ["Converts O(n×k) and O(n²) contiguous problems to O(n).", "Clean, repeatable expand-then-shrink template."],
      limitations: ["Variable-size sum window usually requires **non-negative** numbers (otherwise shrinking doesn't guarantee sum decreases — use Prefix Sum + Hashing!)."],
    },
    uses: {
      realWorld: ["Network rate limiters (requests in last 60s)", "Moving averages in finance", "Streaming video/audio buffers"],
      algorithmic: ["Max sum subarray of size k", "Longest substring without repeats", "Minimum window containing all target chars"],
      scenarios: ["Contiguous subarray/substring optimization questions."],
    },
    problemClues: {
      keywords: ["contiguous subarray", "substring", "window of size k", "longest/shortest subarray with condition", "at most k distinct"],
      questionStructures: ["Find the longest/minimum length contiguous slice meeting a constraint."],
    },
    whenToUse: {
      usefulConditions: ["Elements must be contiguous.", "Window validity is monotonic when adding/removing elements (e.g., all positive numbers for sum, or character frequency)."],
      notAppropriate: ["Subsequence problems (non-contiguous).", "Subarray sum with negative numbers (use Prefix Sum + Hash Map)."],
      constraintHints: ["n up to 10⁵–10⁶ asking for longest/shortest contiguous slice."],
    },
    howToUse: {
      steps: [
        "Initialize `left = 0` and window state (sum, `unordered_map<char,int>`, distinct count).",
        "Loop `right` from `0` to `n - 1` and ADD `arr[right]` into the window.",
        "If Fixed-Size `k`: once `right - left + 1 == k`, update answer, then REMOVE `arr[left]` and do `left++`.",
        "If Variable-Size: while the window is invalid (or valid for minimum-window), shrink from `left++` updating state and answer.",
      ],
      cppTemplate: `int left = 0, windowSum = 0, best = 0;
for (int right = 0; right < (int)nums.size(); right++) {
    windowSum += nums[right];               // expand
    while (windowSum > target) {            // shrink when invalid
        windowSum -= nums[left++];
    }
    best = max(best, right - left + 1);     // record valid window
}`,
      pointerMovementNote: "`right` expands by 1 every iteration; `left` only advances forward to restore validity.",
      visualSteps: ["Expand `right` → window grows", "Condition violated → shrink `left` until valid again", "Window length is always `right - left + 1`"],
    },
    comparisons: [
      {
        otherPattern: "Two Pointers",
        whenThisIsBetter: "When the question asks about a **contiguous** range `[l..r]` and its internal sum/frequency.",
        whenOtherIsBetter: "When picking two separate elements (e.g., sorted pair sum).",
        keyDifference: "Sliding Window tracks the interior contents; Two Pointers mostly checks the two endpoints.",
      },
      {
        otherPattern: "Prefix Sum + Hashing",
        whenThisIsBetter: "Non-negative numbers or character constraints — O(1) or O(alphabet) space.",
        whenOtherIsBetter: "When arrays contain **negative numbers** and you need exact subarray sums.",
        keyDifference: "Negatives break the monotonic shrink rule of Sliding Window.",
      },
    ],
    subtopics: [
      {
        slug: "fixed-size-window",
        title: "Fixed-Size Window",
        explanationEn: "Window length is always `k`. Slide by adding `arr[right]` and subtracting `arr[right - k]`.",
        explanationTe: "విండో సైజు `k` ఎప్పుడూ స్థిరంగా ఉంటుంది. కొత్తది కలిపి, పాతది తీసేస్తాము.",
        codeExample: `int sum = 0, best = INT_MIN;
for (int i = 0; i < n; i++) {
    sum += a[i];
    if (i >= k - 1) { best = max(best, sum); sum -= a[i - k + 1]; }
}`,
        keyTakeaway: "Check `if (i >= k - 1)` to wait until the first full window forms.",
      },
      {
        slug: "variable-size-window",
        title: "Variable-Size Window",
        explanationEn: "Expand `right` to include elements and shrink `left` dynamically whenever constraints break.",
        explanationTe: "అవసరాన్ని బట్టి విండోను పెంచుతాం (`right++`) మరియు తగ్గిస్తాం (`left++`).",
        codeExample: `for (int r = 0; r < n; r++) {
    sum += a[r];
    while (sum > limit) sum -= a[l++];
    ans = max(ans, r - l + 1);
}`,
        keyTakeaway: "Outer `for` + inner `while` still runs in **O(n)** because `l` moves at most `n` times total!",
      },
      {
        slug: "expanding-and-shrinking",
        title: "Expanding and Shrinking",
        explanationEn: "Think: Expand to explore new candidates, Shrink to keep the window legal (for max-len) or as tight as possible (for min-len).",
        explanationTe: "గరిష్ట పొడవు కోసం చెల్లనిది అయినప్పుడు తగ్గించండి; కనిష్ట పొడవు కోసం చెల్లుబాటు అయినంత వరకు తగ్గించండి.",
        codeExample: `// For MINIMUM valid window, update answer INSIDE the while loop!
while (valid) { ans = min(ans, r - l + 1); remove(a[l++]); }`,
        keyTakeaway: "Longest valid → update answer AFTER `while`. Shortest valid → update INSIDE `while`.",
      },
      {
        slug: "window-frequency-maps",
        title: "Window Frequency Maps",
        explanationEn: "Keep `unordered_map<char,int>` or `int freq[26]` representing characters currently inside `[l..r]`.",
        explanationTe: "విండో లోపల ఉన్న అక్షరాల కౌంట్‌ను `freq[26]` లేదా map లో దాస్తాము.",
        codeExample: `freq[s[r] - 'a']++;
while (freq[s[r] - 'a'] > 1) freq[s[l++] - 'a']--;`,
        keyTakeaway: "Remember to erase keys with count 0 if using `mp.size()` to count distinct chars!",
      },
      {
        slug: "maximum-minimum-window",
        title: "Maximum / Minimum Window",
        explanationEn: "Optimize window span `r - l + 1` once validity is achieved.",
        explanationTe: "సరైన విండో యొక్క పొడవు ఎప్పుడూ `r - l + 1`.",
        codeExample: `int windowLen = right - left + 1;`,
        keyTakeaway: "Common off-by-one mistake: writing `right - left` instead of `right - left + 1`.",
      },
      {
        slug: "substring-problems",
        title: "Substring Problems",
        explanationEn: "Match patterns, anagrams, or unique characters inside a string without generating O(n²) substrings.",
        explanationTe: "O(n²) substrings సృష్టించకుండా ఒకే pass లో స్ట్రింగ్ సమస్యలు పరిష్కరించండి.",
        codeExample: `if (windowFreq == targetFreq) matches.push_back(l);`,
        keyTakeaway: "Comparing two `array<int, 26>` frequency arrays takes constant O(26) = O(1) time!",
      },
    ],
    easyExamples: [
      {
        title: "Maximum Sum of Any Contiguous Subarray of Size K",
        problemStatement: "Given an integer array `nums` and window size `k`, find the maximum sum of any contiguous subarray of length `k`.",
        input: "nums = [2, 1, 5, 1, 3, 2], k = 3",
        output: "9",
        explanation: "Subarrays of size 3: [2,1,5]=8, [1,5,1]=7, [5,1,3]=9, [1,3,2]=6. Maximum is 9.",
        teluguExplanation: "మొదటి 3 ఎలిమెంట్ల మొత్తం `8`. తరువాత ప్రతి అడుగుకు కొత్త ఎలిమెంట్ కలిపి, బయటకు వెళ్లిన ఎలిమెంట్ తీసేస్తాము.",
        approach: "Fixed-size sliding window keeping a running sum.",
        cppCode: `#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int main() {
    vector<int> nums = {2, 1, 5, 1, 3, 2};
    int k = 3, sum = 0, best = INT_MIN;
    for (int i = 0; i < (int)nums.size(); i++) {
        sum += nums[i];
        if (i >= k - 1) {
            best = max(best, sum);
            sum -= nums[i - k + 1];
        }
    }
    cout << best << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "i=0: sum=2 (window incomplete)",
          "i=1: sum=3 (window incomplete)",
          "i=2: sum=8 → best=8, remove nums[0]=2 → sum=6",
          "i=3: sum=7 → best=8, remove nums[1]=1 → sum=6",
          "i=4: sum=9 → best=9, remove nums[2]=5 → sum=4",
          "i=5: sum=6 → best=9, remove nums[3]=1 → sum=5",
        ],
        dryRunColumns: ["i", "nums[i]", "window", "sum", "best"],
        dryRunRows: [
          { step: 1, state: { i: 0, "nums[i]": 2, window: "[2]", sum: 2, best: "-inf" }, action: "Build" },
          { step: 2, state: { i: 1, "nums[i]": 1, window: "[2,1]", sum: 3, best: "-inf" }, action: "Build" },
          { step: 3, state: { i: 2, "nums[i]": 5, window: "[2,1,5]", sum: 8, best: 8 }, action: "Slide out 2" },
          { step: 4, state: { i: 3, "nums[i]": 1, window: "[1,5,1]", sum: 7, best: 8 }, action: "Slide out 1" },
          { step: 5, state: { i: 4, "nums[i]": 3, window: "[5,1,3]", sum: 9, best: 9 }, action: "New best! Slide out 5" },
          { step: 6, state: { i: 5, "nums[i]": 2, window: "[1,3,2]", sum: 6, best: 9 }, action: "Slide out 1" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Longest Subarray With Sum <= S (Positive Integers)",
        problemStatement: "Given positive integers `nums` and limit `S`, return the length of the longest contiguous subarray with sum `<= S`.",
        input: "nums = [3, 1, 2, 1, 4], S = 5",
        output: "3",
        explanation: "Subarray `[1, 2, 1]` has sum 4 <= 5 and length 3.",
        teluguExplanation: "`right` తో కలుపుతూ, `sum > S` అయినప్పుడు `left` నుండి తీసేస్తాము. ప్రతి దశలో గరిష్ట పొడవు `right - left + 1` అప్‌డేట్ చేస్తాము.",
        approach: "Variable-size sliding window: expand right, shrink left while `sum > S`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 1, 2, 1, 4};
    int S = 5, l = 0, sum = 0, best = 0;
    for (int r = 0; r < (int)nums.size(); r++) {
        sum += nums[r];
        while (sum > S) sum -= nums[l++];
        best = max(best, r - l + 1);
    }
    cout << best << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "r=0: sum=3 <= 5 → window [3], best=1",
          "r=1: sum=4 <= 5 → window [3,1], best=2",
          "r=2: sum=6 > 5 → remove 3 (l=1), sum=3 → window [1,2], best=2",
          "r=3: sum=4 <= 5 → window [1,2,1], best=3",
          "r=4: sum=8 > 5 → remove 1 (l=2), 2 (l=3) → sum=5 → window [1,4], best=3",
        ],
        dryRunColumns: ["r", "l (after)", "window", "sum", "len", "best"],
        dryRunRows: [
          { step: 1, state: { r: 0, "l (after)": 0, window: "[3]", sum: 3, len: 1, best: 1 }, action: "Keep" },
          { step: 2, state: { r: 1, "l (after)": 0, window: "[3,1]", sum: 4, len: 2, best: 2 }, action: "New best" },
          { step: 3, state: { r: 2, "l (after)": 1, window: "[1,2]", sum: 3, len: 2, best: 2 }, action: "Shrink l→1" },
          { step: 4, state: { r: 3, "l (after)": 1, window: "[1,2,1]", sum: 4, len: 3, best: 3 }, action: "New best" },
          { step: 5, state: { r: 4, "l (after)": 3, window: "[1,4]", sum: 5, len: 2, best: 3 }, action: "Shrink l→3" },
        ],
        timeComplexity: "O(n) amortized — each element enters and leaves once.",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) because `right` moves `n` steps and `left` moves at most `n` steps across the entire run.",
      spaceSummary: "O(1) for sums/counts, or O(k) / O(26) for frequency maps.",
      examples: [
        { caseName: "Fixed sum window", time: "O(n)", space: "O(1)", reason: "One add and one subtract per slide." },
        { caseName: "Substring frequency window", time: "O(n)", space: "O(1)", reason: "Fixed 26-char array." },
      ],
    },
    commonMistakes: [
      { mistake: "Applying variable-size sum window on arrays containing negative numbers.", fix: "Use Prefix Sum + `unordered_map` when negative numbers exist." },
      { mistake: "Forgetting to erase zero-count entries when checking `mp.size()`.", fix: "If `--mp[ch] == 0`, call `mp.erase(ch)`." },
    ],
    interviewTips: [
      "Reassure the interviewer why `for` + `while` is O(n), not O(n²): `left` never moves backward!",
    ],
    quickRevision: {
      summary: "Maintain contiguous `[left..right]` incrementally. Longest valid → record after `while`. Shortest valid → record inside `while`.",
      summaryTe: "వరుస subarray/substring కోసం `right` తో విండో పెంచి, అవసరమైనప్పుడు `left` తో తగ్గించండి.",
      flashcards: [
        { front: "Window size formula for inclusive `[left..right]`?", backEn: "`right - left + 1`.", backTe: "`right - left + 1`." },
      ],
    },
    teachingScript:
      "Never re-sum the middle of a window! Slide forward by adding the new element entering on the right and subtracting the old element leaving on the left.",
  },
  {
    id: "pat-6",
    patternNumber: 6,
    slug: "prefix-sum",
    title: "Prefix Sum",
    difficulty: "Beginner",
    estimatedMinutes: 110,
    isComplete: true,
    definitionEn:
      "Prefix Sum precomputes cumulative sums `pref[i] = arr[0] + ... + arr[i-1]` so that the sum of ANY subarray `[l..r]` can be answered instantaneously in O(1) time as `pref[r+1] - pref[l]`.",
    definitionTe:
      "Prefix Sum అంటే ముందుగానే ప్రారంభం నుండి ప్రతి ఇండెక్స్ వరకు మొత్తాన్ని లెక్కించి దాచుకోవడం. దీనివల్ల ఏ `[l..r]` range యొక్క మొత్తాన్నైనా **O(1)** సమయంలో `pref[r+1] - pref[l]` తో వెంటనే తెలుసుకోవచ్చు!",
    coreIdea: "Precompute once in O(n), then answer any range-sum query in O(1) — even with negative numbers!",
    specialFeatures: {
      characteristics: ["1-indexed `pref` of size `n+1` with `pref[0] = 0` avoids `if (l == 0)` bugs.", "Handles negative numbers seamlessly (unlike Sliding Window!).", "Combines wonderfully with Hashing."],
      whatMakesItDifferent: "Answers offline range queries in O(1) and enables algebraic subarray-sum matching (`pref[j] - pref[i] == k`).",
      strengths: ["Blazing O(1) queries after O(n) setup.", "Generalizes cleanly to 2D matrices and Difference Arrays."],
      limitations: ["Not ideal for frequent point updates (use Fenwick / Segment Tree instead)."],
    },
    uses: {
      realWorld: ["Financial cumulative statements", "2D image box blurs / summed-area tables", "Range event counters"],
      algorithmic: ["Range Sum Queries", "Subarray Sum Equals K", "Equilibrium / Pivot Index", "Product of Array Except Self (prefix/suffix)"],
      scenarios: ["Many range queries or exact subarray sums containing negatives."],
    },
    problemClues: {
      keywords: ["sum of range [l, r]", "subarray sum equals k (with negatives)", "left sum == right sum", "multiple queries", "range increment updates"],
      questionStructures: ["Preprocess an array to answer Q sum queries fast.", "Count subarrays whose sum satisfies an exact target."],
    },
    whenToUse: {
      usefulConditions: ["Static array with many range sum queries.", "Exact subarray sum problems with negative integers or zeros."],
      notAppropriate: ["Heavy interleaved updates and queries (use BIT/Segment Tree)."],
      constraintHints: ["Q <= 10⁵ queries over n <= 10⁵ array."],
    },
    howToUse: {
      steps: [
        "Allocate `vector<long long> pref(n + 1, 0);` (use `long long` to prevent overflow!).",
        "Build: `pref[i + 1] = pref[i] + arr[i];`.",
        "Query sum of `[l..r]` (0-indexed, inclusive) in O(1): `pref[r + 1] - pref[l]`.",
        "For Subarray Sum == K: keep `unordered_map<long long, int> count; count[0] = 1;` and add `count[currSum - k]`.",
      ],
      cppTemplate: `vector<long long> pref(n + 1, 0);
for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + arr[i];
// Sum of inclusive range [l..r]:
auto rangeSum = [&](int l, int r) { return pref[r + 1] - pref[l]; };`,
      pointerMovementNote: "Single forward build pass; `pref[0] = 0` represents the empty prefix before index 0.",
      visualSteps: ["arr = [2, 4, 1, 3]", "pref = [0, 2, 6, 7, 10]", "sum[1..3] = pref[4] - pref[1] = 10 - 2 = 8 ✓"],
    },
    comparisons: [
      {
        otherPattern: "Sliding Window",
        whenThisIsBetter: "Array contains **negative numbers**, or many range queries `[l..r]`.",
        whenOtherIsBetter: "Non-negative constraints asking for longest/shortest subarray with O(1) space.",
        keyDifference: "Prefix Sum + Hash handles negatives cleanly; Sliding Window cannot.",
      },
    ],
    subtopics: [
      {
        slug: "basic-prefix-sum",
        title: "Basic Prefix Sum",
        explanationEn: "Store cumulative sum from index 0 up to i using a 1-indexed array of size `n + 1`.",
        explanationTe: "`pref[0] = 0` పెట్టి `pref[i+1] = pref[i] + arr[i]` గా నిర్మించుకుంటే edge cases తగ్గుతాయి.",
        codeExample: `vector<long long> pref(n + 1, 0);
for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];`,
        keyTakeaway: "Always seed `pref[0] = 0` and use `long long`.",
      },
      {
        slug: "range-sum",
        title: "Range Sum Query",
        explanationEn: "Return sum of `[l..r]` in O(1) as `pref[r + 1] - pref[l]`.",
        explanationTe: "ఏ `[l..r]` మొత్తం అయినా `pref[r + 1] - pref[l]` తో O(1) లో వస్తుంది.",
        codeExample: `long long sum = pref[r + 1] - pref[l];`,
        keyTakeaway: "Cuts Q range queries from O(Q × n) to O(n + Q).",
      },
      {
        slug: "prefix-and-suffix-sums",
        title: "Prefix and Suffix Sums",
        explanationEn: "Combine left-side and right-side accumulations (works for sums, products, min, max) excluding element `i`.",
        explanationTe: "ప్రతి ఇండెక్స్‌కు ఎడమ వైపు మరియు కుడి వైపు మొత్తాలను వేర్వేరుగా కలిపి వాడతాము.",
        codeExample: `long long leftSum = pref[i];
long long rightSum = pref[n] - pref[i + 1];`,
        keyTakeaway: "Right sum excludes `arr[i]` via `total - leftSum - arr[i]`.",
      },
      {
        slug: "2d-prefix-sum",
        title: "2D Prefix Sum",
        explanationEn: "Precompute sum of rectangle `(0,0)` to `(r-1,c-1)` using inclusion-exclusion.",
        explanationTe: "2D గ్రిడ్‌లో ఏ ఉప-దీర్ఘచతురస్రం మొత్తాన్నైనా O(1) లో పొందడానికి 2D prefix sum వాడతాము.",
        codeExample: `P[r+1][c+1] = g[r][c] + P[r][c+1] + P[r+1][c] - P[r][c];
// Query (r1,c1) to (r2,c2):
int ans = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];`,
        keyTakeaway: "Remember to ADD back the top-left corner that was subtracted twice!",
      },
      {
        slug: "difference-arrays",
        title: "Difference Arrays",
        explanationEn: "The inverse of Prefix Sum: apply range update `+val` on `[l..r]` in O(1) via `diff[l] += val; diff[r+1] -= val;`, then prefix-sum once at the end!",
        explanationTe: "అనేక range updates ని O(1) లో వేసి చివరగా ఒకసారి prefix sum చేస్తే ఫైనల్ array వస్తుంది.",
        codeExample: `diff[l] += val;
if (r + 1 < n) diff[r + 1] -= val;`,
        keyTakeaway: "Turns Q range updates from O(Q×n) down to O(Q + n).",
      },
      {
        slug: "prefix-sum-with-hashing",
        title: "Prefix Sum with Hashing",
        explanationEn: "Count subarrays summing to `k`: if `curr - k` appeared `c` times earlier, there are `c` valid subarrays ending here!",
        explanationTe: "`curr - k` ఇప్పటి వరకు ఎన్ని సార్లు వచ్చిందో మ్యాప్‌లో చూసి కౌంట్‌లో కలపండి.",
        codeExample: `unordered_map<long long, int> mp;
mp[0] = 1; // empty prefix!
long long curr = 0, ans = 0;
for (int x : a) { curr += x; ans += mp[curr - k]; mp[curr]++; }`,
        keyTakeaway: "NEVER forget `mp[0] = 1` — it counts subarrays starting at index 0!",
      },
    ],
    easyExamples: [
      {
        title: "Answer Multiple Range Sum Queries",
        problemStatement: "Given `arr = [3, 1, 4, 1, 5]` and queries `[0,2]`, `[1,3]`, `[2,4]`, compute each inclusive sum in O(1).",
        input: "arr = [3,1,4,1,5], queries = [(0,2),(1,3),(2,4)]",
        output: "8, 6, 10",
        explanation: "pref = [0, 3, 4, 8, 9, 14]. [0,2]=8-0=8, [1,3]=9-3=6, [2,4]=14-4=10.",
        teluguExplanation: "ఒక్కసారి `pref = [0,3,4,8,9,14]` నిర్మిస్తే ప్రతి query `pref[r+1] - pref[l]` తో ఒక్క అడుగులో వస్తుంది.",
        approach: "Build 1-indexed prefix sum array, then subtract `pref[r+1] - pref[l]` per query.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {3, 1, 4, 1, 5};
    int n = arr.size();
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + arr[i];

    vector<pair<int,int>> queries = {{0,2}, {1,3}, {2,4}};
    for (auto [l, r] : queries) {
        cout << (pref[r + 1] - pref[l]) << "\\n";
    }
    return 0;
}`,
        dryRunNarrative: [
          "Build: pref[1]=3, pref[2]=4, pref[3]=8, pref[4]=9, pref[5]=14",
          "Query (0,2): pref[3] - pref[0] = 8 - 0 = 8",
          "Query (1,3): pref[4] - pref[1] = 9 - 3 = 6",
          "Query (2,4): pref[5] - pref[2] = 14 - 4 = 10",
        ],
        dryRunColumns: ["query [l,r]", "pref[r+1]", "pref[l]", "answer"],
        dryRunRows: [
          { step: 1, state: { "query [l,r]": "[0, 2]", "pref[r+1]": 8, "pref[l]": 0, answer: 8 }, action: "3+1+4" },
          { step: 2, state: { "query [l,r]": "[1, 3]", "pref[r+1]": 9, "pref[l]": 3, answer: 6 }, action: "1+4+1" },
          { step: 3, state: { "query [l,r]": "[2, 4]", "pref[r+1]": 14, "pref[l]": 4, answer: 10 }, action: "4+1+5" },
        ],
        timeComplexity: "O(n + Q).",
        spaceComplexity: "O(n).",
      },
      {
        title: "Count Ways to Split Array Into Equal Sums",
        problemStatement: "Count indices `i` (0 <= i < n - 1) where the sum of `arr[0..i]` equals the sum of `arr[i+1..n-1]`.",
        input: "arr = [1, 2, 3, 0, 6]",
        output: "2",
        explanation: "Total = 12, half = 6. Left sum equals 6 after index 2 (`1+2+3`) and index 3 (`1+2+3+0`).",
        teluguExplanation: "మొత్తం `total` లెక్కించి, ముందుకు వెళ్తూ `leftSum * 2 == total` అయిన ప్రతీ సారి కౌంట్ పెంచుతాము.",
        approach: "Compute `total`, then walk `i = 0..n-2` checking if `leftSum == total - leftSum`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {1, 2, 3, 0, 6};
    long long total = 0;
    for (int x : arr) total += x;
    long long leftSum = 0;
    int ways = 0;
    for (int i = 0; i < (int)arr.size() - 1; i++) {
        leftSum += arr[i];
        if (leftSum == total - leftSum) ways++;
    }
    cout << ways << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "total = 12",
          "i=0 (1): left=1, right=11 (no)",
          "i=1 (2): left=3, right=9 (no)",
          "i=2 (3): left=6, right=6 (YES → ways=1)",
          "i=3 (0): left=6, right=6 (YES → ways=2)",
        ],
        dryRunColumns: ["i", "leftSum", "rightSum", "equal?", "ways"],
        dryRunRows: [
          { step: 1, state: { i: 0, leftSum: 1, rightSum: 11, "equal?": "No", ways: 0 }, action: "Continue" },
          { step: 2, state: { i: 1, leftSum: 3, rightSum: 9, "equal?": "No", ways: 0 }, action: "Continue" },
          { step: 3, state: { i: 2, leftSum: 6, rightSum: 6, "equal?": "Yes", ways: 1 }, action: "Count split" },
          { step: 4, state: { i: 3, leftSum: 6, rightSum: 6, "equal?": "Yes", ways: 2 }, action: "Count split" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) preprocessing + O(1) per query → O(n + Q).",
      spaceSummary: "O(n) for prefix array (or O(1) when streaming `leftSum` directly).",
      examples: [
        { caseName: "1D range sum", time: "O(n + Q)", space: "O(n)", reason: "Precomputed table." },
        { caseName: "2D rectangle sum", time: "O(R×C + Q)", space: "O(R×C)", reason: "Inclusion-exclusion." },
      ],
    },
    commonMistakes: [
      { mistake: "Forgetting `mp[0] = 1` in Prefix Sum + Hash Map problems.", fix: "Always initialize `mp[0] = 1` before the loop." },
      { mistake: "Integer overflow in cumulative sums.", fix: "Use `long long` for prefix sums." },
    ],
    interviewTips: ["Whenever you see 'subarray sum = k' AND negative numbers can appear, immediately say 'Prefix Sum + Hash Map!'"],
    quickRevision: {
      summary: "Precompute `pref[i+1] = pref[i] + a[i]` with `pref[0] = 0`. Range sum `[l..r] = pref[r+1] - pref[l]`. Pair with HashMap for negative numbers.",
      summaryTe: "ముందుగానే మొత్తాలు దాచుకుని ఏ range అయినా O(1) లో పొందండి. నెగటివ్ సంఖ్యలు ఉన్నా పని చేస్తుంది!",
      flashcards: [
        { front: "Why set `mp[0] = 1` in Subarray Sum Equals K?", backEn: "To count subarrays starting right from index 0 where `currSum == k`.", backTe: "ఇండెక్స్ 0 నుండి మొదలయ్యే subarrays లెక్కించడానికి `mp[0] = 1` తప్పనిసరి." },
      ],
    },
    teachingScript:
      "Prefix Sum is the simplest form of precomputation in DSA: pay O(n) once up front, then answer a million range questions in constant time.",
  },
  {
    id: "pat-7",
    patternNumber: 7,
    slug: "sorting",
    title: "Sorting",
    difficulty: "Beginner",
    estimatedMinutes: 140,
    isComplete: true,
    definitionEn:
      "Sorting rearranges elements into ascending, descending, or custom order so that duplicates sit side-by-side, intervals line up chronologically, and searching becomes O(log n) or O(n) with Two Pointers.",
    definitionTe:
      "Sorting అంటే డేటాను ఆరోహణ, అవరోహణ లేదా కస్టమ్ క్రమంలో అమర్చడం. డేటా సార్ట్ అయితే డూప్లికేట్స్ పక్కపక్కనే వస్తాయి, ఇంటర్వెల్స్ లైన్‌లోకి వస్తాయి, సమస్యలు చాలా సులభంగా సాల్వ్ అవుతాయి.",
    coreIdea: "Pay O(n log n) once to organize chaos — unlocking Two Pointers, Binary Search, Greedy, and adjacent-duplicate checks.",
    specialFeatures: {
      characteristics: ["C++ `std::sort` guarantees O(n log n) worst-case (Introsort).", "Custom lambda comparators handle complex objects & intervals.", "Counting sort achieves O(n + range) for tiny integer ranges."],
      whatMakesItDifferent: "Sorting is a **preprocessing enabler** that powers Greedy, Two Pointers, and Binary Search.",
      strengths: ["Turns many O(n²) problems into O(n log n).", "O(log n) stack space for `std::sort`."],
      limitations: ["Destroys original indices unless you store `{value, index}` pairs.", "Cannot beat O(n log n) with comparison-based sorting."],
    },
    uses: {
      realWorld: ["Ranking leaderboards", "Calendar event merging", "Database ORDER BY queries"],
      algorithmic: ["Merge intervals", "Kth largest/smallest", "Anagram canonicalization", "Dutch National Flag"],
      scenarios: ["Intervals, duplicate grouping, closest pairs, greedy scheduling."],
    },
    problemClues: {
      keywords: ["intervals / meetings", "closest pair", "merge overlapping", "rearrange", "rank / k-th element", "order does not matter"],
      questionStructures: ["Input order doesn't affect the answer and items must be compared against nearest neighbors."],
    },
    whenToUse: {
      usefulConditions: ["Order doesn't matter (or can be preserved via pairs).", "n <= 10⁵–10⁶ so O(n log n) runs easily."],
      notAppropriate: ["When original sequence order matters (like subarrays/substrings)."],
      constraintHints: ["O(n log n) for n = 10⁵ is ~1.7×10⁶ operations — well within 1s limit!"],
    },
    howToUse: {
      steps: [
        "Decide whether to use built-in `sort()`, `stable_sort()`, or a counting array.",
        "If sorting objects/intervals, write a clean lambda comparator obeying strict weak ordering (`<`, never `<=`).",
        "After sorting, exploit adjacent comparisons, Two Pointers, or Binary Search.",
      ],
      cppTemplate: `sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
    if (a[0] != b[0]) return a[0] < b[0];
    return a[1] < b[1];
});`,
      pointerMovementNote: "Once sorted, nearest neighbors sit at `i - 1` and `i + 1`.",
      visualSteps: ["Unsorted: [7, 2, 9, 1, 5]", "Sorted:   [1, 2, 5, 7, 9]", "Closest pair is guaranteed to be adjacent!"],
    },
    comparisons: [
      {
        otherPattern: "Hashing",
        whenThisIsBetter: "When range/order matters (intervals, closest pairs, k-th largest) or O(1) extra space.",
        whenOtherIsBetter: "When exact lookup/counting is needed in O(n) without reordering.",
        keyDifference: "Sorting orders data in O(n log n); Hashing indexes data in O(n).",
      },
    ],
    subtopics: [
      {
        slug: "bubble-sort",
        title: "Bubble Sort",
        explanationEn: "Repeatedly swap adjacent out-of-order items so the largest 'bubbles' to the end each pass. O(n²) worst, O(n) best with early exit flag.",
        explanationTe: "పక్కపక్కనే ఉన్న తప్పు క్రమంలోని విలువలను మారుస్తూ పెద్ద విలువను చివరకు పంపే సులభమైన సార్ట్.",
        codeExample: `for (int i = 0; i < n - 1; i++) {
    bool swapped = false;
    for (int j = 0; j < n - 1 - i; j++)
        if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }
    if (!swapped) break;
}`,
        keyTakeaway: "Great for learning sorting basics; too slow for large n.",
      },
      {
        slug: "selection-sort",
        title: "Selection Sort",
        explanationEn: "Select the minimum from the unsorted suffix and swap it into position `i`. Always O(n²), at most `n-1` swaps.",
        explanationTe: "ప్రతి రౌండ్‌లో చిన్న విలువను వెతికి ముందు స్థానంలో పెడుతుంది.",
        codeExample: `for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;
    swap(a[i], a[minIdx]);
}`,
        keyTakeaway: "Minimizes writes/swaps (at most n-1).",
      },
      {
        slug: "insertion-sort",
        title: "Insertion Sort",
        explanationEn: "Insert each element into its proper spot inside the already-sorted prefix. Very fast on nearly-sorted or tiny arrays.",
        explanationTe: "పేకాట కార్డులను చేతిలో సార్ట్ చేసినట్లే ప్రతి కొత్త విలువను సరైన స్థానంలో పెడుతుంది.",
        codeExample: `for (int i = 1; i < n; i++) {
    int key = a[i], j = i - 1;
    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }
    a[j + 1] = key;
}`,
        keyTakeaway: "Used inside Introsort/Timsort for small partitions!",
      },
      {
        slug: "merge-sort",
        title: "Merge Sort",
        explanationEn: "Divide array in half, recursively sort both halves, and merge in O(n). Guaranteed O(n log n) and **stable**.",
        explanationTe: "రెండు సమాన భాగాలుగా విభజించి, సార్ట్ చేసి, తిరిగి కలుపుతుంది — ఎల్లప్పుడూ O(n log n)!",
        codeExample: `// Merge two sorted halves [l..m] and [m+1..r]
// Time: O(n log n), Space: O(n), Stable: Yes`,
        keyTakeaway: "Also solves Count Inversions cleanly!",
      },
      {
        slug: "quick-sort",
        title: "Quick Sort",
        explanationEn: "Partition around a pivot so smaller go left and larger go right, then recurse. Avg O(n log n), in-place O(log n) stack.",
        explanationTe: "ఒక pivot ఎంచుకుని చిన్నవి ఎడమకు, పెద్దవి కుడికి వేసి వేగంగా సార్ట్ చేస్తుంది.",
        codeExample: `// Average O(n log n), Worst O(n^2) if bad pivot`,
        keyTakeaway: "Partition idea also powers O(n) Quickselect for Kth largest!",
      },
      {
        slug: "counting-sort",
        title: "Counting Sort",
        explanationEn: "Non-comparison sort using a frequency array when values lie in a small range `[0..K]`. Runs in O(n + K)!",
        explanationTe: "చిన్న పరిధిలో ఉన్న సంఖ్యలకు ఫ్రీక్వెన్సీ array వాడి **O(n + K)** లో సార్ట్ చేయవచ్చు.",
        codeExample: `vector<int> cnt(K + 1, 0);
for (int x : a) cnt[x]++;`,
        keyTakeaway: "Breaks the O(n log n) comparison barrier when K is small.",
      },
      {
        slug: "custom-comparator",
        title: "Custom Comparator",
        explanationEn: "Pass a lambda to `std::sort` to order pairs, structs, strings, or tie-break rules.",
        explanationTe: "కస్టమ్ నియమాల ప్రకారం సార్ట్ చేయడానికి lambda ఫంక్షన్ వాడతాము.",
        codeExample: `sort(v.begin(), v.end(), [](int a, int b) {
    if (abs(a) != abs(b)) return abs(a) < abs(b);
    return a < b;
});`,
        keyTakeaway: "NEVER return `<=` or `>=` (strict weak ordering).",
      },
      {
        slug: "sorting-based-problem-solving",
        title: "Sorting-Based Problem Solving",
        explanationEn: "After sorting, check adjacent differences, deduplicate, or sweep merged intervals in one pass.",
        explanationTe: "సార్ట్ చేసిన తర్వాత పక్కపక్క విలువలను పోల్చడం చాలా సులభం.",
        codeExample: `sort(a.begin(), a.end());
for (int i = 1; i < n; i++) minDiff = min(minDiff, a[i] - a[i - 1]);`,
        keyTakeaway: "Sorting transforms global comparisons into local adjacent checks.",
      },
    ],
    easyExamples: [
      {
        title: "Minimum Difference Between Any Two Elements",
        problemStatement: "Given an integer array of size >= 2, find the smallest absolute difference between any two elements.",
        input: "nums = [9, 4, 1, 14, 7]",
        output: "2",
        explanation: "Sorted: [1, 4, 7, 9, 14]. Adjacent diffs: 3, 3, 2, 5 → minimum is 2 (between 7 and 9).",
        teluguExplanation: "సార్ట్ చేసిన తర్వాత దగ్గరి విలువలు ఎప్పుడూ పక్కపక్కనే ఉంటాయి కాబట్టి కేవలం పక్కపక్క తేడాలను చూస్తే చాలు!",
        approach: "Sort array, then scan adjacent differences `nums[i] - nums[i-1]`.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
#include <climits>
using namespace std;

int main() {
    vector<int> nums = {9, 4, 1, 14, 7};
    sort(nums.begin(), nums.end());
    int best = INT_MAX;
    for (int i = 1; i < (int)nums.size(); i++) {
        best = min(best, nums[i] - nums[i - 1]);
    }
    cout << best << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Sort → [1, 4, 7, 9, 14]",
          "i=1: 4 - 1 = 3 → best=3",
          "i=2: 7 - 4 = 3 → best=3",
          "i=3: 9 - 7 = 2 → best=2",
          "i=4: 14 - 9 = 5 → best=2",
        ],
        dryRunColumns: ["i", "nums[i-1]", "nums[i]", "diff", "best"],
        dryRunRows: [
          { step: 1, state: { i: 1, "nums[i-1]": 1, "nums[i]": 4, diff: 3, best: 3 }, action: "Update" },
          { step: 2, state: { i: 2, "nums[i-1]": 4, "nums[i]": 7, diff: 3, best: 3 }, action: "Keep" },
          { step: 3, state: { i: 3, "nums[i-1]": 7, "nums[i]": 9, diff: 2, best: 2 }, action: "New min" },
          { step: 4, state: { i: 4, "nums[i-1]": 9, "nums[i]": 14, diff: 5, best: 2 }, action: "Keep" },
        ],
        timeComplexity: "O(n log n).",
        spaceComplexity: "O(log n) sort stack.",
      },
      {
        title: "Count Distinct Values Without a Hash Set",
        problemStatement: "Given an integer array, count distinct numbers using sorting and O(1) extra container memory.",
        input: "nums = [4, 2, 7, 2, 4, 9]",
        output: "4",
        explanation: "Sorted: [2, 2, 4, 4, 7, 9]. Value changes at indices 2, 4, 5 → 1 + 3 = 4 distinct values.",
        teluguExplanation: "సార్ట్ చేస్తే ఒకే సంఖ్యలన్నీ పక్కపక్కన వస్తాయి. కొత్త సంఖ్య కనిపించిన ప్రతిసారీ కౌంట్ పెంచుతాము.",
        approach: "Sort array, initialize `count = 1`, increment whenever `nums[i] != nums[i-1]`.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {4, 2, 7, 2, 4, 9};
    if (nums.empty()) { cout << 0 << "\\n"; return 0; }
    sort(nums.begin(), nums.end());
    int count = 1;
    for (int i = 1; i < (int)nums.size(); i++) {
        if (nums[i] != nums[i - 1]) count++;
    }
    cout << count << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Sort → [2, 2, 4, 4, 7, 9], count = 1",
          "i=1: 2 == 2 → skip",
          "i=2: 4 != 2 → count = 2",
          "i=3: 4 == 4 → skip",
          "i=4: 7 != 4 → count = 3",
          "i=5: 9 != 7 → count = 4",
        ],
        dryRunColumns: ["i", "nums[i-1]", "nums[i]", "different?", "count"],
        dryRunRows: [
          { step: 1, state: { i: 1, "nums[i-1]": 2, "nums[i]": 2, "different?": "No", count: 1 }, action: "Skip" },
          { step: 2, state: { i: 2, "nums[i-1]": 2, "nums[i]": 4, "different?": "Yes", count: 2 }, action: "Increment" },
          { step: 3, state: { i: 3, "nums[i-1]": 4, "nums[i]": 4, "different?": "No", count: 2 }, action: "Skip" },
          { step: 4, state: { i: 4, "nums[i-1]": 4, "nums[i]": 7, "different?": "Yes", count: 3 }, action: "Increment" },
          { step: 5, state: { i: 5, "nums[i-1]": 7, "nums[i]": 9, "different?": "Yes", count: 4 }, action: "Increment" },
        ],
        timeComplexity: "O(n log n).",
        spaceComplexity: "O(1) extra containers.",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n log n) for comparison sorts (`std::sort`, Merge Sort); O(n + K) for Counting Sort.",
      spaceSummary: "O(log n) for Introsort/Quick Sort, O(n) for Merge Sort.",
      examples: [
        { caseName: "std::sort", time: "O(n log n)", space: "O(log n)", reason: "Guaranteed Introsort." },
        { caseName: "Counting Sort", time: "O(n + K)", space: "O(K)", reason: "Bucket frequency counting." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `<=` instead of `<` inside a custom comparator.", fix: "Always return strict `<` or `>` — returning `true` for equal elements causes UB/crashes." },
      { mistake: "Sorting when the problem asks for original indices without saving `{val, idx}`.", fix: "Wrap elements as `pair<int,int>` first." },
    ],
    interviewTips: ["Ask: 'Can I sort the input?' If yes, many hard problems become super approachable!"],
    quickRevision: {
      summary: "Sort in O(n log n) to align neighbors, intervals, and duplicates. Use Counting Sort for tiny ranges; never use `<=` in comparators.",
      summaryTe: "సార్టింగ్ చేయడం వల్ల పక్కపక్కనే పోలికలు, ఇంటర్వెల్స్, మరియు టూ పాయింటర్స్ సులభమవుతాయి.",
      flashcards: [
        { front: "Which C++ STL sort preserves equal elements' original order?", backEn: "`std::stable_sort`.", backTe: "`std::stable_sort`." },
      ],
    },
    teachingScript: "Sorting is the ultimate organizer. Whenever you see intervals, closest elements, or order-independent pairs, sorting should be your very first instinct.",
  },
  {
    id: "pat-8",
    patternNumber: 8,
    slug: "binary-search",
    title: "Binary Search",
    difficulty: "Intermediate",
    estimatedMinutes: 150,
    isComplete: true,
    definitionEn:
      "Binary Search repeatedly cuts a **monotonic** search space in half by checking the midpoint `mid`, locating targets or optimal answers in O(log n) time.",
    definitionTe:
      "Binary Search అంటే ఒక సార్ట్ చేసిన (లేదా monotonic) పరిధిలో మధ్య బిందువు (`mid`) ను పరీక్షించి, ప్రతి అడుగులో సగం పరిధిని తొలగించి **O(log n)** సమయంలో జవాబు కనుగొనడం.",
    coreIdea: "Any time a condition flips cleanly from `false...false → true...true` (monotonic), you can binary search the boundary!",
    specialFeatures: {
      characteristics: ["Cuts search space by 50% on every step (1 billion items take only ~30 steps!).", "Works on sorted arrays AND on abstract answer spaces ('Binary Search on Answer').", "O(1) extra space iteratively."],
      whatMakesItDifferent: "Unlike linear search, Binary Search skips half the remaining data every single iteration.",
      strengths: ["Blazing O(log n) speed.", "Powerful on feasibility problems (minimize max / maximize min)."],
      limitations: ["Requires sorted order or a monotonic `can(x)` feasibility predicate."],
    },
    uses: {
      realWorld: ["Dictionary/phonebook lookup", "Database B-tree index lookups", "Git bisect to find the commit introducing a bug"],
      algorithmic: ["Exact target search", "Lower/upper bound", "Rotated sorted array", "Allocate min max capacity (BS on Answer)"],
      scenarios: ["Sorted arrays, boundaries, rotated lists, 'minimum X such that possible(X)'."],
    },
    problemClues: {
      keywords: ["sorted array", "O(log n)", "first/last occurrence", "minimum possible maximum", "maximize minimum", "rotated sorted array"],
      questionStructures: ["Find target in sorted array", "Find smallest capacity/speed that finishes task within limit"],
    },
    whenToUse: {
      usefulConditions: ["Data is sorted or rotated sorted.", "You can write a monotonic boolean check `isPossible(mid)`."],
      notAppropriate: ["Unsorted data with no monotonic property."],
      constraintHints: ["n or answer range up to 10⁹ or 10¹⁸."],
    },
    howToUse: {
      steps: [
        "Define inclusive search range `[lo, hi]` carefully (for BS on Answer, pick tight valid min/max bounds!).",
        "Compute midpoint safely without overflow: `int mid = lo + (hi - lo) / 2;`.",
        "Evaluate condition at `mid`.",
        "If looking for first `true` (lower bound): if `ok(mid)` save `ans = mid; hi = mid - 1;` else `lo = mid + 1;`.",
      ],
      cppTemplate: `int lo = 0, hi = (int)nums.size() - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
return -1;`,
      pointerMovementNote: "Always strictly shrink the range (`lo = mid + 1` or `hi = mid - 1`) to guarantee termination.",
      visualSteps: ["[lo ... mid ... hi]", "Check mid → discard left half OR right half", "Repeat until lo > hi"],
    },
    comparisons: [
      {
        otherPattern: "Linear Search",
        whenThisIsBetter: "Sorted data or repeated queries — O(log n) vs O(n).",
        whenOtherIsBetter: "Tiny unsorted array queried once.",
        keyDifference: "Halves search space vs stepping one by one.",
      },
      {
        otherPattern: "Two Pointers",
        whenThisIsBetter: "Searching a single value or boundary answer.",
        whenOtherIsBetter: "Searching a pair sum inside a sorted array.",
        keyDifference: "Binary search probes the middle; Two pointers walks ends inward.",
      },
    ],
    subtopics: [
      {
        slug: "basic-binary-search",
        title: "Basic Binary Search",
        explanationEn: "Find exact `target` in sorted array using `while (lo <= hi)` and `mid = lo + (hi - lo) / 2`.",
        explanationTe: "`lo <= hi` తో మధ్య విలువ `mid` ని target తో పోల్చి సగానికి తగ్గిస్తాము.",
        codeExample: `int mid = lo + (hi - lo) / 2;
if (a[mid] == t) return mid;
else if (a[mid] < t) lo = mid + 1;
else hi = mid - 1;`,
        keyTakeaway: "Never write `(lo + hi) / 2` — it can overflow 32-bit `int`!",
      },
      {
        slug: "first-and-last-occurrence",
        title: "First and Last Occurrence",
        explanationEn: "When `a[mid] == target`, save `ans = mid` and keep searching LEFT (`hi = mid - 1`) for first, or RIGHT (`lo = mid + 1`) for last.",
        explanationTe: "మ్యాచ్ దొరికిన తర్వాత ఆగకుండా, మొదటిది కోసం ఎడమకు (`hi = mid - 1`), చివరిది కోసం కుడికి (`lo = mid + 1`) వెతుకుతాము.",
        codeExample: `if (a[mid] == t) { ans = mid; hi = mid - 1; } // first occurrence`,
        keyTakeaway: "Total occurrences = `last - first + 1`!",
      },
      {
        slug: "lower-bound",
        title: "Lower Bound",
        explanationEn: "First index `i` where `a[i] >= target`. Built-in STL: `lower_bound(a.begin(), a.end(), target)`.",
        explanationTe: "`a[i] >= target` అయ్యే మొదటి ఇండెక్స్ ను lower bound అంటారు.",
        codeExample: `int idx = lower_bound(a.begin(), a.end(), t) - a.begin();`,
        keyTakeaway: "Check `idx < n && a[idx] == t` to confirm exact match.",
      },
      {
        slug: "upper-bound",
        title: "Upper Bound",
        explanationEn: "First index `i` where `a[i] > target`. Built-in STL: `upper_bound(a.begin(), a.end(), target)`.",
        explanationTe: "`a[i] > target` అయ్యే మొదటి ఇండెక్స్ ను upper bound అంటారు.",
        codeExample: `int countOfT = upper_bound(a.begin(), a.end(), t) - lower_bound(a.begin(), a.end(), t);`,
        keyTakeaway: "`upper_bound - lower_bound` gives exact frequency in O(log n)!",
      },
      {
        slug: "search-in-rotated-array",
        title: "Search in Rotated Array",
        explanationEn: "At least ONE half (`[lo..mid]` or `[mid..hi]`) is always sorted! Check which half is sorted and whether `target` lies inside it.",
        explanationTe: "రొటేట్ చేసిన సార్టెడ్ array లో ఎప్పుడైనా ఒక సగం తప్పకుండా సార్ట్ అయి ఉంటుంది.",
        codeExample: `if (a[lo] <= a[mid]) { /* left half sorted */ }
else { /* right half sorted */ }`,
        keyTakeaway: "Use `a[lo] <= a[mid]` to identify the sorted half cleanly.",
      },
      {
        slug: "binary-search-on-answer",
        title: "Binary Search on Answer",
        explanationEn: "Instead of searching an index, search the **answer range** `[minPossible, maxPossible]` using a greedy `bool canAchieve(mid)` helper.",
        explanationTe: "ఇండెక్స్ కాకుండా జవాబు రేంజ్ మీద బైనరీ సెర్చ్ చేసి `canAchieve(mid)` ఫంక్షన్‌తో పరీక్షిస్తాము.",
        codeExample: `while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (canAchieve(mid)) hi = mid;
    else lo = mid + 1;
}`,
        keyTakeaway: "Signature pattern for 'minimize the maximum' or 'maximize the minimum'!",
      },
      {
        slug: "search-in-2d-matrices",
        title: "Search in 2D Matrices",
        explanationEn: "Treat a globally sorted `m × n` matrix as a virtual 1D array of length `m * n`: `row = mid / n`, `col = mid % n`.",
        explanationTe: "పూర్తిగా సార్ట్ అయిన `m × n` మ్యాట్రిక్స్‌ను `row = mid / n, col = mid % n` తో 1D లాగా బైనరీ సెర్చ్ చేయండి.",
        codeExample: `int val = matrix[mid / cols][mid % cols];`,
        keyTakeaway: "Runs in O(log(m * n)) time and O(1) space!",
      },
    ],
    easyExamples: [
      {
        title: "Count Occurrences of X in a Sorted Array",
        problemStatement: "Given a sorted array and target `x`, count how many times `x` appears in O(log n) time.",
        input: "nums = [1, 2, 2, 2, 3, 5], x = 2",
        output: "3",
        explanation: "First occurrence of 2 is index 1, last is index 3 → 3 - 1 + 1 = 3.",
        teluguExplanation: "`lower_bound` (మొదటి >= 2) మరియు `upper_bound` (మొదటి > 2) ల మధ్య తేడా `4 - 1 = 3`!",
        approach: "Find first index >= x and first index > x via binary search, then subtract.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> nums = {1, 2, 2, 2, 3, 5};
    int x = 2;
    int first = lower_bound(nums.begin(), nums.end(), x) - nums.begin();
    int afterLast = upper_bound(nums.begin(), nums.end(), x) - nums.begin();
    cout << (afterLast - first) << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "lower_bound(2) finds index 1 (nums[1] == 2)",
          "upper_bound(2) finds index 4 (nums[4] == 3 > 2)",
          "count = 4 - 1 = 3",
        ],
        dryRunColumns: ["call", "returned index", "element at index"],
        dryRunRows: [
          { step: 1, state: { call: "lower_bound(2)", "returned index": 1, "element at index": 2 }, action: "First >= 2" },
          { step: 2, state: { call: "upper_bound(2)", "returned index": 4, "element at index": 3 }, action: "First > 2" },
          { step: 3, state: { call: "4 - 1", "returned index": 3, "element at index": "-" }, action: "Total count = 3" },
        ],
        timeComplexity: "O(log n).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Integer Floor of Square Root (Binary Search on Answer)",
        problemStatement: "Given non-negative integer `n`, return `floor(sqrt(n))` without using `sqrt()`.",
        input: "n = 27",
        output: "5",
        explanation: "5² = 25 <= 27, while 6² = 36 > 27 → answer is 5.",
        teluguExplanation: "`0..n` రేంజ్‌లో `mid * mid <= n` అయ్యే అత్యధిక `mid` విలువను బైనరీ సెర్చ్‌తో కనుగొంటాము.",
        approach: "Binary search over `[0, n]`, saving `ans = mid` whenever `1LL * mid * mid <= n`.",
        cppCode: `#include <iostream>
using namespace std;

int main() {
    int n = 27, lo = 0, hi = n, ans = 0;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (1LL * mid * mid <= n) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "[0,27] mid=13: 169>27 → hi=12",
          "[0,12] mid=6: 36>27 → hi=5",
          "[0,5] mid=2: 4<=27 → ans=2, lo=3",
          "[3,5] mid=4: 16<=27 → ans=4, lo=5",
          "[5,5] mid=5: 25<=27 → ans=5, lo=6 (stop)",
        ],
        dryRunColumns: ["lo", "hi", "mid", "mid*mid", "<=27?", "ans"],
        dryRunRows: [
          { step: 1, state: { lo: 0, hi: 27, mid: 13, "mid*mid": 169, "<=27?": "No", ans: 0 }, action: "hi = 12" },
          { step: 2, state: { lo: 0, hi: 12, mid: 6, "mid*mid": 36, "<=27?": "No", ans: 0 }, action: "hi = 5" },
          { step: 3, state: { lo: 0, hi: 5, mid: 2, "mid*mid": 4, "<=27?": "Yes", ans: 2 }, action: "lo = 3" },
          { step: 4, state: { lo: 3, hi: 5, mid: 4, "mid*mid": 16, "<=27?": "Yes", ans: 4 }, action: "lo = 5" },
          { step: 5, state: { lo: 5, hi: 5, mid: 5, "mid*mid": 25, "<=27?": "Yes", ans: 5 }, action: "lo = 6 (done)" },
        ],
        timeComplexity: "O(log n).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(log n) for classic search; O(n log R) for BS on Answer where `R` is the answer range.",
      spaceSummary: "O(1) iteratively.",
      examples: [
        { caseName: "Sorted lookup", time: "O(log n)", space: "O(1)", reason: "Halves indices each step." },
        { caseName: "BS on answer", time: "O(n log R)", space: "O(1)", reason: "O(n) check across log R midpoints." },
      ],
    },
    commonMistakes: [
      { mistake: "Midpoint overflow with `(lo + hi) / 2`.", fix: "Always write `lo + (hi - lo) / 2`." },
      { mistake: "Infinite loop when setting `lo = mid` instead of `lo = mid + 1`.", fix: "Ensure the interval strictly shrinks on every branch." },
    ],
    interviewTips: ["For 'Binary Search on Answer', clearly write the predicate `bool can(mid)` and prove it is monotonic (`F,F,T,T`)."],
    quickRevision: {
      summary: "Halve any monotonic space using `mid = lo + (hi - lo) / 2`. Use `lower_bound` / `upper_bound` for boundaries and BS on Answer for min-max problems.",
      summaryTe: "సార్ట్ లేదా monotonic పరిధిలో `lo + (hi - lo) / 2` తో సగం తొలగిస్తూ O(log n) లో జవాబు పొందండి.",
      flashcards: [
        { front: "How do you avoid overflow when computing midpoint?", backEn: "`int mid = lo + (hi - lo) / 2;`.", backTe: "`int mid = lo + (hi - lo) / 2;`." },
      ],
    },
    teachingScript:
      "Binary Search isn't just for sorted arrays — it's for ANY yes/no question that changes answer from No to Yes exactly once!",
  },
];
