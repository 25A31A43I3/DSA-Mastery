import type { DsaPattern } from "@/types/dsa";

export const PATTERNS_BATCH_5: DsaPattern[] = [
  {
    id: "pat-17",
    patternNumber: 17,
    slug: "bfs",
    title: "BFS (Breadth-First Search)",
    difficulty: "Intermediate",
    estimatedMinutes: 145,
    isComplete: true,
    definitionEn:
      "Breadth-First Search (BFS) explores a tree, grid, or graph **level by level** (distance 0, then 1, then 2, ...) using a FIFO **Queue**. Because closer nodes are always visited first, BFS guarantees the **shortest path** in unweighted graphs.",
    definitionTe:
      "BFS అంటే Queue ఉపయోగించి గ్రాఫ్, ట్రీ లేదా గ్రిడ్‌ను **లెవల్ బై లెవల్** (దూరం 0, 1, 2...) తిరగడం. బరువు లేని (unweighted) గ్రాఫ్‌లలో **అతి తక్కువ దూరం (shortest path)** కనుగొనడానికి BFS ఖచ్చితంగా పని చేస్తుంది!",
    coreIdea: "Expand like ripples on water — mark visited WHEN ENQUEUEING so every node enters the queue exactly once.",
    specialFeatures: {
      characteristics: ["Uses a FIFO `queue`.", "Processes exact distance layers cleanly via `int sz = q.size();`.", "Supports Multi-Source BFS (push all starting sources at distance 0)."],
      whatMakesItDifferent: "Unlike DFS (dives deep), BFS spreads evenly outward guaranteeing minimum edge/step distance on first visit.",
      strengths: ["Optimal shortest path on unweighted graphs & grids.", "Zero recursion stack overflow risk."],
      limitations: ["Higher peak memory on wide graphs/trees compared to DFS."],
    },
    uses: {
      realWorld: ["GPS unweighted hop routing", "Social network degrees of separation", "Web crawlers"],
      algorithmic: ["Level-order tree traversal", "Rotting Oranges (multi-source BFS)", "Shortest path in binary matrix", "Word Ladder"],
      scenarios: ["'Minimum steps / shortest time / level by level'."],
    },
    problemClues: {
      keywords: ["shortest path (unweighted)", "minimum steps / moves / minutes", "level order", "spread simultaneously", "nearest cell"],
      questionStructures: ["Find minimum number of moves from start to target, or propagate from multiple sources at once."],
    },
    whenToUse: {
      usefulConditions: ["Every move/edge has equal cost (1).", "Need minimum steps/distance or level-wise grouping."],
      notAppropriate: ["Weighted edges with different positive costs (use Dijkstra) or deep path enumeration (use DFS/backtracking)."],
      constraintHints: ["Graphs/grids up to V+E <= 10⁶ → O(V + E)."],
    },
    howToUse: {
      steps: [
        "Push start node(s) into `queue` and mark them **visited immediately**.",
        "While queue is not empty, capture `int sz = q.size();` for the current level.",
        "Process all `sz` nodes, pushing each unvisited valid neighbor and marking it visited right when pushing!",
        "Increment `level` / `steps` after finishing each level.",
      ],
      cppTemplate: `queue<int> q;
vector<bool> vis(n, false);
q.push(start); vis[start] = true;
int dist = 0;
while (!q.empty()) {
    int sz = q.size();
    while (sz--) {
        int u = q.front(); q.pop();
        if (u == target) return dist;
        for (int v : adj[u]) {
            if (!vis[v]) { vis[v] = true; q.push(v); }
        }
    }
    dist++;
}`,
      pointerMovementNote: "Marking `vis[v] = true` BEFORE `q.push(v)` prevents duplicate queue entries and TLE/MLE!",
      visualSteps: ["Level 0: [start]", "Level 1: neighbors of start", "Level 2: neighbors of level 1"],
    },
    comparisons: [
      {
        otherPattern: "DFS",
        whenThisIsBetter: "**Shortest path** in unweighted graphs/grids, level-order traversal, multi-source spreading.",
        whenOtherIsBetter: "Connected components, cycle detection, topological sort, path existence with smaller stack memory.",
        keyDifference: "BFS uses a Queue (wide waves); DFS uses a Stack/Recursion (deep dives).",
      },
    ],
    subtopics: [
      { slug: "queue-based-traversal", title: "Queue-Based Traversal", explanationEn: "FIFO order guarantees distance monotonicity in the queue.", explanationTe: "Queue లో ముందు దూరం 0, తర్వాత 1, తర్వాత 2 ఉన్న నోడ్స్ వస్తాయి.", codeExample: `queue<int> q; q.push(src); vis[src] = true;`, keyTakeaway: "Always pair push with mark-visited!" },
      { slug: "level-order-traversal", title: "Level-Order Traversal", explanationEn: "Snapshot `int sz = q.size();` to group nodes belonging to the exact same depth.", explanationTe: "`int sz = q.size();` తీసుకొని ఆ ఒక్క లెవల్‌లోని అన్ని నోడ్స్‌ను ఒకే గ్రూప్‌లో ప్రాసెస్ చేస్తాము.", codeExample: `for (int i = 0; i < sz; i++) { /* same level */ }`, keyTakeaway: "Works seamlessly for trees and graphs." },
      { slug: "shortest-path-unweighted", title: "Shortest Path in Unweighted Graphs", explanationEn: "The very first time BFS pops `target`, `dist` is guaranteed to be minimal!", explanationTe: "మొదటిసారి టార్గెట్ చేరుకున్న దూరమే ఖచ్చితంగా కనిష్ట దూరం.", codeExample: `if (u == target) return dist;`, keyTakeaway: "No need to keep searching once target is reached." },
      { slug: "multi-source-bfs", title: "Multi-Source BFS", explanationEn: "Push ALL starting sources (e.g., all rotten oranges, all 0-cells) into the queue simultaneously at `dist = 0`!", explanationTe: "అన్ని ప్రారంభ బిందువులను ఒకేసారి క్యూలో వేసి BFS నడిపితే ఏకకాలంలో వ్యాప్తి లెక్కించవచ్చు.", codeExample: `for (auto [r, c] : sources) { q.push({r, c}); vis[r][c] = true; }`, keyTakeaway: "Cuts O(S × V) down to a single O(V + E) pass!" },
      { slug: "grid-bfs", title: "Grid BFS", explanationEn: "Combine `queue<pair<int,int>>` with `dr[]`/`dc[]` direction vectors to walk 2D mazes.", explanationTe: "2D గ్రిడ్‌లో అతి తక్కువ అడుగుల మార్గం కోసం `queue<pair<int,int>>` + `dr/dc` వాడతాము.", codeExample: `int nr = r + dr[d], nc = c + dc[d];`, keyTakeaway: "Check bounds + obstacle + visited before pushing." },
      { slug: "visited-tracking", title: "Visited Tracking", explanationEn: "Without `visited`, cycles cause infinite loops! Mark visited at enqueue time (never dequeue time).", explanationTe: "సైకిల్స్‌లో ఇరుక్కోకుండా push చేసే ముందే `vis[v] = true` చేయండి.", codeExample: `if (!vis[v]) { vis[v] = true; q.push(v); }`, keyTakeaway: "Prevents exponentially duplicating shared neighbors." },
    ],
    easyExamples: [
      {
        title: "Shortest Hop Count Between Two Nodes",
        problemStatement: "Given an unweighted undirected graph with edges `(0-1, 0-2, 1-3, 2-4, 3-5, 4-5)`, find the minimum number of edges from node `0` to node `5`.",
        input: "n = 6, start = 0, target = 5",
        output: "3",
        explanation: "0 → 1 → 3 → 5 takes 3 edges (same as 0 → 2 → 4 → 5).",
        teluguExplanation: "లెవల్ 0: {0}, లెవల్ 1: {1,2}, లెవల్ 2: {3,4}, లెవల్ 3: {5} → 3 అడుగుల్లో చేరుకున్నాం!",
        approach: "Standard level-by-level BFS tracking `dist`.",
        cppCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n = 6;
    vector<vector<int>> adj = {{1,2},{0,3},{0,4},{1,5},{2,5},{3,4}};
    vector<bool> vis(n, false);
    queue<int> q;
    q.push(0); vis[0] = true;
    int dist = 0;
    while (!q.empty()) {
        int sz = q.size();
        while (sz--) {
            int u = q.front(); q.pop();
            if (u == 5) { cout << dist << "\\n"; return 0; }
            for (int v : adj[u]) {
                if (!vis[v]) { vis[v] = true; q.push(v); }
            }
        }
        dist++;
    }
    return 0;
}`,
        dryRunNarrative: ["Level 0: pop 0 → push 1,2", "Level 1: pop 1,2 → push 3,4", "Level 2: pop 3,4 → push 5", "Level 3: pop 5 == target → return 3!"],
        dryRunColumns: ["dist", "popped level", "pushed neighbors"],
        dryRunRows: [
          { step: 1, state: { dist: 0, "popped level": "0", "pushed neighbors": "1, 2" }, action: "dist→1" },
          { step: 2, state: { dist: 1, "popped level": "1, 2", "pushed neighbors": "3, 4" }, action: "dist→2" },
          { step: 3, state: { dist: 2, "popped level": "3, 4", "pushed neighbors": "5" }, action: "dist→3" },
          { step: 4, state: { dist: 3, "popped level": "5", "pushed neighbors": "-" }, action: "Found target!" },
        ],
        timeComplexity: "O(V + E).",
        spaceComplexity: "O(V).",
      },
      {
        title: "Minimum Steps in a Small 3×3 Open Grid",
        problemStatement: "Find minimum 4-directional moves from `(0,0)` to `(2,2)` in a `3×3` grid where `1` is a wall and `0` is open.",
        input: "[[0,0,0],[1,1,0],[0,0,0]]",
        output: "4",
        explanation: "(0,0)→(0,1)→(0,2)→(1,2)→(2,2) takes 4 steps.",
        teluguExplanation: "`(0,0)` నుండి 4 దిశలలో గోడ (`1`) లేని సెల్స్‌లోకి లెవల్ వారీగా వెళ్తే 4 అడుగుల్లో `(2,2)` వస్తుంది.",
        approach: "Grid BFS with `dr/dc` arrays marking visited cells in-place.",
        cppCode: `#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    vector<vector<int>> g = {{0,0,0},{1,1,0},{0,0,0}};
    int m = 3, n = 3, dr[4] = {-1,1,0,0}, dc[4] = {0,0,-1,1};
    queue<pair<int,int>> q;
    q.push({0, 0}); g[0][0] = 1;
    int steps = 0;
    while (!q.empty()) {
        int sz = q.size();
        while (sz--) {
            auto [r, c] = q.front(); q.pop();
            if (r == m - 1 && c == n - 1) { cout << steps << "\\n"; return 0; }
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nc >= 0 && nr < m && nc < n && g[nr][nc] == 0) {
                    g[nr][nc] = 1;
                    q.push({nr, nc});
                }
            }
        }
        steps++;
    }
    cout << -1 << "\\n";
    return 0;
}`,
        dryRunNarrative: ["step 0: (0,0)", "step 1: (0,1)", "step 2: (0,2)", "step 3: (1,2)", "step 4: (2,2) → DONE!"],
        dryRunColumns: ["steps", "cell popped", "next queued"],
        dryRunRows: [
          { step: 1, state: { steps: 0, "cell popped": "(0,0)", "next queued": "(0,1)" }, action: "Step right" },
          { step: 2, state: { steps: 1, "cell popped": "(0,1)", "next queued": "(0,2)" }, action: "Step right" },
          { step: 3, state: { steps: 2, "cell popped": "(0,2)", "next queued": "(1,2)" }, action: "Step down" },
          { step: 4, state: { steps: 3, "cell popped": "(1,2)", "next queued": "(2,2)" }, action: "Step down" },
          { step: 5, state: { steps: 4, "cell popped": "(2,2)", "next queued": "-" }, action: "Target reached!" },
        ],
        timeComplexity: "O(m * n).",
        spaceComplexity: "O(m * n).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(V + E) for adjacency-list graphs, O(m × n) for grids.",
      spaceSummary: "O(V) / O(m × n) for visited array and queue.",
      examples: [{ caseName: "Standard Graph BFS", time: "O(V + E)", space: "O(V)", reason: "Each vertex & edge checked once." }],
    },
    commonMistakes: [
      { mistake: "Marking `vis[u] = true` AFTER popping instead of when pushing.", fix: "Always mark `vis[v] = true` at enqueue time!" },
      { mistake: "Forgetting to increment `dist` once per level (`int sz = q.size()`).", fix: "Snapshot queue size before the inner level loop." },
    ],
    interviewTips: ["If a problem says 'minimum time to spread from ALL X simultaneously', immediately pitch **Multi-Source BFS**!"],
    quickRevision: {
      summary: "BFS = FIFO Queue + mark visited on push + `sz = q.size()` for level distances. Optimal shortest path in unweighted graphs.",
      summaryTe: "BFS = Queue + push చేసేటప్పుడే visited మార్క్ చేయండి. unweighted గ్రాఫ్‌లో shortest path గ్యారంటీ!",
      flashcards: [
        { front: "When should you mark a node visited in BFS?", backEn: "Immediately when pushing it into the queue — NOT when popping it!", backTe: "క్యూలో push చేసేటప్పుడే వెంటనే visited గా మార్క్ చేయాలి." },
      ],
    },
    teachingScript: "Imagine dropping a stone in a pond — BFS expands ring by ring. Because every ring has exact distance `d`, the very first time you touch your goal, you've found the shortest path!",
  },
  {
    id: "pat-18",
    patternNumber: 18,
    slug: "dfs",
    title: "DFS (Depth-First Search)",
    difficulty: "Intermediate",
    estimatedMinutes: 145,
    isComplete: true,
    definitionEn:
      "Depth-First Search (DFS) explores as far as possible along each branch before backtracking, implemented cleanly via **recursion** or an explicit **stack**.",
    definitionTe:
      "DFS అంటే ఒక దారిలో వీలైనంత లోతుగా వెళ్లి, చివరకు చేరాక వెనక్కి వచ్చి మిగతా కొమ్మలను అన్వేషించడం. దీనిని రికర్షన్ లేదా explicit Stack ద్వారా రాస్తాము.",
    coreIdea: "Dive deep down one path, mark visited immediately, and return seamlessly when a branch finishes.",
    specialFeatures: {
      characteristics: ["Uses call stack (recursion) or explicit `stack`.", "Natural fit for trees, connected components, cycles, and topological sort.", "O(h) memory on balanced trees."],
      whatMakesItDifferent: "Unlike BFS (layer by layer), DFS goes deep to leaves/dead-ends before inspecting sibling branches.",
      strengths: ["Very short, readable recursive code.", "Easy to track ancestor state (like cycle colors 0/1/2)."],
      limitations: ["Does NOT guarantee shortest path in unweighted graphs.", "Deep linear graphs can overflow recursion stack."],
    },
    uses: {
      realWorld: ["Maze solving", "Dependency resolution / build systems", "Garbage collection reachability"],
      algorithmic: ["Tree traversals (pre/in/post)", "Number of Islands / Connected Components", "Cycle detection", "Path Sum"],
      scenarios: ["Visit everything reachable, count components, inspect full root-to-leaf paths, detect cycles."],
    },
    problemClues: {
      keywords: ["connected components / islands", "all root-to-leaf paths", "depth / height / diameter", "detect cycle", "is reachable", "subtree"],
      questionStructures: ["Explore full trees/graphs or count isolated regions."],
    },
    whenToUse: {
      usefulConditions: ["Shortest path is NOT required.", "Trees (preorder/inorder/postorder).", "Connected components / flood fill."],
      notAppropriate: ["Shortest distance in unweighted graphs (use BFS)."],
      constraintHints: ["Switch to iterative stack if graph depth could exceed ~10⁵."],
    },
    howToUse: {
      steps: [
        "Base/guard check: return immediately if null, out-of-bounds, or already visited.",
        "Mark current node `visited` (or sink land cell `'1' → '0'`).",
        "Recurse over every neighbor / child (`left`, `right`, or `adj[u]`).",
        "Combine child return values (e.g., `1 + max(leftH, rightH)`).",
      ],
      cppTemplate: `void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v, adj, vis);
    }
}`,
      pointerMovementNote: "Call stack holds the exact path from start to current node `u`.",
      visualSteps: ["Visit u (mark visited)", "Dive into first unvisited neighbor v", "Backtrack to u after v finishes all its descendants"],
    },
    comparisons: [
      {
        otherPattern: "BFS",
        whenThisIsBetter: "Tree heights/subtrees, islands, cycle detection, topological order.",
        whenOtherIsBetter: "Shortest path / minimum steps.",
        keyDifference: "Deep recursion/stack vs wide queue.",
      },
    ],
    subtopics: [
      { slug: "recursive-dfs", title: "Recursive DFS", explanationEn: "Cleanest implementation using the system call stack.", explanationTe: "సిస్టమ్ కాల్ స్టాక్ ఉపయోగించి రాసే చాలా సులభమైన DFS.", codeExample: `void dfs(int u) { vis[u] = true; for (int v : adj[u]) if (!vis[v]) dfs(v); }`, keyTakeaway: "Watch stack overflow on 10⁵-node chains." },
      { slug: "iterative-dfs", title: "Iterative DFS", explanationEn: "Use `stack<int>` explicitly to eliminate stack overflow risk.", explanationTe: "`stack<int>` వాడితే చాలా లోతైన గ్రాఫ్‌లలో కూడా క్రాష్ కాదు.", codeExample: `stack<int> st; st.push(src); while (!st.empty()) { ... }`, keyTakeaway: "Safe for huge line-shaped graphs." },
      { slug: "graph-traversal", title: "Graph Traversal", explanationEn: "Loop `for (int i = 0; i < n; i++)` so disconnected components aren't missed!", explanationTe: "విడిపోయిన గ్రాఫ్ భాగాలను వదిలివేయకుండా అన్ని నోడ్స్‌పై లూప్ వేయండి.", codeExample: `for (int i = 0; i < n; i++) if (!vis[i]) { comps++; dfs(i); }`, keyTakeaway: "Crucial for disconnected graphs." },
      { slug: "tree-traversal", title: "Tree Traversal (Pre/In/Post)", explanationEn: "Pre: root→L→R; In: L→root→R (sorted in BST!); Post: L→R→root (height/delete).", explanationTe: "Pre, In, Post — root ఎప్పుడు ప్రాసెస్ చేస్తామనేదే ఈ మూడింటి తేడా!", codeExample: `// Inorder of BST yields sorted values!`, keyTakeaway: "Memorize which order fits each tree task." },
      { slug: "connected-components", title: "Connected Components", explanationEn: "Every time an outer loop starts a fresh DFS on an unvisited node, you discovered 1 new component!", explanationTe: "కొత్త unvisited నోడ్ దగ్గర DFS మొదలైన ప్రతిసారి ఒక కొత్త కంపోనెంట్ కనుగొన్నట్లు.", codeExample: `if (!vis[i]) { count++; dfs(i); }`, keyTakeaway: "Exact same logic powers Number of Islands!" },
      { slug: "cycle-detection", title: "Cycle Detection", explanationEn: "Undirected: seeing a visited neighbor `!= parent`. Directed: 3-color states (`0=unvisited, 1=visiting, 2=done`) — hitting `1` is a cycle!", explanationTe: "Undirected లో parent కాకుండా visited కనిపిస్తే సైకిల్; Directed లో `visiting` (1) కనిపిస్తే సైకిల్!", codeExample: `if (state[v] == 1) return true; // back-edge cycle!`, keyTakeaway: "Directed graphs require 3 states, NOT just bool visited!" },
      { slug: "grid-dfs", title: "Grid DFS", explanationEn: "4-way recursive walk over matrix cells checking bounds and cell state first.", explanationTe: "గ్రిడ్‌లో 4 దిశలలో లోతుగా తిరిగి ద్వీపాలు / ప్రాంతాలను లెక్కిస్తాము.", codeExample: `if (r<0 || c<0 || r>=m || c>=n || g[r][c]=='0') return;`, keyTakeaway: "Mark cell visited before recursing to neighbors." },
    ],
    easyExamples: [
      {
        title: "Count Connected Components in an Undirected Graph",
        problemStatement: "Given 6 nodes (`0..5`) and edges `(0-1, 1-2, 3-4)`, count how many disconnected groups exist.",
        input: "n = 6, edges = [(0,1),(1,2),(3,4)]",
        output: "3",
        explanation: "Components are `{0,1,2}`, `{3,4}`, and isolated `{5}` → 3 total.",
        teluguExplanation: "`0` నుండి DFS `{0,1,2}` ను పూర్తి చేస్తుంది; `3` నుండి `{3,4}`; `5` ఒంటరిగా `{5}` → మొత్తం `3`.",
        approach: "Loop `i = 0..n-1`; if `!vis[i]`, increment `components` and run DFS.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

void dfs(int u, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) if (!vis[v]) dfs(v, adj, vis);
}

int main() {
    int n = 6;
    vector<vector<int>> adj(n);
    vector<pair<int,int>> edges = {{0,1},{1,2},{3,4}};
    for (auto [u, v] : edges) { adj[u].push_back(v); adj[v].push_back(u); }

    vector<bool> vis(n, false);
    int components = 0;
    for (int i = 0; i < n; i++) {
        if (!vis[i]) { components++; dfs(i, adj, vis); }
    }
    cout << components << "\\n";
    return 0;
}`,
        dryRunNarrative: ["i=0 unvisited → comp=1, DFS visits 0,1,2", "i=1,2 already visited", "i=3 unvisited → comp=2, DFS visits 3,4", "i=4 already visited", "i=5 unvisited → comp=3, DFS visits 5"],
        dryRunColumns: ["i", "vis[i] before", "DFS visits", "components"],
        dryRunRows: [
          { step: 1, state: { i: 0, "vis[i] before": "false", "DFS visits": "{0,1,2}", components: 1 }, action: "New group" },
          { step: 2, state: { i: 3, "vis[i] before": "false", "DFS visits": "{3,4}", components: 2 }, action: "New group" },
          { step: 3, state: { i: 5, "vis[i] before": "false", "DFS visits": "{5}", components: 3 }, action: "Isolated node" },
        ],
        timeComplexity: "O(V + E).",
        spaceComplexity: "O(V).",
      },
      {
        title: "Measure Size of Connected Region in a Binary Grid",
        problemStatement: "Starting at `(0,0)`, compute the total number of connected `1` cells reachable via 4 directions.",
        input: "[[1,1,0],[0,1,0],[0,0,1]]",
        output: "3",
        explanation: "Connected from `(0,0)`: `(0,0)`, `(0,1)`, `(1,1)` → size 3. `(2,2)` is isolated.",
        teluguExplanation: "ప్రతి చెల్లుబాటు అయ్యే `1` సెల్‌ను `0` గా మార్చి `1 + నాలుగు దిశల DFS మొత్తం` రిటర్న్ చేస్తాము.",
        approach: "Return 0 if out-of-bounds or `0`; mark `0` and sum `1 +` 4 neighbor calls.",
        cppCode: `#include <iostream>
#include <vector>
using namespace std;

int dfsArea(vector<vector<int>>& g, int r, int c) {
    if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] == 0)
        return 0;
    g[r][c] = 0; // mark visited
    return 1 + dfsArea(g, r + 1, c) + dfsArea(g, r - 1, c)
             + dfsArea(g, r, c + 1) + dfsArea(g, r, c - 1);
}

