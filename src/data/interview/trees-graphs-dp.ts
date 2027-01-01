import type { InterviewQuestion } from "@/types/dsa";

type Q = InterviewQuestion;

const mk = (
  id: string,
  topic: string,
  category: Q["category"],
  difficulty: Q["difficulty"],
  question: string,
  answerEn: string,
  answerTe: string,
  relatedPatternSlug?: string,
  followUp?: string
): Q => ({
  id,
  topic,
  category,
  difficulty,
  question,
  answerEn,
  answerTe,
  followUp,
  relatedPatternSlug,
  sourceType: "General Interview Practice",
});

export const TREES_GRAPHS_DP_QUESTIONS: Q[] = [
  // ================= TREES (14) =================
  mk(
    "tr-1",
    "Trees",
    "Conceptual",
    "Easy",
    "Name the 4 main binary tree traversals and their visit orders.",
    "**Preorder:** Root → Left → Right. **Inorder:** Left → Root → Right. **Postorder:** Left → Right → Root. **Level-order (BFS):** Depth by depth using a queue.",
    "Pre (Root-L-R), In (L-Root-R), Post (L-R-Root), మరియు Level-order (Queue తో లెవల్ వారీగా).",
    "dfs"
  ),
  mk(
    "tr-2",
    "Trees",
    "Conceptual",
    "Easy",
    "What special property does the Inorder traversal of a Binary Search Tree (BST) have?",
    "It always visits node values in **sorted ascending order**. Any violation (`prev >= curr`) immediately proves the tree is NOT a valid BST.",
    "BST లో Inorder traversal చేస్తే విలువలు ఎల్లప్పుడూ **సార్ట్ చేసిన క్రమంలో** వస్తాయి.",
    "dfs"
  ),
  mk(
    "tr-3",
    "Trees",
    "Coding Challenge",
    "Easy",
    "How do you compute the height (maximum depth) of a binary tree?",
    "Recursively: `if (!root) return 0; return 1 + max(height(root->left), height(root->right));`. Time O(n), space O(h).",
    "`1 + max(leftHeight, rightHeight)` అనే రికర్షన్‌తో O(n) సమయంలో ఎత్తు కనుగొనవచ్చు.",
    "recursion"
  ),
  mk(
    "tr-4",
    "Trees",
    "Pattern Identification",
    "Easy",
    "Why is BFS better than DFS for finding the **minimum depth** of a binary tree?",
    "BFS visits nodes level by level and stops at the very first leaf encountered, avoiding deep unnecessary branches that DFS must fully explore.",
    "BFS మొదటి leaf కనిపించగానే ఆపేస్తుంది కాబట్టి కనిష్ట లోతు వేగంగా వస్తుంది.",
    "bfs"
  ),
  mk(
    "tr-5",
    "Trees",
    "Coding Challenge",
    "Easy",
    "How do you check whether two binary trees are identical?",
    "Return true if both are null; false if only one is null or values differ; otherwise recurse `isSame(p->left, q->left) && isSame(p->right, q->right)`.",
    "రెండూ null అయితే true; విలువలు లేదా ఆకారం తేడా ఉంటే false; లేకపోతే ఎడమ/కుడి భాగాలను పోల్చండి.",
    "dfs"
  ),
  mk(
    "tr-6",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How do you validate a Binary Search Tree without falling into the local-child trap?",
    "Do NOT just check `left->val < root->val < right->val`! Pass strict `(minBound, maxBound)` range limits down recursively (using `LONG_MIN`/`LONG_MAX` to avoid `INT_MIN`/`INT_MAX` bugs).",
    "ప్రతి నోడ్‌కు కేవలం తల్లిదండ్రులతోనే కాదు, పూర్తి `(minBound, maxBound)` రేంజ్ పాస్ చేసి చెక్ చేయాలి.",
    "dfs"
  ),
  mk(
    "tr-7",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How do you compute the Diameter of a Binary Tree in O(n) time?",
    "Inside a single postorder DFS returning subtree height `h`, update a global `diameter = max(diameter, leftH + rightH)` at every node. Avoid recomputing heights separately (which causes O(n²)).",
    "ప్రతి నోడ్ వద్ద ఎత్తు లెక్కిస్తూనే `diameter = max(diameter, leftH + rightH)` అప్‌డేట్ చేస్తే O(n) లో వస్తుంది.",
    "dfs"
  ),
  mk(
    "tr-8",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How do you find the Lowest Common Ancestor (LCA) in a general binary tree?",
    "If `!root || root == p || root == q`, return `root`. Recurse on left and right. If both return non-null, `root` is the LCA; otherwise return the non-null side.",
    "ఎడమ మరియు కుడి సబ్‌ట్రీల నుండి రెండూ non-null వస్తే ప్రస్తుత `root` నే LCA అవుతుంది.",
    "dfs"
  ),
  mk(
    "tr-9",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How is finding LCA simpler in a BST than in a general binary tree?",
    "Start at `root`: if both `p` and `q` are smaller, go left; if both are larger, go right; otherwise the split node is the LCA — **O(h)** time and **O(1)** space iteratively!",
    "రెండూ చిన్నవైతే ఎడమకు, రెండూ పెద్దవైతే కుడికి వెళ్లండి; విడిపోయే నోడే LCA (O(h)).",
    "binary-search"
  ),
  mk(
    "tr-10",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How do you reconstruct a binary tree from Preorder and Inorder traversals?",
    "First element of preorder is the root. Find its index in inorder (using a prebuilt hash map for O(1) lookup) to split left and right subtrees, then recurse via Divide & Conquer.",
    "Preorder మొదటి విలువ root అవుతుంది. Inorder లో దాని స్థానం చూసి ఎడమ, కుడి సబ్‌ట్రీలను విభజించి నిర్మిస్తాము.",
    "divide-and-conquer"
  ),
  mk(
    "tr-11",
    "Trees",
    "Coding Challenge",
    "Medium",
    "How do you produce the Right Side View of a binary tree?",
    "Run level-order BFS and record the **last** node popped in each level (`i == sz - 1`), OR DFS visiting `right` before `left` and recording the first node seen at each depth.",
    "BFS లో ప్రతి లెవల్ చివరి నోడ్‌ను సేవ్ చేస్తే కుడి వైపు నుండి కనిపించే ట్రీ వ్యూ వస్తుంది.",
    "bfs"
  ),
  mk(
    "tr-12",
    "Trees",
    "Coding Challenge",
    "Hard",
    "Explain Binary Tree Maximum Path Sum.",
    "Postorder DFS returns max single-branch gain `max(0, max(left, right)) + node->val`. Meanwhile update global answer with `leftGain + node->val + rightGain` (path turning through this node).",
    "ప్రతి నోడ్ వద్ద `leftGain + val + rightGain` తో గ్లోబల్ మాక్స్ అప్‌డేట్ చేసి, పైకి ఒక వైపు గరిష్టాన్ని మాత్రమే పంపండి.",
    "dfs"
  ),
  mk(
    "tr-13",
    "Trees",
    "Conceptual",
    "Medium",
    "What is the difference between a Balanced Binary Tree and a Skewed Tree?",
    "In a balanced tree (like AVL / Red-Black), height is **O(log n)**, keeping search/insert fast. A skewed tree acts like a linked list with height **O(n)**, degrading operations to linear time.",
    "Balanced ట్రీ ఎత్తు O(log n) (వేగం). Skewed ట్రీ Linked List లా మారి ఎత్తు O(n) అవుతుంది.",
    "dfs"
  ),
  mk(
    "tr-14",
    "Trees",
    "Conceptual",
    "Hard",
    "What is a Trie (Prefix Tree) and when should you use it over a hash set?",
    "A Trie stores strings character-by-character along tree edges. Insert/search/prefix queries run in **O(L)** (word length) and support autocomplete / prefix counting efficiently where hash sets fall short.",
    "అక్షరాల వారీగా స్ట్రింగ్స్‌ను ట్రీలో దాస్తుంది; autocomplete మరియు prefix సెర్చ్‌లకు చాలా ఉత్తమం."
  ),

  // ================= GRAPHS (14) =================
  mk(
    "gr-q1",
    "Graphs",
    "Conceptual",
    "Easy",
    "Compare Adjacency Matrix and Adjacency List graph representations.",
    "Adjacency Matrix uses **O(V²)** space with O(1) edge lookup (best for dense graphs). Adjacency List uses **O(V + E)** space and iterates neighbors fast (best for sparse graphs in interviews).",
    "Matrix కు O(V²) మెమొరీ పడుతుంది. చాలా వరకు తక్కువ అంచులు ఉన్న గ్రాఫ్‌లకు Adjacency List (**O(V + E)**) ఉత్తమం.",
    "dfs"
  ),
  mk(
    "gr-q2",
    "Graphs",
    "Conceptual",
    "Easy",
    "In BFS, why must you mark a neighbor visited WHEN PUSHING into the queue instead of when popping?",
    "Marking on pop lets the same neighbor be pushed multiple times by different parents on the same layer, blowing up queue memory and runtime (TLE/MLE).",
    "Pop చేసేటప్పుడు మార్క్ చేస్తే ఒకే నోడ్ క్యూలో అనేకసార్లు చేరి TLE/MLE వస్తుంది; push చేసేటప్పుడే మార్క్ చేయాలి.",
    "bfs"
  ),
  mk(
    "gr-q3",
    "Graphs",
    "Coding Challenge",
    "Easy",
    "How do you count Connected Components in an undirected graph?",
    "Loop over every vertex `0..n-1`. Whenever `!vis[i]`, increment `components` and run DFS or BFS to mark all reachable vertices.",
    "ప్రతి నోడ్‌పై లూప్ వేసి, `!vis[i]` కనిపించిన ప్రతిసారీ కౌంట్ పెంచి DFS/BFS నడపండి.",
    "dfs"
  ),
  mk(
    "gr-q4",
    "Graphs",
    "Pattern Identification",
    "Medium",
    "What is Multi-Source BFS and give a classic example?",
    "Push ALL starting source nodes into the queue simultaneously at `dist = 0` before starting BFS. Classic example: **Rotting Oranges** (minimum minutes for rot to spread across the grid).",
    "అన్ని ప్రారంభ బిందువులను ఒకేసారి క్యూలో వేసి BFS నడపడాన్ని Multi-Source BFS అంటారు (ఉదా: Rotting Oranges).",
    "bfs"
  ),
  mk(
    "gr-q5",
    "Graphs",
    "Conceptual",
    "Medium",
    "How do you detect a cycle in an undirected graph using DFS?",
    "Pass `(node, parent)` to DFS. If you encounter an already-visited neighbor `v != parent`, a cycle exists.",
    "DFS లో `parent` కాకుండా ఇప్పటికే visited అయిన నోడ్ కనిపిస్తే సైకిల్ ఉన్నట్లే.",
    "dfs"
  ),
  mk(
    "gr-q6",
    "Graphs",
    "Conceptual",
    "Medium",
    "Why does cycle detection in a **directed** graph require 3 states instead of a boolean visited array?",
    "Reaching an already-finished node from a different valid branch is NOT a cycle. You need `0 = unvisited`, `1 = visiting (on current stack)`, `2 = done`. Hitting state `1` indicates a cycle.",
    "పూర్తయిన నోడ్ మళ్లీ కనిపిస్తే అది సైకిల్ కాదు; ప్రస్తుత పాత్‌లోని (`visiting`) నోడ్ కనిపిస్తేనే directed cycle.",
    "dfs"
  ),
  mk(
    "gr-q7",
    "Graphs",
    "Conceptual",
    "Medium",
    "What is Topological Sorting and when does it exist?",
    "A linear ordering of vertices where every directed edge `u → v` places `u` before `v`. It exists **if and only if** the graph is a DAG (Directed Acyclic Graph).",
    "ప్రతి `u → v` అంచులో `u` ముందు ఉండే క్రమాన్ని Topological Sort అంటారు. ఇది సైకిల్ లేని Directed Graph (DAG) లోనే సాధ్యం."
  ),
  mk(
    "gr-q8",
    "Graphs",
    "Coding Challenge",
    "Medium",
    "Explain Kahn's Algorithm for Topological Sort (and cycle detection).",
    "Compute `indegree` for all nodes, push all `indegree == 0` nodes into a queue. Repeatedly pop `u`, append to order, decrement neighbors' indegrees, and push any hitting 0. If `order.size() < V`, a cycle exists!",
    "`indegree == 0` నోడ్స్‌ను క్యూలో వేసి తీసేస్తూ ఆర్డర్ నిర్మిస్తాము. చివరకు అన్ని నోడ్స్ రాకపోతే సైకిల్ ఉంది.",
    "bfs"
  ),
  mk(
    "gr-q9",
    "Graphs",
    "Conceptual",
    "Medium",
    "When does Dijkstra's shortest-path algorithm fail?",
    "Dijkstra fails on graphs with **negative edge weights** because its greedy assumption (the popped minimum-distance vertex is finalized) can be violated by a later negative edge.",
    "నెగటివ్ బరువులు (negative weights) ఉన్న గ్రాఫ్‌లలో Dijkstra పనిచేయదు (Bellman-Ford వాడాలి)."
  ),
  mk(
    "gr-q10",
    "Graphs",
    "Conceptual",
    "Medium",
    "How do you check whether a graph is Bipartite?",
    "Try 2-coloring the graph using BFS or DFS (assigning opposite colors `0`/`1` to neighbors). If any edge connects two vertices of the same color, the graph is NOT bipartite (has an odd-length cycle).",
    "పక్కపక్క నోడ్స్‌కు వేర్వేరు రంగులు (0/1) వేయండి; ఒకే రంగు ఉన్న అంచు వస్తే అది Bipartite కాదు.",
    "bfs"
  ),
  mk(
    "gr-q11",
    "Graphs",
    "Conceptual",
    "Hard",
    "What is Disjoint Set Union (Union-Find) and what makes it nearly O(1)?",
    "DSU tracks dynamic connected components via `find(x)` and `unite(a, b)`. Combining **Path Compression** with **Union by Rank/Size** yields **O(α(n))** amortized time per operation (practically constant).",
    "Path Compression + Union by Rank వాడితే DSU దాదాపు O(1) లో కంపోనెంట్స్‌ను కలుపుతుంది."
  ),
  mk(
    "gr-q12",
    "Graphs",
    "Conceptual",
    "Hard",
    "Compare Kruskal's and Prim's Minimum Spanning Tree (MST) algorithms.",
    "**Kruskal's** sorts all edges by weight and greedily adds edges that don't form a cycle using DSU — great for sparse graphs. **Prim's** grows the tree from one vertex with a min-heap — great for dense graphs.",
    "Kruskal అంచులను సార్ట్ చేసి DSU వాడుతుంది. Prim ఒక నోడ్ నుండి min-heap తో ట్రీని పెంచుతుంది."
  ),
  mk(
    "gr-q13",
    "Graphs",
    "Conceptual",
    "Hard",
    "What is Bellman-Ford used for that Dijkstra cannot handle?",
    "Bellman-Ford handles **negative edge weights** by relaxing all edges `V - 1` times in **O(V * E)**, and detects negative-weight cycles on the `V`-th relaxation pass.",
    "నెగటివ్ అంచులు ఉన్న గ్రాఫ్‌లలో shortest path మరియు negative cycle గుర్తించడానికి Bellman-Ford వాడతాము."
  ),
  mk(
    "gr-q14",
    "Graphs",
    "Coding Challenge",
    "Hard",
    "How do you solve Word Ladder (shortest 1-letter transformation)?",
    "Model words as graph nodes and run **BFS** from `beginWord`. At each word, try replacing each character `'a'..'z'` and enqueue valid unvisited dictionary words. First time hitting `endWord` gives shortest length.",
    "ప్రతి అక్షరాన్ని `'a'..'z'` తో మార్చుతూ BFS నడిపితే `endWord` చేరే కనిష్ట దశలు వస్తాయి.",
    "bfs"
  ),

  // ================= RECURSION & BACKTRACKING (12) =================
  mk(
    "rc-q1",
    "Recursion",
    "Conceptual",
    "Easy",
    "What are the two essential parts of every valid recursive function?",
    "1) **Base case** (stops recursion on smallest input). 2) **Recursive case** (calls itself with a strictly smaller input approaching the base case).",
    "1) **Base case** (ఆపే షరతు), 2) **Recursive case** (చిన్న ఇన్‌పుట్‌తో తనకు తానే పిలుచుకోవడం).",
    "recursion"
  ),
  mk(
    "rc-q2",
    "Recursion",
    "Complexity",
    "Easy",
    "What determines the auxiliary space complexity of a recursive function?",
    "The **maximum call stack depth** multiplied by per-frame local memory — NOT the total number of calls!",
    "కాల్ స్టాక్ యొక్క **గరిష్ట లోతు (max depth)** స్పేస్ కాంప్లెక్సిటీని నిర్ణయిస్తుంది.",
    "recursion"
  ),
  mk(
    "rc-q3",
    "Recursion",
    "Conceptual",
    "Easy",
    "What causes a Stack Overflow error in C++ recursion?",
    "Missing/unreachable base case OR recursion depth exceeding the OS call-stack limit (commonly ~10⁵ nested calls on default stacks).",
    "బేస్ కేసు లేకపోయినా లేదా రికర్షన్ లోతు OS స్టాక్ పరిమితిని దాటినా Stack Overflow వస్తుంది.",
    "recursion"
  ),
  mk(
    "rc-q4",
    "Recursion",
    "Conceptual",
    "Easy",
    "Why must you pass `vector<int>&` (by reference) instead of `vector<int>` inside recursion?",
    "Passing by value copies the entire vector on every recursive frame, turning O(n) memory into O(n²) and causing TLE/MLE. Passing by reference `&` or `const &` costs O(1).",
    "Value ద్వారా ప్యాస్ చేస్తే ప్రతి కాల్‌లో పూర్తి vector కాపీ అయి TLE/MLE వస్తుంది; `&` వాడితే O(1).",
    "recursion"
  ),
  mk(
    "rc-q5",
    "Recursion",
    "Conceptual",
    "Medium",
    "What is Tail Recursion and why can compilers optimize it?",
    "When the recursive call is the very last action in the function (no pending operations on return), compilers can reuse the same stack frame (Tail Call Optimization), achieving O(1) space.",
    "రికర్సివ్ కాల్ చివరి స్టేట్‌మెంట్ అయితే దానిని Tail Recursion అంటారు — దీనిని సులభంగా లూప్‌గా మార్చవచ్చు.",
    "recursion"
  ),
  mk(
    "rc-q6",
    "Recursion",
    "Conceptual",
    "Medium",
    "What is the golden 3-step template of Backtracking?",
    "**Choose** (append candidate / mark used) → **Explore** (recurse) → **Unchoose** (pop candidate / unmark used) so sibling branches see clean state.",
    "**Choose** (ఎంచుకో) → **Explore** (అన్వేషించు) → **Unchoose** (వెనక్కి తీసుకో).",
    "backtracking"
  ),
  mk(
    "rc-q7",
    "Recursion",
    "Coding Challenge",
    "Medium",
    "How do you avoid duplicate subsets when the input array contains duplicate values?",
    "Sort the array first, then inside the backtracking loop skip duplicates at the same decision level with `if (i > start && nums[i] == nums[i - 1]) continue;`.",
    "ముందు సార్ట్ చేసి, ఒకే లెవల్‌లో డూప్లికేట్ వస్తే `if (i > start && nums[i] == nums[i-1]) continue;` చేయండి.",
    "backtracking"
  ),
  mk(
    "rc-q8",
    "Recursion",
    "Coding Challenge",
    "Medium",
    "In Combination Sum, why do you pass `i` instead of `i + 1` on unlimited reuse?",
    "Passing `i` lets the same element be chosen again while still forbidding earlier elements `< i`, preventing duplicate permutations like `[2,3]` and `[3,2]`.",
    "`i` పంపడం వల్ల అదే సంఖ్యను మళ్లీ వాడవచ్చు, కానీ వెనక సంఖ్యలు రాకుండా డూప్లికేట్ క్రమాలు తప్పుతాయి.",
    "backtracking"
  ),
  mk(
    "rc-q9",
    "Recursion",
    "Conceptual",
    "Medium",
    "What is Pruning in Backtracking and give an example?",
    "Stopping a branch early as soon as it cannot possibly lead to a valid solution — e.g., `if (remainingSum < 0) return;` in Combination Sum or column/diagonal conflict checks in N-Queens.",
    "సమాధానం రాని కొమ్మను మధ్యలోనే ఆపేయడాన్ని pruning అంటారు (ఉదా: `sum > target` అయితే return).",
    "backtracking"
  ),
  mk(
    "rc-q10",
    "Recursion",
    "Coding Challenge",
    "Hard",
    "How do you check N-Queens diagonal conflicts in O(1) time?",
    "Cells on the same main diagonal share `row - col` (offset by `+ n`), and cells on the same anti-diagonal share `row + col`. Track conflicts with three boolean arrays (`cols`, `diag1`, `diag2`).",
    "`row - col` మరియు `row + col` విలువలతో boolean arrays వాడి డయాగనల్ ఘర్షణను O(1) లో చెక్ చేస్తాము.",
    "backtracking"
  ),
  mk(
    "rc-q11",
    "Recursion",
    "Complexity",
    "Medium",
    "What is the time complexity of generating all permutations of `n` distinct elements?",
    "**O(n * n!)** — there are `n!` unique permutations and copying each length-`n` permutation into the result takes O(n).",
    "`n!` అమరికలు ఉంటాయి, ప్రతిదాన్ని కాపీ చేయడానికి O(n) పడుతుంది కాబట్టి మొత్తం **O(n * n!)**.",
    "backtracking"
  ),
  mk(
    "rc-q12",
    "Recursion",
    "Pattern Identification",
    "Medium",
    "When should you pick Backtracking over Dynamic Programming?",
    "When the problem asks you to **return every actual valid solution** (all subsets, all permutations, valid boards). If it only asks for a count or optimal value with overlapping states, pick DP.",
    "అన్ని సాధ్యమైన జవాబులను లిస్ట్ చేయమంటే Backtracking; కేవలం కౌంట్/గరిష్టం అడిగితే DP వాడాలి.",
    "backtracking"
  ),

  // ================= DYNAMIC PROGRAMMING (12) =================
  mk(
    "dp-q1",
    "Dynamic Programming",
    "Conceptual",
    "Easy",
    "What are the two mandatory properties for a problem to be solved with Dynamic Programming?",
    "1) **Overlapping Subproblems** (same states get recomputed repeatedly). 2) **Optimal Substructure** (optimal solution builds from optimal solutions of smaller subproblems).",
    "1) **Overlapping Subproblems**, 2) **Optimal Substructure**.",
    "dynamic-programming"
  ),
  mk(
    "dp-q2",
    "Dynamic Programming",
    "Conceptual",
    "Easy",
    "Compare Memoization (Top-Down) and Tabulation (Bottom-Up).",
    "**Memoization** starts from the goal with recursion and caches results in `memo[]` (easier to write, uses call stack). **Tabulation** fills `dp[]` iteratively from base cases (no recursion stack, faster in C++).",
    "Memoization = రికర్షన్ + మెమొరీ. Tabulation = బేస్ కేసు నుండి `for` లూప్‌లో టేబుల్ నింపడం.",
    "dynamic-programming"
  ),
  mk(
    "dp-q3",
    "Dynamic Programming",
    "Coding Challenge",
    "Easy",
    "Why is initializing `memo[]` to `0` risky in top-down DP?",
    "If `0` is a legitimate answer for a subproblem, you can't tell 'computed as 0' apart from 'not yet computed' — causing exponential recomputation. Use `-1` or a separate `visited` flag.",
    "`0` అనేది సరైన జవాబు కూడా కావచ్చు కాబట్టి, లెక్కించని స్థితిని సూచించడానికి `-1` వాడాలి.",
    "dynamic-programming"
  ),
  mk(
    "dp-q4",
    "Dynamic Programming",
    "Coding Challenge",
    "Easy",
    "Explain Climbing Stairs as a 1D DP problem.",
    "`dp[i] = dp[i-1] + dp[i-2]` with `dp[0] = 1, dp[1] = 1` (you arrive at step `i` either from `i-1` or `i-2`). Optimize to O(1) space with two rolling variables.",
    "మెట్టు `i` కు `i-1` లేదా `i-2` నుండి రావచ్చు, కాబట్టి `dp[i] = dp[i-1] + dp[i-2]`.",
    "dynamic-programming"
  ),
  mk(
    "dp-q5",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "What is the difference between 0/1 Knapsack and Unbounded Knapsack?",
    "In **0/1 Knapsack**, each item can be taken at most **once** (transition uses previous row `i - 1`, or loops capacity backwards in 1D). In **Unbounded Knapsack**, items have unlimited supply (stay on row `i`, or loop forward in 1D).",
    "0/1 లో ప్రతి వస్తువును ఒక్కసారే వాడతాము (1D లో వెనక్కి లూప్). Unbounded లో ఎన్నిసార్లైనా వాడవచ్చు (ముందుకు లూప్).",
    "dynamic-programming"
  ),
  mk(
    "dp-q6",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "Write the state transition for Coin Change (minimum coins to reach amount `S`).",
    "`dp[a] = min(dp[a], 1 + dp[a - coin])` for every `coin <= a`. Initialize `dp[0] = 0` and all others to `INF` (`amount + 1`). Return `-1` if `dp[amount] > amount`.",
    "`dp[a] = min(dp[a], 1 + dp[a - coin])` — `dp[0] = 0`, మిగతా వాటికి `amount + 1` పెట్టండి.",
    "dynamic-programming"
  ),
  mk(
    "dp-q7",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "Explain the 2D DP recurrence for Longest Common Subsequence (LCS).",
    "If `a[i-1] == b[j-1]`, `dp[i][j] = 1 + dp[i-1][j-1]`. Otherwise `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`. Time O(m*n), space reducible to O(min(m, n)).",
    "అక్షరాలు సమానమైతే `1 + dp[i-1][j-1]`; వేరైతే `max(dp[i-1][j], dp[i][j-1])`.",
    "dynamic-programming"
  ),
  mk(
    "dp-q8",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "How do you solve Longest Increasing Subsequence (LIS) in O(n log n)?",
    "Maintain a `tails` array where `tails[k]` is the smallest ending value of an increasing subsequence of length `k + 1`. For each `x`, find `lower_bound(tails, x)` and replace it (or push if largest). Final `tails.size()` is the LIS length.",
    "`tails` array లో `lower_bound` తో అప్‌డేట్ చేస్తే O(n log n) లో LIS పొడవు వస్తుంది.",
    "binary-search"
  ),
  mk(
    "dp-q9",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "How do you optimize 2D Grid DP (`dp[r][c]`) memory from O(m * n) to O(n)?",
    "Since row `r` only reads from row `r - 1` (above) and the current row (left), keep only a single 1D vector `dp[c]` updated left-to-right: `dp[c] += dp[c - 1]` (or `min`).",
    "ప్రస్తుత వరుసకు పై వరుస మాత్రమే అవసరం కాబట్టి ఒకే 1D vector వాడి స్పేస్‌ను O(n) చేయవచ్చు.",
    "dynamic-programming"
  ),
  mk(
    "dp-q10",
    "Dynamic Programming",
    "Coding Challenge",
    "Hard",
    "State the 3 edit operations inside the Edit Distance (Levenshtein) DP transition.",
    "If chars differ: `dp[i][j] = 1 + min({ dp[i-1][j] (delete), dp[i][j-1] (insert), dp[i-1][j-1] (replace) })`. If chars match: `dp[i][j] = dp[i-1][j-1]`.",
    "అక్షరాలు వేరైతే delete (`dp[i-1][j]`), insert (`dp[i][j-1]`), replace (`dp[i-1][j-1]`) లలో కనిష్టాన్ని తీసుకోండి.",
    "dynamic-programming"
  ),
  mk(
    "dp-q11",
    "Dynamic Programming",
    "Conceptual",
    "Hard",
    "What is Bitmask DP and what input constraint suggests it?",
    "When `n <= 20`, a subset of visited/chosen items fits inside a single integer bitmask `0 .. (1 << n) - 1`. State `dp[mask][last]` solves problems like Traveling Salesman (TSP) in O(n² * 2ⁿ).",
    "`n <= 20` ఉన్నప్పుడు సబ్‌సెట్‌ను ఒక integer bitmask గా వాడి చేసే DP (ఉదా: TSP).",
    "bit-manipulation"
  ),
  mk(
    "dp-q12",
    "Dynamic Programming",
    "Coding Challenge",
    "Medium",
    "How does Partition Equal Subset Sum reduce to 0/1 Knapsack?",
    "If total sum is odd, return `false`. Otherwise check if any subset sums to `target = total / 2` using a 1D boolean DP array iterating `s` backwards from `target` down to `num`.",
    "మొత్తం బేసి అయితే `false`. సరి అయితే `total / 2` మొత్తానికి సబ్‌సెట్ ఉందా అని 0/1 Knapsack తో చెక్ చేస్తాము.",
    "dynamic-programming"
  ),
];
