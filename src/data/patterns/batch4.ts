import type { DsaPattern } from "@/types/dsa";

export const PATTERNS_BATCH_4: DsaPattern[] = [
  {
    id: "pat-13",
    patternNumber: 13,
    slug: "linked-list",
    title: "Linked List",
    difficulty: "Intermediate",
    estimatedMinutes: 135,
    isComplete: true,
    definitionEn:
      "A Linked List is a dynamic chain of nodes where each node stores a value and a pointer (`next`) to the next node. Unlike arrays, insertions/deletions at known nodes take O(1), while random access takes O(n).",
    definitionTe:
      "Linked List అంటే నోడ్స్‌ను పాయింటర్స్ (`next`) ద్వారా గొలుసులా కలిపే డేటా స్ట్రక్చర్. ఇందులో array లాగా వరుస మెమొరీ ఉండదు; తెలిసిన నోడ్ దగ్గర insert/delete **O(1)** లో జరుగుతుంది!",
    coreIdea: "Master pointer rewiring safely using a `dummy` node, `prev/curr/next` trio, and `slow/fast` pointers.",
    specialFeatures: {
      characteristics: ["Non-contiguous heap nodes.", "O(1) head insert/delete and pointer rewiring.", "Zero shifting when inserting in the middle."],
      whatMakesItDifferent: "No index arithmetic (`head[i]` doesn't exist) — every move follows `->next`.",
      strengths: ["Dynamic size with O(1) splice operations.", "Powers LRU Cache (doubly linked list + hash map)."],
      limitations: ["O(n) access to k-th element.", "Extra memory per pointer and poor CPU cache locality."],
    },
    uses: {
      realWorld: ["LRU caches", "Music playlists (prev/next)", "Undo/redo doubly-linked chains"],
      algorithmic: ["Reversal", "Floyd's cycle detection", "Merge k sorted lists", "Add two numbers"],
      scenarios: ["In-place node reordering, cycle detection, merging sorted chains."],
    },
    problemClues: {
      keywords: ["ListNode*", "reverse list", "detect cycle", "middle node", "merge two lists", "remove nth from end"],
      questionStructures: ["Manipulate `head` pointer in O(1) extra space without copying values to an array."],
    },
    whenToUse: {
      usefulConditions: ["Problem directly gives `ListNode* head`.", "Frequent O(1) insertions/deletions at ends or middle."],
      notAppropriate: ["Heavy random access or binary search."],
      constraintHints: ["Watch edge cases: empty list (`nullptr`), 1 node, 2 nodes, removing `head`!"],
    },
    howToUse: {
      steps: [
        "Use a `ListNode dummy(0); dummy.next = head;` whenever the `head` itself might change or be deleted.",
        "Before modifying `curr->next`, ALWAYS save `ListNode* nxt = curr->next;`.",
        "Guard every `fast->next->next` with `while (fast && fast->next)`.",
        "Return `dummy.next` at the end.",
      ],
      cppTemplate: `ListNode* prev = nullptr;
ListNode* curr = head;
while (curr != nullptr) {
    ListNode* nxt = curr->next; // 1. save next
    curr->next = prev;          // 2. reverse link
    prev = curr;                // 3. move prev
    curr = nxt;                 // 4. move curr
}
return prev;`,
      pointerMovementNote: "Always save `curr->next` before rewiring `curr->next`, or you lose the rest of the list!",
      visualSteps: ["null ← [1]   [2] → [3] → null", "Save nxt=[3], point [2]→[1], shift prev=[2], curr=[3]"],
    },
    comparisons: [
      {
        otherPattern: "Arrays",
        whenThisIsBetter: "O(1) insert/delete at head or known iterator.",
        whenOtherIsBetter: "O(1) random access `arr[i]` and cache speed.",
        keyDifference: "Pointer-chained vs contiguous memory.",
      },
    ],
    subtopics: [
      { slug: "singly-linked-list", title: "Singly Linked List", explanationEn: "Each node holds `val` and one `next` pointer.", explanationTe: "ప్రతి నోడ్‌లో విలువ మరియు తదుపరి నోడ్ అడ్రస్ (`next`) ఉంటుంది.", codeExample: `struct ListNode { int val; ListNode* next; };`, keyTakeaway: "One-way traversal only." },
      { slug: "doubly-linked-list", title: "Doubly Linked List", explanationEn: "Each node has both `prev` and `next` pointers for O(1) bidirectional removal (ideal for LRU Cache).", explanationTe: "`prev` మరియు `next` రెండూ ఉండటం వల్ల ముందుకూ వెనక్కూ తిరగవచ్చు.", codeExample: `node->prev->next = node->next;\nnode->next->prev = node->prev;`, keyTakeaway: "Used inside `std::list` and LRU Cache." },
      { slug: "reversal", title: "Reversal", explanationEn: "Flip every `next` link using `prev`, `curr`, `nxt` in O(n) time & O(1) space.", explanationTe: "`prev`, `curr`, `nxt` అనే మూడు పాయింటర్స్‌తో లిస్ట్‌ను O(1) స్పేస్‌లో రివర్స్ చేయవచ్చు.", codeExample: `ListNode* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt;`, keyTakeaway: "New head is `prev`." },
      { slug: "fast-and-slow-pointers", title: "Fast and Slow Pointers", explanationEn: "Move `slow` by 1 and `fast` by 2 to locate the middle node or split a list in half.", explanationTe: "`fast` చివరకు చేరేసరికి `slow` సరిగ్గా మధ్యలో ఉంటుంది!", codeExample: `while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }`, keyTakeaway: "Also powers Merge Sort on Linked Lists." },
      { slug: "cycle-detection", title: "Cycle Detection (Floyd's)", explanationEn: "If a cycle exists, `fast` laps `slow` and `slow == fast`. Reset one pointer to `head` and move both 1 step to find the cycle start!", explanationTe: "సైకిల్ ఉంటే `fast` మరియు `slow` తప్పక ఒకే నోడ్ దగ్గర కలుస్తాయి.", codeExample: `if (slow == fast) return true;`, keyTakeaway: "O(n) time, O(1) space — no hash set needed!" },
      { slug: "merge-lists", title: "Merge Sorted Lists", explanationEn: "Use a `dummy` tail pointer to stitch whichever of `l1` or `l2` is smaller.", explanationTe: "చిన్న నోడ్‌ను ఎంచుకుని `tail->next` కి కలుపుతూ పోతాం.", codeExample: `tail->next = l1 ? l1 : l2;`, keyTakeaway: "Attach the remaining non-empty tail in one line!" },
      { slug: "dummy-nodes", title: "Dummy Nodes", explanationEn: "A temporary sentinel node placed before `head` so head insertion/deletion uses the exact same code as middle nodes.", explanationTe: "`head` మారిపోయే సమస్యల్లో `dummy` నోడ్ పెడితే edge cases అన్నీ మాయమవుతాయి!", codeExample: `ListNode dummy(0); dummy.next = head;\nreturn dummy.next;`, keyTakeaway: "Best habit in all linked-list interviews." },
    ],
    easyExamples: [
      {
        title: "Count Length of a Linked List",
        problemStatement: "Given `head` of a singly linked list `10 -> 20 -> 30 -> 40`, count the total number of nodes.",
        input: "10 -> 20 -> 30 -> 40 -> nullptr",
        output: "4",
        explanation: "Walk from `head` until `curr == nullptr`, incrementing count at each node.",
        teluguExplanation: "`curr` ని `head` దగ్గర పెట్టి `nullptr` వచ్చే వరకు `curr = curr->next` చేస్తూ లెక్కిస్తాము.",
        approach: "Simple pointer walk counting non-null nodes.",
        cppCode: `#include <iostream>
using namespace std;

struct ListNode {
    int val; ListNode* next;
    ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

int getLength(ListNode* head) {
    int count = 0;
    for (ListNode* curr = head; curr != nullptr; curr = curr->next) count++;
    return count;
}

int main() {
    ListNode n4(40), n3(30, &n4), n2(20, &n3), n1(10, &n2);
    cout << getLength(&n1) << "\\n";
    return 0;
}`,
        dryRunNarrative: ["curr=10 → count=1", "curr=20 → count=2", "curr=30 → count=3", "curr=40 → count=4", "curr=nullptr → stop"],
        dryRunColumns: ["step", "curr->val", "count"],
        dryRunRows: [
          { step: 1, state: { step: 1, "curr->val": 10, count: 1 }, action: "Move next" },
          { step: 2, state: { step: 2, "curr->val": 20, count: 2 }, action: "Move next" },
          { step: 3, state: { step: 3, "curr->val": 30, count: 3 }, action: "Move next" },
          { step: 4, state: { step: 4, "curr->val": 40, count: 4 }, action: "Next is null" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Sum of Nodes at Even Positions (0-Indexed)",
        problemStatement: "Given `5 -> 1 -> 8 -> 3 -> 2`, compute the sum of node values at indices `0, 2, 4`.",
        input: "5 -> 1 -> 8 -> 3 -> 2",
        output: "15",
        explanation: "Indices 0 (5) + 2 (8) + 4 (2) = 15.",
        teluguExplanation: "ఇండెక్స్ `idx` ట్రాక్ చేస్తూ `idx % 2 == 0` అయినప్పుడే `curr->val` ను మొత్తంలో కలుపుతాము.",
        approach: "Traverse keeping index `idx`; add `curr->val` when `idx % 2 == 0`.",
        cppCode: `#include <iostream>
using namespace std;

struct ListNode {
    int val; ListNode* next;
    ListNode(int x, ListNode* n = nullptr) : val(x), next(n) {}
};

int main() {
    ListNode n5(2), n4(3, &n5), n3(8, &n4), n2(1, &n3), n1(5, &n2);
    int idx = 0, sum = 0;
    for (ListNode* c = &n1; c; c = c->next, idx++) {
        if (idx % 2 == 0) sum += c->val;
    }
    cout << sum << "\\n";
    return 0;
}`,
        dryRunNarrative: ["idx=0 (5): even → sum=5", "idx=1 (1): odd → skip", "idx=2 (8): even → sum=13", "idx=3 (3): odd → skip", "idx=4 (2): even → sum=15"],
        dryRunColumns: ["idx", "val", "even?", "sum"],
        dryRunRows: [
          { step: 1, state: { idx: 0, val: 5, "even?": "Yes", sum: 5 }, action: "Add 5" },
          { step: 2, state: { idx: 1, val: 1, "even?": "No", sum: 5 }, action: "Skip" },
          { step: 3, state: { idx: 2, val: 8, "even?": "Yes", sum: 13 }, action: "Add 8" },
          { step: 4, state: { idx: 3, val: 3, "even?": "No", sum: 13 }, action: "Skip" },
          { step: 5, state: { idx: 4, val: 2, "even?": "Yes", sum: 15 }, action: "Add 2" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) traversal; O(1) insert/delete when you already hold the node pointer.",
      spaceSummary: "O(1) iteratively using dummy & fast/slow pointers.",
      examples: [
        { caseName: "Reverse list", time: "O(n)", space: "O(1)", reason: "Rewires links in place." },
        { caseName: "Floyd cycle detection", time: "O(n)", space: "O(1)", reason: "No visited hash set." },
      ],
    },
    commonMistakes: [
      { mistake: "Dereferencing `fast->next->next` when `fast->next == nullptr`.", fix: "Always loop `while (fast && fast->next)`." },
      { mistake: "Overwriting `curr->next` before saving the old `next` pointer.", fix: "Save `ListNode* nxt = curr->next;` first!" },
    ],
    interviewTips: ["Always draw boxes & arrows and test `head == nullptr` and a single-node list!"],
    quickRevision: {
      summary: "Use a `dummy` node when head can change, save `nxt` before rewiring, and guard `fast && fast->next`.",
      summaryTe: "`dummy` నోడ్ వాడండి, `curr->next` మార్చే ముందే `nxt` సేవ్ చేయండి.",
      flashcards: [
        { front: "Why use a dummy node in Linked List problems?", backEn: "It eliminates special-case code when deleting or inserting before the head node.", backTe: "head నోడ్‌ను మార్చే/తొలగించే ఎడ్జ్ కేసులను తొలగించడానికి." },
      ],
    },
    teachingScript:
      "Linked Lists are 90% careful drawing! Always sketch the arrows for 3 nodes, use a dummy node for head changes, and check `nullptr` before every `->`.",
  },
  {
    id: "pat-14",
    patternNumber: 14,
    slug: "matrix-traversal",
    title: "Matrix Traversal",
    difficulty: "Intermediate",
    estimatedMinutes: 120,
    isComplete: true,
    definitionEn:
      "Matrix Traversal navigates 2D grids (`rows × cols`) systematically — by rows, columns, boundaries, spirals, diagonals, or neighbor direction vectors (`dr`, `dc`) — to read, transform, or flood-fill grid data.",
    definitionTe:
      "Matrix Traversal అంటే 2D గ్రిడ్ (`rows × cols`) ను వరుసలు, నిలువు వరుసలు, స్పైరల్, డయాగనల్స్ లేదా 4/8 దిశల (`dr, dc`) ద్వారా క్రమబద్ధంగా తిరుగుతూ ప్రాసెస్ చేయడం.",
    coreIdea: "Keep clean boundary pointers (`top, bottom, left, right`) and direction vectors to eliminate messy nested `if` chains.",
    specialFeatures: {
      characteristics: ["Total cells = `m * n`.", "Direction arrays `dr = {-1,1,0,0}, dc = {0,0,-1,1}` unify neighbor visits.", "Diagonal keys: `r - c` (main) and `r + c` (anti-diagonal)."],
      whatMakesItDifferent: "Extends 1D traversal into two coordinates `(r, c)` with strict bounds checking.",
      strengths: ["Clean reusable patterns for images, boards, maps, and simulations."],
      limitations: ["Watch `m * n` memory/time when matrices are large."],
    },
    uses: {
      realWorld: ["Image pixel filters & rotation", "Spreadsheet formulas", "Game maps & flood-fill paint bucket"],
      algorithmic: ["Spiral matrix", "Rotate image 90°", "Set Matrix Zeroes", "Flood Fill / Islands"],
      scenarios: ["Any 2D grid problem."],
    },
    problemClues: {
      keywords: ["2D grid / matrix", "spiral order", "diagonal", "rotate 90 degrees", "neighbors up/down/left/right", "flood fill"],
      questionStructures: ["Transform or scan an `m × n` vector-of-vectors cleanly."],
    },
    whenToUse: {
      usefulConditions: ["Input is a 2D array `grid[r][c]`."],
      notAppropriate: ["When matrix is globally sorted and searching one target (use 2D Binary Search)."],
      constraintHints: ["m, n typically <= 1000 so O(m × n) stays fast."],
    },
    howToUse: {
      steps: [
        "Cache `int m = grid.size(), n = grid[0].size();` safely after checking `!grid.empty()`.",
        "Use `dr`/`dc` arrays for 4-way or 8-way neighbor loops.",
        "For spirals, maintain `top, bottom, left, right` and guard the return sweeps (`if (top <= bottom)` and `if (left <= right)`!).",
        "Always check `nr >= 0 && nr < m && nc >= 0 && nc < n` before indexing!",
      ],
      cppTemplate: `const int dr[4] = {-1, 1, 0, 0};
const int dc[4] = {0, 0, -1, 1};
for (int d = 0; d < 4; d++) {
    int nr = r + dr[d], nc = c + dc[d];
    if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
        // valid neighbor (nr, nc)
    }
}`,
      pointerMovementNote: "Always shrink boundaries (`top++`, `right--`, `bottom--`, `left++`) right after traversing each edge.",
      visualSteps: ["→ top row (left..right), top++", "↓ right col (top..bottom), right--", "← bottom row (right..left), bottom--", "↑ left col (bottom..top), left++"],
    },
    comparisons: [
      {
        otherPattern: "BFS / DFS on Grid",
        whenThisIsBetter: "Deterministic order (rows, diagonals, spiral, in-place rotation).",
        whenOtherIsBetter: "Connected components, islands, or shortest path around obstacles.",
        keyDifference: "Traversal visits mathematically; BFS/DFS follows graph connectivity.",
      },
    ],
    subtopics: [
      { slug: "row-traversal", title: "Row Traversal", explanationEn: "Outer loop `r`, inner loop `c` — cache-friendly row-major order.", explanationTe: "ముందు వరుస `r`, లోపల నిలువు `c` తో వేగంగా తిరగవచ్చు.", codeExample: `for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) sum += g[r][c];`, keyTakeaway: "Row-major is faster in C++ due to CPU cache lines." },
      { slug: "column-traversal", title: "Column Traversal", explanationEn: "Fix column `c` outside, iterate row `r` inside.", explanationTe: "నిలువు వరుస `c` ను స్థిరంగా ఉంచి `r` తో పై నుండి కిందికి వెళతాము.", codeExample: `for (int c = 0; c < n; c++) for (int r = 0; r < m; r++) colSum += g[r][c];`, keyTakeaway: "Great for vertical checks & Tic-Tac-Toe." },
      { slug: "boundary-traversal", title: "Boundary Traversal", explanationEn: "Walk top edge, right edge, bottom edge, left edge without double-counting corners.", explanationTe: "మ్యాట్రిక్స్ యొక్క నాలుగు అంచులను మూలలు మళ్లీ లెక్కించకుండా తిరగడం.", codeExample: `// Handle single row (m == 1) and single col (n == 1) edge cases!`, keyTakeaway: "Watch 1×n and m×1 matrices." },
      { slug: "spiral-traversal", title: "Spiral Traversal", explanationEn: "Repeatedly peel the outer ring by tightening `top, right, bottom, left`.", explanationTe: "`top, right, bottom, left` హద్దులను దగ్గరకు చేస్తూ సుడిగుండం (spiral) లాగా తిరుగుతాము.", codeExample: `if (top <= bottom) { for (int c = right; c >= left; c--) out.push_back(g[bottom][c]); bottom--; }`, keyTakeaway: "Guard the bottom and left return loops!" },
      { slug: "diagonal-traversal", title: "Diagonal Traversal", explanationEn: "Primary diagonal has `r == c`; anti-diagonal has `r + c == n - 1`.", explanationTe: "ప్రధాన డయాగనల్ లో `r == c`; రెండవ దానిలో `r + c == n - 1`.", codeExample: `int mainDiag = g[i][i], antiDiag = g[i][n - 1 - i];`, keyTakeaway: "For odd `n`, subtract the center `g[n/2][n/2]` once if summing both!" },
      { slug: "flood-fill", title: "Flood Fill", explanationEn: "Recolor connected matching cells using 4-way DFS/BFS stopping when color differs.", explanationTe: "ఒకే రంగు ఉన్న పక్కపక్క సెల్స్ అన్నింటినీ కొత్త రంగుతో నింపడం.", codeExample: `if (r < 0 || c < 0 || r >= m || c >= n || g[r][c] != oldC) return;`, keyTakeaway: "Return immediately if `oldColor == newColor` to prevent infinite recursion!" },
      { slug: "grid-traversal", title: "Grid Traversal (Direction Vectors)", explanationEn: "Use `dr[]`/`dc[]` to loop over 4 or 8 neighbors cleanly without 4 duplicate `if` blocks.", explanationTe: "4 లేదా 8 దిశల కోసం `dr[]`, `dc[]` arrays వాడితే కోడ్ చిన్నగా, తప్పులు లేకుండా ఉంటుంది.", codeExample: `int dr[4] = {-1,1,0,0}, dc[4] = {0,0,-1,1};`, keyTakeaway: "Cleanest way to write grid code." },
    ],
    easyExamples: [
      {
        title: "Sum of Primary and Secondary Diagonals",
        problemStatement: "Given a square `n × n` matrix, sum both diagonals counting the center cell only once when `n` is odd.",
        input: "[[1,2,3],[4,5,6],[7,8,9]]",
        output: "25",
        explanation: "(1+5+9) + (3+5+7) - 5 = 25.",
        teluguExplanation: "`i` లూప్‌లో `g[i][i]` మరియు `g[i][n-1-i]` కలిపి, `n` బేసి సంఖ్య అయితే మధ్య విలువను ఒకసారి తీసేస్తాము.",
        approach: "Single loop O(n) summing both diagonals; subtract center if `n % 2 == 1`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<vector<int>> g = {{1,2,3},{4,5,6},{7,8,9}};
    int n = g.size(), sum = 0;
    for (int i = 0; i < n; i++) {
        sum += g[i][i] + g[i][n - 1 - i];
    }
    if (n % 2 == 1) sum -= g[n / 2][n / 2];
    cout << sum << "\\n";
    return 0;
}`,
        dryRunNarrative: ["i=0: +1 +3 → 4", "i=1: +5 +5 → 14", "i=2: +9 +7 → 30", "n=3 odd → subtract g[1][1]=5 → 25"],
        dryRunColumns: ["i", "g[i][i]", "g[i][n-1-i]", "sum"],
        dryRunRows: [
          { step: 1, state: { i: 0, "g[i][i]": 1, "g[i][n-1-i]": 3, sum: 4 }, action: "Corners" },
          { step: 2, state: { i: 1, "g[i][i]": 5, "g[i][n-1-i]": 5, sum: 14 }, action: "Center counted twice" },
          { step: 3, state: { i: 2, "g[i][i]": 9, "g[i][n-1-i]": 7, sum: 30 }, action: "Bottom corners" },
          { step: 4, state: { i: "-", "g[i][i]": "-", "g[i][n-1-i]": "-5", sum: 25 }, action: "Remove dup center" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Count Row With Maximum Sum",
        problemStatement: "Given an `m × n` matrix, find the 0-based index of the row with the maximum total sum.",
        input: "[[1,2,3],[9,1,0],[4,4,4]]",
        output: "2 (sum = 12)",
        explanation: "Row sums: 6, 10, 12 → row 2 wins.",
        teluguExplanation: "ప్రతి వరుస యొక్క మొత్తం లెక్కించి గరిష్ట మొత్తం ఉన్న వరుస ఇండెక్స్‌ను దాస్తాము.",
        approach: "Row-major traversal tracking `bestRow` and `bestSum`.",
        cppCode: `#include <iostream>
#include <vector>
#include <climits>
using namespace std;

int main() {
    vector<vector<int>> g = {{1,2,3},{9,1,0},{4,4,4}};
    int bestSum = INT_MIN, bestRow = 0;
    for (int r = 0; r < (int)g.size(); r++) {
        int s = 0;
        for (int x : g[r]) s += x;
        if (s > bestSum) { bestSum = s; bestRow = r; }
    }
    cout << bestRow << " (sum = " << bestSum << ")\\n";
    return 0;
}`,
        dryRunNarrative: ["row 0 sum=6 → best=(0,6)", "row 1 sum=10 → best=(1,10)", "row 2 sum=12 → best=(2,12)"],
        dryRunColumns: ["row", "rowSum", "bestRow", "bestSum"],
        dryRunRows: [
          { step: 1, state: { row: 0, rowSum: 6, bestRow: 0, bestSum: 6 }, action: "Update" },
          { step: 2, state: { row: 1, rowSum: 10, bestRow: 1, bestSum: 10 }, action: "Update" },
          { step: 3, state: { row: 2, rowSum: 12, bestRow: 2, bestSum: 12 }, action: "Update" },
        ],
        timeComplexity: "O(m * n).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(m × n) to visit every cell once; O(n) for single diagonals.",
      spaceSummary: "O(1) extra for in-place transforms/scans.",
      examples: [
        { caseName: "Spiral traversal", time: "O(m × n)", space: "O(1) aux", reason: "Each cell emitted once." },
        { caseName: "Diagonal sum", time: "O(n)", space: "O(1)", reason: "One step per row." },
      ],
    },
    commonMistakes: [
      { mistake: "Confusing rows `m` and columns `n` on rectangular (non-square) matrices.", fix: "Test with a `2 × 4` matrix mentally!" },
      { mistake: "Forgetting `if (top <= bottom)` before reverse row sweep in Spiral Matrix.", fix: "Always guard reverse loops to prevent duplicate elements." },
    ],
    interviewTips: ["Rotate 90° clockwise in-place = **Transpose** + **Reverse each row**!"],
    quickRevision: {
      summary: "Use `dr[]`/`dc[]` direction vectors, check bounds before indexing, and always verify rectangular matrices!",
      summaryTe: "`dr[]/dc[]` వెక్టర్స్ వాడండి, `r < m && c < n` చెక్ చేయండి, 1×n/m×1 ఎడ్జ్ కేసులు గుర్తుంచుకోండి.",
      flashcards: [
        { front: "How do you rotate an `n×n` matrix 90° clockwise in-place?", backEn: "Transpose across the main diagonal, then reverse every row.", backTe: "Transpose చేసి, ప్రతి వరుసను reverse చేయండి." },
      ],
    },
    teachingScript: "Never write four messy if-blocks for neighbors. Define `dr` and `dc` once, check bounds, and every grid problem becomes crystal clear!",
  },
  {
    id: "pat-15",
    patternNumber: 15,
    slug: "greedy",
    title: "Greedy",
    difficulty: "Intermediate",
    estimatedMinutes: 135,
    isComplete: true,
    definitionEn:
      "Greedy builds a solution step by step by always picking the **locally optimal choice** right now, hoping (and proving!) that those local choices lead to a globally optimal answer without ever revisiting past decisions.",
    definitionTe:
      "Greedy అంటే ప్రతి దశలో వెనక్కి తిరిగి చూడకుండా, అప్పటికి అత్యుత్తమంగా కనిపించే **స్థానిక ఎంపిక (locally optimal choice)** చేస్తూ పూర్తి జవాబును సాధించే వేగవంతమైన పద్ధతి.",
    coreIdea: "Commit to the best immediate choice (often after sorting) — fast O(n) or O(n log n) when the greedy-choice property holds!",
    specialFeatures: {
      characteristics: ["Never backtracks or stores DP tables.", "Very often starts with `sort()`.", "Blazing fast O(n) or O(n log n), O(1) extra space."],
      whatMakesItDifferent: "Unlike DP, Greedy makes ONE irreversible decision per step instead of exploring all choices.",
      strengths: ["Simple, clean, and optimal for interval scheduling, Jump Game, and coin systems with canonical ratios."],
      limitations: ["FAILS silently when greedy property doesn't hold! Always test counterexamples (e.g., coins `{1, 3, 4}`, target `6`)."],
    },
    uses: {
      realWorld: ["Huffman compression", "Activity/meeting room scheduling", "CPU shortest-job-first"],
      algorithmic: ["Interval scheduling (sort by end time!)", "Jump Game", "Gas Station", "Assign Cookies"],
      scenarios: ["Maximize non-overlapping intervals, minimize jumps/coins (canonical), match sorted demands."],
    },
    problemClues: {
      keywords: ["minimum/maximum number of", "non-overlapping intervals", "maximize meetings", "farthest reach", "assign resources", "smallest lexicographical"],
      questionStructures: ["Pick the best order of tasks or match two sorted sets optimally."],
    },
    whenToUse: {
      usefulConditions: ["Sorting by a smart criterion (like end time) exposes a clear 'always take this first' choice.", "No counterexample breaks the exchange argument."],
      notAppropriate: ["0/1 Knapsack, arbitrary coin denominations (`{1, 3, 4}` → DP needed!)."],
      constraintHints: ["n up to 10⁵–10⁶ where O(n²) DP is too slow."],
    },
    howToUse: {
      steps: [
        "Formulate a greedy rule (e.g., earliest end time, largest reachable index, cheapest cost).",
        "Try HARD to break your rule with a small counterexample! If broken → switch to DP.",
        "Sort input if needed using your greedy comparator.",
        "Run a single O(n) sweep making the committed choice.",
      ],
      cppTemplate: `// Activity Selection: sort by END time ascending
sort(acts.begin(), acts.end(), [](auto& a, auto& b) { return a[1] < b[1]; });
int count = 0, lastEnd = INT_MIN;
for (auto& a : acts) {
    if (a[0] >= lastEnd) {
        count++;
        lastEnd = a[1];
    }
}`,
      pointerMovementNote: "Picking the activity that finishes earliest leaves the maximum room for future activities.",
      visualSteps: ["Sort intervals by END time", "Take first ending interval", "Skip any interval starting before `lastEnd`"],
    },
    comparisons: [
      {
        otherPattern: "Dynamic Programming",
        whenThisIsBetter: "Greedy-choice property holds → O(n log n) / O(n) and O(1) space.",
        whenOtherIsBetter: "Local choice can trap you (e.g. coins `{1,3,4}` target `6`: greedy gives 4+1+1=3, DP gives 3+3=2!).",
        keyDifference: "Greedy commits once; DP compares ALL valid choices and remembers the best.",
      },
    ],
    subtopics: [
      { slug: "local-optimal-choice", title: "Local Optimal Choice", explanationEn: "Choose the single best option available right now without looking far ahead.", explanationTe: "ప్రస్తుత దశలో ఉన్న అత్యుత్తమ ఎంపికను వెంటనే తీసుకోవడం.", codeExample: `maxReach = max(maxReach, i + nums[i]);`, keyTakeaway: "Always sanity-check against a counterexample!" },
      { slug: "sorting-based-greedy", title: "Sorting-Based Greedy", explanationEn: "Sort items so the greedy candidate naturally floats to index 0.", explanationTe: "ముందుగా సార్ట్ చేయడం వల్ల ప్రతిసారి అత్యుత్తమ ఎంపిక ముందు కనిపిస్తుంది.", codeExample: `sort(cookies.begin(), cookies.end());`, keyTakeaway: "Pairing smallest-to-smallest often maximizes matches." },
      { slug: "interval-scheduling", title: "Interval Scheduling", explanationEn: "To maximize non-overlapping intervals, **sort by END time**, NOT start time!", explanationTe: "ఓవర్‌ల్యాప్ కాని అత్యధిక ఇంటర్వెల్స్ కోసం **ముగింపు సమయం (end time)** తో సార్ట్ చేయాలి!", codeExample: `sort(iv.begin(), iv.end(), [](auto& a, auto& b){ return a[1] < b[1]; });`, keyTakeaway: "Short end-time frees the schedule earliest." },
      { slug: "activity-selection", title: "Activity Selection", explanationEn: "Classic greedy proof: swapping any later-finishing choice with an earlier-finishing one never reduces count.", explanationTe: "ముందు ముగిసే పనిని ఎంచుకుంటే తర్వాత మరిన్ని పనులకు చోటు దొరుకుతుంది.", codeExample: `if (act.start >= prevEnd) { picked++; prevEnd = act.end; }`, keyTakeaway: "O(n log n) optimal." },
      { slug: "minimum-maximum-selection", title: "Min/Max Selection", explanationEn: "Repeatedly take smallest costs or largest values to satisfy a threshold with fewest items.", explanationTe: "కనీస సంఖ్యలో వస్తువులు కావాలంటే పెద్ద విలువలను ముందు తీసుకోండి.", codeExample: `sort(nums.rbegin(), nums.rend());`, keyTakeaway: "Stops immediately once threshold is reached." },
      { slug: "greedy-correctness-intuition", title: "Greedy Correctness Intuition", explanationEn: "Use the **Exchange Argument**: prove replacing an optimal solution's choice with your greedy choice keeps it equally good or better.", explanationTe: "ఆప్టిమల్ సొల్యూషన్‌లో మన greedy ఎంపికను మార్చినా జవాబు తగ్గదని నిరూపించడం.", codeExample: `// Test counterexample: coins={1,3,4}, target=6 -> greedy FAILS!`, keyTakeaway: "If you find ONE counterexample, switch to DP immediately." },
    ],
    easyExamples: [
      {
        title: "Buy Maximum Items Within Budget",
        problemStatement: "Given item prices and a budget `B`, find the maximum number of items you can buy.",
        input: "prices = [15, 5, 10, 2, 8], B = 18",
        output: "3",
        explanation: "Sort ascending: [2, 5, 8, 10, 15]. Buy 2 + 5 + 8 = 15 <= 18 (3 items).",
        teluguExplanation: "ధరలను ఆరోహణ క్రమంలో సార్ట్ చేసి, తక్కువ ధర వస్తువులను ముందు కొంటే అత్యధిక వస్తువులు వస్తాయి!",
        approach: "Sort prices ascending; greedily buy cheapest while `B >= price`.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> prices = {15, 5, 10, 2, 8};
    int B = 18, bought = 0;
    sort(prices.begin(), prices.end());
    for (int p : prices) {
        if (B >= p) { B -= p; bought++; }
        else break;
    }
    cout << bought << "\\n";
    return 0;
}`,
        dryRunNarrative: ["Sort → [2,5,8,10,15]", "p=2: B=16, bought=1", "p=5: B=11, bought=2", "p=8: B=3, bought=3", "p=10 > 3 → break!"],
        dryRunColumns: ["price", "budget before", "buy?", "budget after", "bought"],
        dryRunRows: [
          { step: 1, state: { price: 2, "budget before": 18, "buy?": "Yes", "budget after": 16, bought: 1 }, action: "Take" },
          { step: 2, state: { price: 5, "budget before": 16, "buy?": "Yes", "budget after": 11, bought: 2 }, action: "Take" },
          { step: 3, state: { price: 8, "budget before": 11, "buy?": "Yes", "budget after": 3, bought: 3 }, action: "Take" },
          { step: 4, state: { price: 10, "budget before": 3, "buy?": "No", "budget after": 3, bought: 3 }, action: "Break" },
        ],
        timeComplexity: "O(n log n).",
        spaceComplexity: "O(log n).",
      },
      {
        title: "Minimum Coin Change for Canonical Coins (INR Notes)",
        problemStatement: "Given amount `amt = 93` and Indian/canonical denominations `{100, 50, 20, 10, 5, 2, 1}`, return the minimum number of notes/coins.",
        input: "amt = 93",
        output: "5 (50 + 20 + 20 + 2 + 1)",
        explanation: "Since canonical denominations satisfy the greedy property, always taking the largest note `<= amt` is optimal.",
        teluguExplanation: "భారతీయ కరెన్సీ నోట్లకు Greedy ఎప్పుడూ పని చేస్తుంది — పెద్ద నోటు నుండి తీసుకుంటూ పోతే కనీస నోట్లు వస్తాయి!",
        approach: "Loop denominations descending; take `amt / coin` copies and keep `amt %= coin`.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> coins = {100, 50, 20, 10, 5, 2, 1};
    int amt = 93, count = 0;
    for (int c : coins) {
        int take = amt / c;
        count += take;
        amt %= c;
    }
    cout << count << "\\n";
    return 0;
}`,
        dryRunNarrative: ["c=50: take 1, rem=43, count=1", "c=20: take 2, rem=3, count=3", "c=2: take 1, rem=1, count=4", "c=1: take 1, rem=0, count=5"],
        dryRunColumns: ["coin", "take", "remaining", "total count"],
        dryRunRows: [
          { step: 1, state: { coin: 50, take: 1, remaining: 43, "total count": 1 }, action: "Use 50" },
          { step: 2, state: { coin: 20, take: 2, remaining: 3, "total count": 3 }, action: "Use 20x2" },
          { step: 3, state: { coin: 2, take: 1, remaining: 1, "total count": 4 }, action: "Use 2" },
          { step: 4, state: { coin: 1, take: 1, remaining: 0, "total count": 5 }, action: "Use 1" },
        ],
        timeComplexity: "O(number of denominations).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(n) if already ordered, O(n log n) when sorting is required.",
      spaceSummary: "O(1) extra space typically.",
      examples: [
        { caseName: "Activity selection", time: "O(n log n)", space: "O(1) aux", reason: "Sort by end time + linear sweep." },
      ],
    },
    commonMistakes: [
      { mistake: "Sorting intervals by START time instead of END time when maximizing non-overlapping intervals.", fix: "Sort by `end` ascending for max-count; sort by `start` ascending for merging intervals!" },
      { mistake: "Blindly using Greedy on Coin Change with arbitrary coins like `{1, 3, 4}`.", fix: "Use Dynamic Programming whenever coins aren't canonical!" },
    ],
    interviewTips: ["Always try to break your greedy heuristic with a 3-element counterexample before coding."],
    quickRevision: {
      summary: "Pick locally optimal choice (often after sorting by end time or cost) — verify no counterexample breaks it!",
      summaryTe: "ప్రతి దశలో అత్యుత్తమ ఎంపిక తీసుకోండి; కౌంటర్‌ఎగ్జాంపుల్ లేదని నిర్ధారించుకోండి.",
      flashcards: [
        { front: "For max non-overlapping intervals, sort by start or end?", backEn: "Sort by **end time** ascending!", backTe: "**ముగింపు సమయం (end time)** ఆరోహణ క్రమంలో సార్ట్ చేయాలి." },
      ],
    },
    teachingScript: "Greedy is fast and joyful — just promise yourself one rule: ALWAYS try to break your idea with a tiny counterexample before trusting it!",
  },
  {
    id: "pat-16",
    patternNumber: 16,
    slug: "dynamic-programming",
    title: "Dynamic Programming",
    difficulty: "Advanced",
    estimatedMinutes: 190,
    isComplete: true,
    definitionEn:
      "Dynamic Programming (DP) solves complex optimization and counting problems by breaking them into **overlapping subproblems** with **optimal substructure**, saving each subproblem's result so it is computed exactly ONCE.",
    definitionTe:
      "Dynamic Programming (DP) అంటే ఒకే ఉప-సమస్య మళ్లీ మళ్లీ వస్తున్నప్పుడు (**overlapping subproblems**), దాని జవాబును ఒకసారి లెక్కించి మెమొరీలో దాచుకోవడం. దీనివల్ల O(2ⁿ) కోడ్ అద్భుతంగా **O(n)** లేదా **O(n²)** గా మారిపోతుంది!",
    coreIdea: "Recursion + Memory! Define the state cleanly, write the transition, set base cases, and optimize space.",
    specialFeatures: {
      characteristics: ["Two signatures: **Overlapping Subproblems** + **Optimal Substructure**.", "Top-Down (**Memoization**) vs Bottom-Up (**Tabulation**).", "Often space-optimizable from O(n²) → O(n) or O(n) → O(1)."],
      whatMakesItDifferent: "Explores ALL valid choices like recursion/backtracking, but caches answers by state so exponential trees collapse into polynomial tables.",
      strengths: ["Guarantees exact optimal/count answer even when Greedy fails."],
      limitations: ["Designing the right DP state takes practice; tables consume memory."],
    },
    uses: {
      realWorld: ["Git diff / LCS", "Spell-check edit distance", "Shortest routes (Bellman-Ford / Floyd-Warshall)"],
      algorithmic: ["Climbing Stairs / House Robber", "0/1 Knapsack", "Coin Change", "LCS / LIS / Grid paths"],
      scenarios: ["'Count total ways', 'min/max cost', 'longest subsequence' where Greedy fails."],
    },
    problemClues: {
      keywords: ["count ways", "minimum/maximum cost", "longest subsequence", "can you reach/partition", "choices depend on previous state"],
      questionStructures: ["Optimization or counting over sequential decisions with overlapping states."],
    },
    whenToUse: {
      usefulConditions: ["Naive recursion repeats the same `(i, remain)` calls.", "Greedy counterexample exists."],
      notAppropriate: ["Need to print ALL valid paths (use Backtracking)."],
      constraintHints: ["n <= 10⁴ for 1D/O(n) DP; n <= 1000 for 2D O(n²) DP."],
    },
    howToUse: {
      steps: [
        "1. **State:** Define clearly what `dp[i]` (or `dp[i][j]`) represents in plain English.",
        "2. **Transition:** Express `dp[state]` using smaller already-solved states.",
        "3. **Base Case:** Initialize smallest trivial states (`dp[0] = ...`).",
        "4. **Order / Memoization:** Use recursion + `dp` cache (Top-Down) or iterative loops (Bottom-Up).",
        "5. **Space Optimize:** If `dp[i]` only reads `dp[i-1]` and `dp[i-2]`, replace the array with two variables!",
      ],
      cppTemplate: `// Top-Down Memoization Skeleton
int solve(int i, vector<int>& memo) {
    if (i <= 1) return i;              // base case
    if (memo[i] != -1) return memo[i]; // already solved!
    return memo[i] = solve(i - 1, memo) + solve(i - 2, memo);
}`,
      pointerMovementNote: "Fill bottom-up table strictly from dependencies (smaller states) toward final answer state.",
      visualSteps: ["Naive recursion: O(2ⁿ) repeated nodes", "Add `memo[state]` → each state solved ONCE", "Convert to bottom-up loop → zero call-stack overhead!"],
    },
    comparisons: [
      {
        otherPattern: "Greedy",
        whenThisIsBetter: "When local choice can fail (Knapsack, Coin Change, LIS).",
        whenOtherIsBetter: "When exchange argument proves local choice is always optimal.",
        keyDifference: "DP checks all sub-choices; Greedy commits to one.",
      },
      {
        otherPattern: "Recursion",
        whenThisIsBetter: "Overlapping subproblems.",
        whenOtherIsBetter: "Distinct independent subproblems (like Merge Sort).",
        keyDifference: "DP remembers solved subproblems.",
      },
    ],
    subtopics: [
      { slug: "overlapping-subproblems", title: "Overlapping Subproblems", explanationEn: "Same function call `solve(state)` executes multiple times in the recursion tree.", explanationTe: "ఒకే `solve(k)` ఫంక్షన్ మళ్లీ మళ్లీ పిలవబడటం.", codeExample: `// fib(5) computes fib(3) twice and fib(2) three times!`, keyTakeaway: "Caching eliminates ALL duplicate subtrees." },
      { slug: "optimal-substructure", title: "Optimal Substructure", explanationEn: "Optimal answer for big problem combines optimal answers of its subproblems.", explanationTe: "పెద్ద సమస్యకు అత్యుత్తమ జవాబు చిన్న సమస్యల అత్యుత్తమ జవాబులతో ఏర్పడుతుంది.", codeExample: `dp[i] = min(dp[i-1], dp[i-2]) + cost[i];`, keyTakeaway: "Lets you safely discard non-optimal sub-paths." },
      { slug: "memoization", title: "Memoization (Top-Down)", explanationEn: "Start from original goal, recurse down, store results in `memo` initialized to `-1`.", explanationTe: "రికర్షన్‌తోనే రాసి, లెక్కించిన జవాబును `memo[]` లో సేవ్ చేయడం.", codeExample: `if (memo[i] != -1) return memo[i];`, keyTakeaway: "Easiest to write first in interviews!" },
      { slug: "tabulation", title: "Tabulation (Bottom-Up)", explanationEn: "Iteratively fill `dp[]` starting from base cases up to `n`. Zero recursion stack!", explanationTe: "బేస్ కేసు నుండి `for` లూప్‌లో `dp[]` టేబుల్ నింపడం.", codeExample: `dp[0] = 1; dp[1] = 1;\nfor (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];`, keyTakeaway: "Fastest in C++ and avoids stack overflow." },
      { slug: "1d-dp", title: "1D DP", explanationEn: "State depends on one index/value (e.g., Climbing Stairs, House Robber, Coin Change).", explanationTe: "ఒకే ఒక్క వేరియబుల్ `dp[i]` మీద ఆధారపడే DP సమస్యలు.", codeExample: `dp[i] = max(dp[i-1], nums[i] + dp[i-2]);`, keyTakeaway: "Usually reducible to O(1) space!" },
      { slug: "2d-dp", title: "2D DP", explanationEn: "State depends on two parameters like `(i, j)` for two strings or `(i, capacity)`.", explanationTe: "రెండు పారామీటర్లు `(i, j)` మీద ఆధారపడే టేబుల్ DP.", codeExample: `vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));`, keyTakeaway: "Classic for LCS, Edit Distance, Knapsack." },
      { slug: "knapsack", title: "0/1 & Unbounded Knapsack", explanationEn: "At item `i`, choose **take** (if fits) or **skip**! Use `i-1` for 0/1 (once), stay at `i` for unbounded (unlimited).", explanationTe: "వస్తువును **తీసుకోవాలా / వదిలేయాలా** అనే రెండు ఎంపికల DP.", codeExample: `dp[w] = max(dp[w], val + dp[w - wt]); // iterate w backwards for 0/1!`, keyTakeaway: "Loop capacity backwards for 1D 0/1 Knapsack so an item isn't reused!" },
      { slug: "grid-dp", title: "Grid DP", explanationEn: "Compute paths/min-cost at cell `(r, c)` from top `(r-1, c)` and left `(r, c-1)`.", explanationTe: "గ్రిడ్‌లో ఒక సెల్‌కు పై నుండి లేదా ఎడమ నుండి వచ్చే విలువలతో DP.", codeExample: `dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1]);`, keyTakeaway: "Initialize first row & first column carefully." },
      { slug: "subsequence-dp", title: "Subsequence DP (LIS / LCS)", explanationEn: "Compare suffixes/prefixes across sequences where elements needn't be contiguous.", explanationTe: "వరుస అవసరం లేని subsequence సమస్యలు (LIS, LCS).", codeExample: `if (a[i-1] == b[j-1]) dp[i][j] = 1 + dp[i-1][j-1];`, keyTakeaway: "Foundational for diff tools and DNA matching." },
      { slug: "state-transitions", title: "State Transitions", explanationEn: "Write the exact recurrence formula linking `dp[curr]` to prior solved states.", explanationTe: "ప్రస్తుత స్థితిని గత స్థితులతో కలిపే సూత్రమే transition.", codeExample: `// take vs skip`, keyTakeaway: "90% of DP difficulty is naming the state clearly." },
      { slug: "space-optimization", title: "Space Optimization", explanationEn: "Keep only the last row (`prev`/`curr`) or last 2 variables when earlier states are never read again.", explanationTe: "పాత వరుసలు అవసరం లేనప్పుడు 2 వేరియబుల్స్ లేదా ఒకే వరుస వాడి మెమొరీ తగ్గించవచ్చు.", codeExample: `int prev2 = 0, prev1 = 1;\nfor (int i = 2; i <= n; i++) { int cur = prev1 + prev2; prev2 = prev1; prev1 = cur; }`, keyTakeaway: "Cuts O(n) → O(1) or O(n²) → O(n)." },
    ],
    easyExamples: [
      {
        title: "Minimum Cost to Reach Last Step (1 or 2 Jumps)",
        problemStatement: "Given array `cost` where stepping on index `i` costs `cost[i]`, you start at index `0` and can jump 1 or 2 steps. Find minimum total cost to reach `n - 1`.",
        input: "cost = [10, 15, 20, 5]",
        output: "30",
        explanation: "Path 0 → 2 → 3 costs 10 + 20 + 5 = 35? Wait: 0 → 1 → 3 costs 10 + 15 + 5 = 30! Optimal is 30.",
        teluguExplanation: "`dp[i] = cost[i] + min(dp[i-1], dp[i-2])` — ముందు అడుగు లేదా రెండు అడుగుల వెనుక నుండి తక్కువ ఖర్చు ఉన్న మార్గాన్ని తీసుకుంటాం!",
        approach: "1D tabulation with `prev2`, `prev1` space optimization.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> cost = {10, 15, 20, 5};
    int n = cost.size();
    vector<int> dp(n, 0);
    dp[0] = cost[0];
    if (n > 1) dp[1] = cost[0] + cost[1];
    for (int i = 2; i < n; i++) {
        dp[i] = cost[i] + min(dp[i - 1], dp[i - 2]);
    }
    cout << dp[n - 1] << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "dp[0] = 10 (start)",
          "dp[1] = 10 + 15 = 25",
          "dp[2] = 20 + min(25, 10) = 30",
          "dp[3] = 5 + min(30, 25) = 30 (answer!)",
        ],
        dryRunColumns: ["i", "cost[i]", "dp[i-1]", "dp[i-2]", "dp[i]"],
        dryRunRows: [
          { step: 1, state: { i: 0, "cost[i]": 10, "dp[i-1]": "-", "dp[i-2]": "-", "dp[i]": 10 }, action: "Base case" },
          { step: 2, state: { i: 1, "cost[i]": 15, "dp[i-1]": 10, "dp[i-2]": "-", "dp[i]": 25 }, action: "Only from 0" },
          { step: 3, state: { i: 2, "cost[i]": 20, "dp[i-1]": 25, "dp[i-2]": 10, "dp[i]": 30 }, action: "Best from 0" },
          { step: 4, state: { i: 3, "cost[i]": 5, "dp[i-1]": 30, "dp[i-2]": 25, "dp[i]": 30 }, action: "Best from 1" },
        ],
        timeComplexity: "O(n).",
        spaceComplexity: "O(n) (easily O(1) using two variables).",
      },
      {
        title: "Count Paths in a 3×3 Grid (Right or Down Only)",
        problemStatement: "Starting at `(0, 0)`, count distinct paths to `(2, 2)` moving only RIGHT or DOWN.",
        input: "m = 3, n = 3",
        output: "6",
        explanation: "Every cell gets `top + left` ways; bottom-right ends at 6.",
        teluguExplanation: "మొదటి వరుస మరియు మొదటి నిలువు వరుసలో ఒకే మార్గం (`1`). మిగతా సెల్స్‌కు `dp[r][c] = dp[r-1][c] + dp[r][c-1]`!",
        approach: "2D DP table initialized to `1` on row 0 and col 0.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int m = 3, n = 3;
    vector<vector<int>> dp(m, vector<int>(n, 1));
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
        }
    }
    cout << dp[m - 1][n - 1] << "\\n";
    return 0;
}`,
        dryRunNarrative: [
          "Row 0 = [1, 1, 1]",
          "Row 1: [1, 1+1=2, 1+2=3]",
          "Row 2: [1, 2+1=3, 3+3=6] → answer 6!",
        ],
        dryRunColumns: ["(r, c)", "top dp[r-1][c]", "left dp[r][c-1]", "dp[r][c]"],
        dryRunRows: [
          { step: 1, state: { "(r, c)": "(1,1)", "top dp[r-1][c]": 1, "left dp[r][c-1]": 1, "dp[r][c]": 2 }, action: "Sum" },
          { step: 2, state: { "(r, c)": "(1,2)", "top dp[r-1][c]": 1, "left dp[r][c-1]": 2, "dp[r][c]": 3 }, action: "Sum" },
          { step: 3, state: { "(r, c)": "(2,1)", "top dp[r-1][c]": 2, "left dp[r][c-1]": 1, "dp[r][c]": 3 }, action: "Sum" },
          { step: 4, state: { "(r, c)": "(2,2)", "top dp[r-1][c]": 3, "left dp[r][c-1]": 3, "dp[r][c]": 6 }, action: "Answer = 6" },
        ],
        timeComplexity: "O(m * n).",
        spaceComplexity: "O(m * n) (reducible to O(n)).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Number of states × work per transition (e.g., O(n), O(n²), O(n × W)).",
      spaceSummary: "Size of DP table, often reducible by one dimension.",
      examples: [
        { caseName: "1D Fibonacci/Stairs", time: "O(n)", space: "O(1)", reason: "Only last 2 states kept." },
        { caseName: "LCS / Grid DP", time: "O(m×n)", space: "O(n)", reason: "Rolling row optimization." },
      ],
    },
    commonMistakes: [
      { mistake: "Using `0` as the 'uncomputed' sentinel in memoization when `0` is a valid answer!", fix: "Initialize `memo` to `-1` (or `INT_MIN`)." },
      { mistake: "Iterating capacity forward in 1D 0/1 Knapsack (accidentally turns it into Unbounded Knapsack!).", fix: "Iterate capacity **backwards** `for (int w = W; w >= wt; w--)`." },
    ],
    interviewTips: ["Always follow: **Recursive → Memoization → Tabulation → Space Optimization**!"],
    quickRevision: {
      summary: "DP = Define state → Transition → Base case → Memoize/Tabulate → Space optimize.",
      summaryTe: "DP సూత్రం: స్థితి → మార్పు సమీకరణం → బేస్ కేసు → టేబుల్/మెమో → స్పేస్ తగ్గింపు.",
      flashcards: [
        { front: "What are the 2 required properties for DP?", backEn: "Overlapping subproblems and optimal substructure.", backTe: "మళ్లీ వచ్చే ఉప-సమస్యలు మరియు Optimal substructure." },
      ],
    },
    teachingScript: "Don't fear DP! It is literally just plain recursion with a sticky note so you never solve the same question twice.",
  },
];