int main() {
    vector<vector<int>> g = {{1,1,0},{0,1,0},{0,0,1}};
    cout << dfsArea(g, 0, 0) << "\\n";
    return 0;
}`,
        dryRunNarrative: ["(0,0)→mark 0, checks neighbors → goes (0,1)", "(0,1)→mark 0 → goes (1,1)", "(1,1)→mark 0, all neighbors 0 → returns 1", "(0,1) returns 1+1=2", "(0,0) returns 1+2=3"],
        dryRunColumns: ["cell", "action", "area returned"],
        dryRunRows: [
          { step: 1, state: { cell: "(1,1)", action: "Leaf 1", "area returned": 1 }, action: "No more 1s" },
          { step: 2, state: { cell: "(0,1)", action: "1 + 1", "area returned": 2 }, action: "Add down" },
          { step: 3, state: { cell: "(0,0)", action: "1 + 2", "area returned": 3 }, action: "Total = 3" },
        ],
        timeComplexity: "O(m * n).",
        spaceComplexity: "O(m * n) worst-case recursion stack.",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(V + E) for graphs, O(m × n) for grids.",
      spaceSummary: "O(V) visited + O(height/depth) call stack.",
      examples: [{ caseName: "Tree DFS", time: "O(n)", space: "O(h)", reason: "h = log n balanced, n skewed." }],
    },
    commonMistakes: [
      { mistake: "Using a simple `bool visited` for cycle detection in a **directed** graph.", fix: "Use 3 states: `0 = unvisited`, `1 = in current path`, `2 = finished`." },
      { mistake: "Only calling `dfs(0)` when the graph has disconnected components.", fix: "Loop over all nodes `0..n-1`." },
    ],
    interviewTips: ["Clearly distinguish Preorder, Inorder, and Postorder for tree problems before coding."],
    quickRevision: {
      summary: "DFS dives deep using recursion/stack. Great for trees, components, and directed cycles (3 colors!).",
      summaryTe: "లోతుగా వెళ్ళడానికి DFS వాడండి; ట్రీలు, ద్వీపాలు, కంపోనెంట్లకు ఇది అద్భుతం.",
      flashcards: [
        { front: "Why do directed graphs need 3 states for cycle detection?", backEn: "Seeing an already-finished node from another branch is NOT a cycle — only hitting an active ancestor (`state == 1`) is!", backTe: "పూర్తయిన నోడ్ మళ్లీ కనిపిస్తే అది సైకిల్ కాదు; ప్రస్తుత పాత్‌లోని (`state == 1`) నోడ్ కనిపిస్తేనే సైకిల్." },
      ],
    },
    teachingScript: "DFS is like walking a maze keeping one hand on the wall — keep diving forward until you hit a dead end, then step back and try the next turn!",
  },
  {
    id: "pat-19",
    patternNumber: 19,
    slug: "divide-and-conquer",
    title: "Divide and Conquer",
    difficulty: "Advanced",
    estimatedMinutes: 130,
    isComplete: true,
    definitionEn:
      "Divide and Conquer splits a problem into **independent** smaller subproblems, solves each recursively (**Conquer**), and merges their answers into the final solution (**Combine**).",
    definitionTe:
      "Divide and Conquer అంటే పెద్ద సమస్యను **స్వతంత్ర** చిన్న భాగాలుగా విడదీసి (**Divide**), ప్రతి భాగాన్ని విడిగా పరిష్కరించి (**Conquer**), చివరగా వాటి జవాబులను కలిపి (**Combine**) అసలు సమాధానం పొందడం.",
    coreIdea: "Split in half (often O(log n) levels) × O(n) combine work = blazing O(n log n)!",
    specialFeatures: {
      characteristics: ["Subproblems are **disjoint / non-overlapping** (unlike DP!).", "Classic recurrence: `T(n) = 2T(n/2) + O(n) → O(n log n)`.", "Highly parallelizable."],
      whatMakesItDifferent: "Unlike DP, subproblems never overlap so no memo table is needed!",
      strengths: ["Turns O(n²) sorts/counts into O(n log n).", "Clean recursive divide-merge structure."],
      limitations: ["Extra recursion stack / merge buffer space."],
    },
    uses: {
      realWorld: ["External big-data sorting", "Parallel MapReduce", "Fast Fourier Transform (FFT)"],
      algorithmic: ["Merge Sort", "Quick Sort", "Fast exponentiation `pow(x, n)`", "Construct Binary Tree from traversals"],
      scenarios: ["Halving problems, sorting, inversions count, balanced tree construction."],
    },
    problemClues: {
      keywords: ["sort in O(n log n)", "count inversions", "power x^n", "merge k sorted", "build balanced tree from sorted array"],
      questionStructures: ["Answer combines left half, right half, and cross-boundary interactions cleanly."],
    },
    whenToUse: {
      usefulConditions: ["Problem splits neatly into independent halves.", "Combining left + right takes O(1) or O(n)."],
      notAppropriate: ["Overlapping subproblems (use DP)."],
      constraintHints: ["T(n) = 2T(n/2) + O(n) handles n = 10⁵ easily!"],
    },
    howToUse: {
      steps: [
        "Base case: `if (lo >= hi)` return trivial answer.",
        "**Divide:** `int mid = lo + (hi - lo) / 2;`.",
        "**Conquer:** recursively solve `[lo..mid]` and `[mid+1..hi]`.",
        "**Combine:** merge both halves cleanly (don't forget cross-boundary cases!).",
      ],
      cppTemplate: `void mergeSort(vector<int>& a, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    mergeSort(a, lo, mid);        // Divide & Conquer left
    mergeSort(a, mid + 1, hi);    // Divide & Conquer right
    merge(a, lo, mid, hi);        // Combine
}`,
      pointerMovementNote: "Mid splits `[lo..hi]` evenly into `[lo..mid]` and `[mid+1..hi]`.",
      visualSteps: ["Split [8,3,5,2] → [8,3] | [5,2]", "Sort halves → [3,8] | [2,5]", "Merge → [2,3,5,8]"],
    },
    comparisons: [
      {
        otherPattern: "Dynamic Programming",
        whenThisIsBetter: "Subproblems are **independent** (no overlap) — Merge Sort, Quick Sort.",
        whenOtherIsBetter: "Subproblems **overlap heavily** (Fibonacci, Knapsack).",
        keyDifference: "D&C has disjoint halves; DP caches overlapping states.",
      },
    ],
    subtopics: [
      { slug: "divide", title: "Divide", explanationEn: "Split `[lo..hi]` around `mid` into smaller independent pieces.", explanationTe: "సమస్యను `mid` దగ్గర రెండు సమాన భాగాలుగా విడదీయడం.", codeExample: `int mid = lo + (hi - lo) / 2;`, keyTakeaway: "Balanced splits keep tree height O(log n)." },
      { slug: "conquer", title: "Conquer", explanationEn: "Solve each piece recursively down to the base case (`size <= 1`).", explanationTe: "చిన్న భాగాలను రికర్షన్ ద్వారా వేర్వేరుగా సాల్వ్ చేయడం.", codeExample: `auto left = solve(lo, mid); auto right = solve(mid + 1, hi);`, keyTakeaway: "Single-element arrays are trivially solved." },
      { slug: "combine", title: "Combine", explanationEn: "Merge both solved halves — often the cleverest part (e.g. counting inversions across halves!).", explanationTe: "రెండు సగం భాగాల జవాబులను కలిపి పూర్తి జవాబు తయారు చేయడం.", codeExample: `// Count cross-inversions while merging sorted halves!`, keyTakeaway: "Merge step takes O(n)." },
      { slug: "merge-sort-dc", title: "Merge Sort", explanationEn: "Guaranteed O(n log n), stable, O(n) temp buffer.", explanationTe: "ఎల్లప్పుడూ O(n log n) ఇచ్చే స్థిరమైన (stable) అల్గోరిథమ్.", codeExample: `while (i <= mid && j <= hi) tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);`, keyTakeaway: "Use `<=` during merge to maintain stability!" },
      { slug: "quick-sort-dc", title: "Quick Sort", explanationEn: "Partition first, then conquer left & right of pivot in place.", explanationTe: "ముందు pivot తో విభజించి తర్వాత రెండు వైపులా రికర్షన్ చేయడం.", codeExample: `// In-place partitioning around pivot`, keyTakeaway: "Randomized pivot avoids O(n²) worst case." },
      { slug: "recursive-decomposition", title: "Recursive Decomposition", explanationEn: "Shrink exponent `n` to `n/2` (Binary Exponentiation) for O(log n) math!", explanationTe: "`x^n` ను `(x^(n/2))^2` గా రాస్తే **O(log n)** లోనే వస్తుంది!", codeExample: `long long half = modPow(a, b / 2, mod);`, keyTakeaway: "Only call `solve(b/2)` ONCE and square it — calling it twice ruins O(log n)!" },
      { slug: "dc-complexity-analysis", title: "Complexity Analysis (Master Theorem)", explanationEn: "`T(n) = a*T(n/b) + f(n)` gives quick bounds: `2T(n/2)+n → O(n log n)`, `T(n/2)+1 → O(log n)`.", explanationTe: "మాస్టర్ సిద్ధాంతంతో రికర్షన్ సమయాన్ని వెంటనే చెప్పవచ్చు.", codeExample: `// T(n) = 2T(n/2) + O(n)  ==>  O(n log n)`, keyTakeaway: "Know the 3 common patterns: O(log n), O(n), O(n log n)." },
    ],
    easyExamples: [
      {
        title: "Fast Power `x^n` Using Divide and Conquer",
        problemStatement: "Compute `x^n` in O(log n) multiplications instead of O(n).",
        input: "x = 2, n = 10",
        output: "1024",
        explanation: "2^10 = (2^5)^2; 2^5 = 2 * (2^2)^2; 2^2 = (2^1)^2.",
        teluguExplanation: "`half = power(x, n / 2)` ఒక్కసారే లెక్కించి `half * half` చేస్తే 10 గుణకారాలకు బదులు 4 లోనే `1024` వస్తుంది!",
        approach: "Recurse `half = power(x, n/2)`; return `half*half` if `n` even else `x*half*half`.",
        cppCode: `#include <iostream>
using namespace std;

long long fastPow(long long x, int n) {
    if (n == 0) return 1;
    long long half = fastPow(x, n / 2);
    if (n % 2 == 0) return half * half;
    return x * half * half;
}

int main() {
    cout << fastPow(2, 10) << "\\n";
    return 0;
}`,
        dryRunNarrative: ["fastPow(2,1) = 2", "fastPow(2,2) = 2*2 = 4", "fastPow(2,5) = 2*4*4 = 32", "fastPow(2,10) = 32*32 = 1024"],
        dryRunColumns: ["n", "n/2", "half", "even?", "result"],
        dryRunRows: [
          { step: 1, state: { n: 1, "n/2": 0, half: 1, "even?": "No", result: 2 }, action: "2*1*1" },
          { step: 2, state: { n: 2, "n/2": 1, half: 2, "even?": "Yes", result: 4 }, action: "2*2" },
          { step: 3, state: { n: 5, "n/2": 2, half: 4, "even?": "No", result: 32 }, action: "2*4*4" },
          { step: 4, state: { n: 10, "n/2": 5, half: 32, "even?": "Yes", result: 1024 }, action: "32*32" },
        ],
        timeComplexity: "O(log n).",
        spaceComplexity: "O(log n) stack.",
      },
      {
        title: "Find Maximum Element Using Divide and Conquer",
        problemStatement: "Find the maximum in `[4, 12, 7, 19, 3, 15]` by splitting recursively in half.",
        input: "arr = [4, 12, 7, 19, 3, 15]",
        output: "19",
        explanation: "Left half max = 12, right half max = 19 → `max(12, 19) = 19`.",
        teluguExplanation: "array ను రెండు సగాలుగా విభజించి, ఎడమ గరిష్టం & కుడి గరిష్టంలో పెద్దదాన్ని తీసుకుంటాము.",
        approach: "Base case `lo == hi → arr[lo]`. Return `max(dcMax(lo, mid), dcMax(mid+1, hi))`.",
        cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int dcMax(const vector<int>& a, int lo, int hi) {
    if (lo == hi) return a[lo];
    int mid = lo + (hi - lo) / 2;
    return max(dcMax(a, lo, mid), dcMax(a, mid + 1, hi));
}

int main() {
    vector<int> a = {4, 12, 7, 19, 3, 15};
    cout << dcMax(a, 0, (int)a.size() - 1) << "\\n";
    return 0;
}`,
        dryRunNarrative: ["Split [4,12,7] | [19,3,15]", "Left max = max(max(4,12), 7) = 12", "Right max = max(max(19,3), 15) = 19", "Final = max(12, 19) = 19"],
        dryRunColumns: ["range", "leftMax", "rightMax", "returned"],
        dryRunRows: [
          { step: 1, state: { range: "[0..2]", leftMax: 12, rightMax: 7, returned: 12 }, action: "Left half" },
          { step: 2, state: { range: "[3..5]", leftMax: 19, rightMax: 15, returned: 19 }, action: "Right half" },
          { step: 3, state: { range: "[0..5]", leftMax: 12, rightMax: 19, returned: 19 }, action: "Combine" },
        ],
        timeComplexity: "O(n) (every element visited once).",
        spaceComplexity: "O(log n) recursion depth.",
      },
    ],
    complexityAnalysis: {
      timeSummary: "Commonly O(n log n) (`2T(n/2) + n`) or O(log n) (`T(n/2) + 1`).",
      spaceSummary: "O(log n) stack (+ O(n) buffer for Merge Sort).",
      examples: [{ caseName: "Merge Sort", time: "O(n log n)", space: "O(n)", reason: "log n levels × O(n) merge." }],
    },
    commonMistakes: [
      { mistake: "Calling `fastPow(x, n/2) * fastPow(x, n/2)` twice!", fix: "Store `half` in a variable first — otherwise O(log n) degrades back to O(n)!" },
    ],
    interviewTips: ["Remember: Merge Sort gives O(n log n) worst-case guaranteed AND solves inversion-counting questions cleanly."],
    quickRevision: {
      summary: "Divide into disjoint halves → Conquer recursively → Combine cleanly. Never call the same half twice!",
      summaryTe: "విభజించు → సాల్వ్ చేయి → కలుపు! ఒకే సగాన్ని రెండుసార్లు కాల్ చేయకుండా వేరియబుల్‌లో సేవ్ చేయండి.",
      flashcards: [
        { front: "Difference between Divide & Conquer and DP?", backEn: "D&C solves **independent** subproblems; DP solves **overlapping** subproblems via caching.", backTe: "D&C లో ఉప-సమస్యలు వేర్వేరుగా ఉంటాయి; DP లో మళ్లీ మళ్లీ వస్తాయి." },
      ],
    },
    teachingScript: "Divide and Conquer is pure teamwork: split the workload in half, let each half solve itself, and focus your brain on merging the two answers!",
  },
  {
    id: "pat-20",
    patternNumber: 20,
    slug: "bit-manipulation",
    title: "Bit Manipulation",
    difficulty: "Intermediate",
    estimatedMinutes: 130,
    isComplete: true,
    definitionEn:
      "Bit Manipulation operates directly on the binary (0s and 1s) representation of integers using bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`) to achieve ultra-fast O(1) operations and O(1)-space tricks.",
    definitionTe:
      "Bit Manipulation అంటే సంఖ్యల బైనరీ (0లు మరియు 1లు) రూపంపై నేరుగా ఆపరేటర్స్ (`&`, `|`, `^`, `~`, `<<`, `>>`) వాడి అత్యంత వేగంగా మరియు **O(1)** మెమొరీతో సమస్యలు సాల్వ్ చేయడం!",
    coreIdea: "Master the 5 magic bit identities — especially `x ^ x = 0`, `x & (x - 1)` (clears lowest set bit), and `1 << k` (bitmask).",
    specialFeatures: {
      characteristics: ["Single CPU-cycle instructions — blazing fast.", "Represents subsets of size <= 20 as a single integer bitmask!", "Often eliminates hash sets (O(1) space)."],
      whatMakesItDifferent: "Works directly on individual bits inside numbers instead of containers or loops.",
      strengths: ["O(1) space for unique-element XOR tricks.", "Compact subset DP / bitmask states."],
      limitations: ["Watch signed integer shift UB — prefer `1LL << k` for bits >= 31!"],
    },
    uses: {
      realWorld: ["Permissions flags (read/write/exec)", "Networking IP subnet masks", "Compression & cryptography"],
      algorithmic: ["Single Number (`x ^ x = 0`)", "Power of Two (`n & (n - 1) == 0`)", "Subset bitmasks", "Counting set bits"],
      scenarios: ["'Every element appears twice except one', 'O(1) extra space', 'subsets n <= 20', 'bits/binary'."],
    },
    problemClues: {
      keywords: ["appears twice except one", "single number", "power of two", "count 1 bits / hamming", "XOR", "bitmask", "O(1) space"],
      questionStructures: ["Binary representations or paired duplicates cancelling out."],
    },
    whenToUse: {
      usefulConditions: ["Duplicate cancellation (`XOR`).", "Testing/toggling flags or powers of 2.", "Representing small sets (`n <= 20`)."],
      notAppropriate: ["When readability suffers for zero benefit on normal arithmetic."],
      constraintHints: ["Watch operator precedence: ALWAYS wrap bitwise ops in parentheses! E.g. `(n & 1) == 0`."],
    },
    howToUse: {
      steps: [
        "Write out small numbers (e.g., `5 = 0101`, `3 = 0011`) in binary on paper.",
        "Apply the exact identity: check `(n >> k) & 1`, set `n | (1 << k)`, clear `n & ~(1 << k)`, toggle `n ^ (1 << k)`.",
        "Use `n &= (n - 1)` to strip the lowest set `1` bit per loop iteration (Brian Kernighan's trick!).",
      ],
      cppTemplate: `// Brian Kernighan's Algorithm: count set bits in O(number of 1s)
int countSetBits(int n) {
    int cnt = 0;
    while (n > 0) {
        n &= (n - 1); // clears rightmost 1-bit
        cnt++;
    }
    return cnt;
}`,
      pointerMovementNote: "Bit index `k = 0` is the rightmost (least significant) bit.",
      visualSteps: ["n = 12 (1100)", "n & (n-1) = 1100 & 1011 = 1000 (cnt=1)", "n & (n-1) = 1000 & 0111 = 0000 (cnt=2 → stop)"],
    },
    comparisons: [
      {
        otherPattern: "Hashing",
        whenThisIsBetter: "Exact duplicate cancellation (`XOR`) in **O(1) space**!",
        whenOtherIsBetter: "Arbitrary frequencies (e.g., appear 3, 5, 7 times) or strings.",
        keyDifference: "Bitwise XOR uses 1 integer; Hashing uses O(n) table.",
      },
    ],
    subtopics: [
      { slug: "binary-representation", title: "Binary Representation", explanationEn: "Every integer is a sum of powers of 2 (e.g. `13 = 8+4+1 = 1101₂`).", explanationTe: "ప్రతి సంఖ్య 2 యొక్క ఘాతాల మొత్తంగా (`13 = 8+4+1 = 1101`) ఉంటుంది.", codeExample: `// 13 in binary: bit 3(8) + bit 2(4) + bit 0(1)`, keyTakeaway: "Bit 0 is `1` iff the number is odd." },
      { slug: "and-or-xor-not", title: "AND, OR, XOR, NOT", explanationEn: "`&` both 1; `|` either 1; `^` different 1 (**`a^a=0, a^0=a`**!); `~` flips all bits.", explanationTe: "`&` (రెండూ 1), `|` (ఏదైనా 1), `^` (వేర్వేరు అయితే 1 — **`a^a=0`**!).", codeExample: `int single = 0; for (int x : a) single ^= x;`, keyTakeaway: "XOR is commutative and associative!" },
      { slug: "left-and-right-shifts", title: "Left and Right Shifts", explanationEn: "`x << k` multiplies by `2^k`; `x >> k` divides non-negative `x` by `2^k`.", explanationTe: "`x << 1` అంటే ×2, `x >> 1` అంటే ÷2!", codeExample: `int doubled = x << 1, halved = x >> 1;`, keyTakeaway: "Use `1LL << k` to avoid 32-bit overflow when `k >= 31`." },
      { slug: "set-a-bit", title: "Set a Bit", explanationEn: "Turn bit `k` ON (to 1): `n | (1 << k)`.", explanationTe: "`k`-వ బిట్‌ను 1 గా మార్చడానికి `n | (1 << k)`.", codeExample: `n |= (1 << k);`, keyTakeaway: "Leaves all other bits untouched." },
      { slug: "clear-a-bit", title: "Clear a Bit", explanationEn: "Turn bit `k` OFF (to 0): `n & ~(1 << k)`.", explanationTe: "`k`-వ బిట్‌ను 0 గా మార్చడానికి `n & ~(1 << k)`.", codeExample: `n &= ~(1 << k);`, keyTakeaway: "Creates mask with 0 only at bit `k`." },
      { slug: "toggle-a-bit", title: "Toggle a Bit", explanationEn: "Flip bit `k` (0→1 or 1→0): `n ^ (1 << k)`.", explanationTe: "`k`-వ బిట్‌ను తిప్పడానికి (0↔1) `n ^ (1 << k)`.", codeExample: `n ^= (1 << k);`, keyTakeaway: "Toggling twice restores the original value." },
      { slug: "check-a-bit", title: "Check a Bit", explanationEn: "Test if bit `k` is 1: `((n >> k) & 1) == 1`.", explanationTe: "`k`-వ బిట్ 1 ఉందో లేదో చూడటానికి `(n >> k) & 1`.", codeExample: `bool isSet = ((n >> k) & 1) != 0;`, keyTakeaway: "Always use parentheses around `&`!" },
      { slug: "bit-masks", title: "Bit Masks", explanationEn: "Enumerate all `2ⁿ` subsets of a small array using `for (int mask = 0; mask < (1 << n); mask++)`.", explanationTe: "`mask` లోని ప్రతి `1` బిట్ ఆ ఎలిమెంట్‌ను ఎంచుకున్నట్లు చూపిస్తుంది.", codeExample: `for (int mask = 0; mask < (1 << n); mask++)\n    for (int i = 0; i < n; i++) if (mask & (1 << i)) pick(i);`, keyTakeaway: "Replaces recursion cleanly for small `n <= 20`." },
      { slug: "counting-set-bits", title: "Counting Set Bits", explanationEn: "Use `n &= (n - 1)` loop OR C++ built-in `__builtin_popcount(n)`!", explanationTe: "`__builtin_popcount(n)` ఒక్క లైన్‌లో 1 బిట్ల సంఖ్య ఇస్తుంది!", codeExample: `int bits = __builtin_popcount(13); // 3`, keyTakeaway: "For `long long`, use `__builtin_popcountll(x)`." },
      { slug: "xor-based-problems", title: "XOR-Based Problems", explanationEn: "Pairs cancel to 0 (`a ^ a == 0`), leaving the lone unmatched number or missing number.", explanationTe: "జతలు అన్నీ `a ^ a = 0` తో క్యాన్సిల్ అయి ఒంటరి సంఖ్య మాత్రమే మిగులుతుంది!", codeExample: `int missing = n; for (int i = 0; i < n; i++) missing ^= i ^ a[i];`, keyTakeaway: "O(n) time, O(1) space!" },
    ],
    easyExamples: [
      {
        title: "Check If Number Is a Power of Two (O(1))",
        problemStatement: "Given integer `n`, check if `n` is a power of two (`1, 2, 4, 8, ...`) using bitwise math.",
        input: "n = 16 and n = 12",
        output: "true, false",
        explanation: "A positive power of two has EXACTLY ONE set bit, so `n & (n - 1) == 0`!",
        teluguExplanation: "2 యొక్క ఘాతం బైనరీలో ఒక్క `1` బిట్ మాత్రమే ఉంటుంది. కాబట్టి `n > 0 && (n & (n - 1)) == 0` అయితే అది తప్పక power of 2!",
        approach: "Return `n > 0 && (n & (n - 1)) == 0`.",
        cppCode: `#include <iostream>
using namespace std;

bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}

int main() {
    cout << isPowerOfTwo(16) << " " << isPowerOfTwo(12) << "\\n";
    return 0;
}`,
        dryRunNarrative: ["16 = 10000₂, 15 = 01111₂ → 10000 & 01111 = 0 → true!", "12 = 1100₂, 11 = 1011₂ → 1100 & 1011 = 1000 ≠ 0 → false!"],
        dryRunColumns: ["n", "binary(n)", "binary(n-1)", "n & (n-1)", "power of 2?"],
        dryRunRows: [
          { step: 1, state: { n: 16, "binary(n)": "10000", "binary(n-1)": "01111", "n & (n-1)": 0, "power of 2?": "true" }, action: "Single 1-bit" },
          { step: 2, state: { n: 12, "binary(n)": "1100", "binary(n-1)": "1011", "n & (n-1)": 8, "power of 2?": "false" }, action: "Two 1-bits" },
        ],
        timeComplexity: "O(1).",
        spaceComplexity: "O(1).",
      },
      {
        title: "Count Bit Flips Needed to Convert A to B",
        problemStatement: "Given two non-negative integers `a` and `b`, count how many bit positions differ between them.",
        input: "a = 10 (1010), b = 7 (0111)",
        output: "3",
        explanation: "10 ^ 7 = 1101₂ (13), which has 3 set bits!",
        teluguExplanation: "`a ^ b` చేస్తే ఏ బిట్ స్థానాలు మారాయో అక్కడ మాత్రమే `1` వస్తుంది. వాటి సంఖ్యే జవాబు!",
        approach: "Compute `diff = a ^ b`, then count set bits in `diff` with Brian Kernighan's loop.",
        cppCode: `#include <iostream>
using namespace std;

int main() {
    int a = 10, b = 7;
    int diff = a ^ b, flips = 0;
    while (diff > 0) {
        diff &= (diff - 1);
        flips++;
    }
    cout << flips << "\\n";
    return 0;
}`,
        dryRunNarrative: ["diff = 1010 ^ 0111 = 1101 (13)", "Loop 1: 1101 & 1100 = 1100 → flips=1", "Loop 2: 1100 & 1011 = 1000 → flips=2", "Loop 3: 1000 & 0111 = 0000 → flips=3"],
        dryRunColumns: ["step", "diff (bin)", "diff & (diff-1)", "flips"],
        dryRunRows: [
          { step: 1, state: { step: 1, "diff (bin)": "1101", "diff & (diff-1)": "1100", flips: 1 }, action: "Cleared bit 0" },
          { step: 2, state: { step: 2, "diff (bin)": "1100", "diff & (diff-1)": "1000", flips: 2 }, action: "Cleared bit 2" },
          { step: 3, state: { step: 3, "diff (bin)": "1000", "diff & (diff-1)": "0000", flips: 3 }, action: "Cleared bit 3" },
        ],
        timeComplexity: "O(number of differing bits) <= O(32) = O(1).",
        spaceComplexity: "O(1).",
      },
    ],
    complexityAnalysis: {
      timeSummary: "O(1) per bitwise operation; O(number of set bits) for `n &= (n - 1)`.",
      spaceSummary: "O(1).",
      examples: [{ caseName: "XOR single number", time: "O(n)", space: "O(1)", reason: "Cancels pairs in one register." }],
    },
    commonMistakes: [
      { mistake: "Forgetting parentheses around `&`, `|`, `^`! In C++, `==` binds tighter than `&`!", fix: "Always write `((n & 1) == 0)`, NOT `(n & 1 == 0)`!" },
      { mistake: "Shifting signed `1 << 31` causes UB/overflow.", fix: "Use `1LL << k` or `1U << k`." },
    ],
    interviewTips: ["Memorize `n & (n - 1)` (clears rightmost 1-bit) and `a ^ a = 0` — they cover 80% of bit manipulation interview questions!"],
    quickRevision: {
      summary: "`a^a=0`, `n&(n-1)` clears lowest set bit, `(n>>k)&1` checks bit k. Always wrap bitwise ops in parentheses!",
      summaryTe: "`a^a=0`, `n&(n-1)` చివరి 1-బిట్‌ను తీస్తుంది. C++ లో ఎప్పుడూ బ్రాకెట్లు `(n & 1) == 0` వాడండి!",
      flashcards: [
        { front: "Why does `if (n & 1 == 0)` fail in C++?", backEn: "`==` has HIGHER precedence than `&`, so C++ parses it as `n & (1 == 0)` = `n & 0` = always false!", backTe: "`==` ప్రాధాన్యత `&` కంటే ఎక్కువ కాబట్టి ఎప్పుడూ బ్రాకెట్లు వాడాలి." },
      ],
    },
    teachingScript: "Don't memorize dozens of bit tricks — just write numbers in binary and remember `a^a=0` and `n&(n-1)`. Everything else falls right into place!",
  },
];
