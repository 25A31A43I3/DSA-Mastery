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

export const CORE_DS_QUESTIONS: Q[] = [
  // ================= ARRAYS (13) =================
  mk(
    "arr-1",
    "Arrays",
    "Conceptual",
    "Easy",
    "Why is random access in an array O(1) time?",
    "Arrays store elements of identical size contiguously in memory. The address of `arr[i]` is calculated directly as `base_address + i * sizeof(element)` in a single arithmetic operation.",
    "Array లో డేటా వరుసగా మెమొరీలో ఉంటుంది కాబట్టి `base + i * size` సూత్రంతో O(1) లో నేరుగా యాక్సెస్ చేయవచ్చు.",
    "array-traversal"
  ),
  mk(
    "arr-2",
    "Arrays",
    "Conceptual",
    "Easy",
    "What is the difference between a static C++ array and `std::vector`?",
    "A static array has a fixed compile-time size and usually lives on the stack. `std::vector` allocates memory dynamically on the heap, resizes automatically when capacity fills, tracks `.size()`, and supports STL algorithms cleanly.",
    "Static array సైజు ఫిక్స్‌గా ఉంటుంది. `std::vector` అవసరాన్ని బట్టి సైజును పెంచుకుంటుంది మరియు heap మెమొరీ వాడుతుంది.",
    "array-traversal"
  ),
  mk(
    "arr-3",
    "Arrays",
    "Complexity",
    "Easy",
    "What is the amortized time complexity of `std::vector::push_back`, and why?",
    "Amortized O(1). Most appends place the element in unused capacity in O(1). When full, the vector doubles its capacity and copies `n` elements in O(n). Spreading that copy cost over the previous `n` appends averages out to O(1) per push.",
    "`vector` నిండినప్పుడు సామర్థ్యాన్ని రెట్టింపు చేస్తుంది. ఈ కాపీ ఖర్చును ముందు చేసిన `n` push లపై విభజిస్తే సగటున O(1) పడుతుంది.",
    "array-traversal"
  ),
  mk(
    "arr-4",
    "Arrays",
    "Coding Challenge",
    "Easy",
    "How do you find the second largest distinct element in an array in a single pass?",
    "Maintain `first = INT_MIN` and `second = INT_MIN`. For each `x`: if `x > first`, shift `second = first; first = x;`; else if `x > second && x != first`, update `second = x;`. Time O(n), space O(1).",
    "`first`, `second` వేరియబుల్స్ ఉంచి, `x > first` అయితే పాత `first` ను `second` లోకి మార్చండి. ఒకే లూప్‌లో O(n) తో వస్తుంది.",
    "array-traversal"
  ),
  mk(
    "arr-5",
    "Arrays",
    "Coding Challenge",
    "Medium",
    "Explain Kadane's Algorithm for Maximum Subarray Sum.",
    "Track `currSum` (best subarray ending at `i`) and `maxSum`. At each element: `currSum = max(nums[i], currSum + nums[i])` and `maxSum = max(maxSum, currSum)`. Handles all-negative arrays cleanly when initialized to `nums[0]`.",
    "ప్రతి ఇండెక్స్ వద్ద కొత్తగా మొదలవ్వాలా లేక పాత మొత్తంలో కలపాలా అని `max(nums[i], currSum + nums[i])` తో నిర్ణయిస్తాము.",
    "dynamic-programming"
  ),
  mk(
    "arr-6",
    "Arrays",
    "Pattern Identification",
    "Medium",
    "How do you rotate an array right by `k` steps in O(n) time and O(1) extra space?",
    "Normalize `k %= n`. Reverse the entire array `[0..n-1]`, reverse the first `k` elements `[0..k-1]`, then reverse the remaining `[k..n-1]`. Each element moves at most twice.",
    "ముందు మొత్తం array ని reverse చేయండి, తర్వాత మొదటి `k` ఎలిమెంట్లను, ఆపై మిగిలిన వాటిని reverse చేయండి.",
    "two-pointers"
  ),
  mk(
    "arr-7",
    "Arrays",
    "Coding Challenge",
    "Medium",
    "How do you compute Product of Array Except Self without using division?",
    "Build prefix products in the output array during a left-to-right pass (`out[i]` = product of elements before `i`), then sweep right-to-left multiplying by a running `suffix` product. Time O(n), extra space O(1).",
    "ఎడమ నుండి కుడికి prefix గుణకారం, కుడి నుండి ఎడమకు suffix గుణకారం చేస్తే division లేకుండా O(n) లో వస్తుంది.",
    "prefix-sum"
  ),
  mk(
    "arr-8",
    "Arrays",
    "Pattern Identification",
    "Medium",
    "Explain the Dutch National Flag algorithm for sorting 0s, 1s, and 2s.",
    "Keep three pointers `low`, `mid`, `high`. If `a[mid] == 0`, swap with `low++` and advance `mid++`. If `1`, just `mid++`. If `2`, swap with `high--` (do NOT advance `mid` yet because the swapped value is unchecked!). Time O(n), space O(1).",
    "0 లను ముందు (`low`), 2 లను చివరకు (`high`) పంపుతూ `mid` తో ఒకే pass లో 0, 1, 2 లను సార్ట్ చేస్తాము.",
    "two-pointers"
  ),
  mk(
    "arr-9",
    "Arrays",
    "Conceptual",
    "Medium",
    "Explain Boyer-Moore Majority Voting Algorithm.",
    "Maintain a `candidate` and `count`. When `count == 0`, pick current element as candidate. Increment `count` on match, decrement otherwise. Non-majority elements cancel out in pairs, leaving the true `> n/2` majority element in O(n) time and O(1) space.",
    "వేర్వేరు ఎలిమెంట్లు జతలుగా క్యాన్సిల్ అవుతాయి; చివరకు `n/2` కంటే ఎక్కువ సార్లు వచ్చిన సంఖ్య మిగులుతుంది.",
    "array-traversal",
    "What if a majority element is not guaranteed to exist? Run a second verification pass."
  ),
  mk(
    "arr-10",
    "Arrays",
    "Coding Challenge",
    "Hard",
    "How do you find the First Missing Positive integer in O(n) time and O(1) space?",
    "Use cyclic placement: place every value `x` in `[1..n]` at its home index `x - 1` via swapping. Then scan left-to-right; the first index where `nums[i] != i + 1` gives the missing positive (otherwise `n + 1`).",
    "`[1..n]` లో ఉన్న ప్రతి సంఖ్యను దాని సరైన స్థానం `x - 1` వద్దకు swap చేసి, మొదటి సరిపోని స్థానాన్ని తిరిగి ఇస్తాము.",
    "array-traversal"
  ),
  mk(
    "arr-11",
    "Arrays",
    "Pattern Identification",
    "Easy",
    "When should you use a Prefix Sum array instead of recalculating subarray sums?",
    "Whenever the array is static and you need to answer multiple range-sum queries `[l..r]`, or check exact subarray sums with negative numbers (combined with a hash map). Query time drops from O(n) to O(1).",
    "ఒకే array పై చాలా range-sum queries అడిగితే లేదా నెగటివ్ సంఖ్యలు ఉన్న exact sum కావాలంటే Prefix Sum వాడాలి.",
    "prefix-sum"
  ),
  mk(
    "arr-12",
    "Arrays",
    "Follow-up",
    "Medium",
    "What is a Difference Array and when is it useful?",
    "It stores deltas `diff[l] += val` and `diff[r+1] -= val` to apply each range update in O(1). A single prefix sum pass at the end reconstructs the updated array in O(Q + n) instead of O(Q * n).",
    "అనేక range updates ని O(1) లో వేసి చివర ఒక్క prefix sum pass తో పూర్తి ఫలితాన్ని O(Q + n) లో పొందవచ్చు.",
    "prefix-sum"
  ),
  mk(
    "arr-13",
    "Arrays",
    "Coding Challenge",
    "Hard",
    "How does the O(1)-space Two Pointer solution for Trapping Rain Water work?",
    "Keep `left`/`right` pointers plus `leftMax`/`rightMax`. Always advance the side with the smaller max height, because water trapped at that index is bounded strictly by its own max (`min(leftMax, rightMax) - height`).",
    "తక్కువ గరిష్ట ఎత్తు ఉన్న వైపు పాయింటర్ జరుపుతూ ఆ స్థానంలో నిలిచే నీటిని O(1) మెమొరీలో లెక్కిస్తాము.",
    "two-pointers"
  ),

  // ================= STRINGS (13) =================
  mk(
    "str-1",
    "Strings",
    "Conceptual",
    "Easy",
    "How is `std::string` different from a C-style `char[]` string?",
    "C-style strings rely on a manual null terminator `'\\0'` and fixed buffers prone to overflow. `std::string` manages its own memory, stores length in O(1), supports concatenation/comparison operators, and avoids buffer overflows.",
    "`char[]` కు `'\\0'` అవసరం మరియు పరిమాణం ఫిక్స్. `std::string` ఆటోమేటిక్‌గా మెమొరీ మరియు పొడవును నిర్వహిస్తుంది."
  ),
  mk(
    "str-2",
    "Strings",
    "Complexity",
    "Easy",
    "Why is `s = s + ch` inside a loop slower than `s += ch` in C++?",
    "`s = s + ch` allocates and copies a brand-new string on every iteration → **O(n²)** total time. `s += ch` (or `s.push_back(ch)`) mutates in-place with amortized **O(1)** append → **O(n)** total.",
    "లూప్ లోపల `s = s + ch` ప్రతిసారి కొత్త కాపీ చేసి O(n²) చేస్తుంది; `s += ch` లేదా `push_back` O(n) లో పని చేస్తుంది."
  ),
  mk(
    "str-3",
    "Strings",
    "Coding Challenge",
    "Easy",
    "How do you check whether two strings are anagrams in O(n) time and O(1) extra space?",
    "If lengths differ return false. For lowercase English letters, use a fixed `int freq[26] = {0}`: increment for `s[i] - 'a'` and decrement for `t[i] - 'a'`. All entries must end at 0.",
    "`freq[26]` array లో మొదటి స్ట్రింగ్ అక్షరాలను `+1`, రెండవ స్ట్రింగ్ అక్షరాలను `-1` చేస్తే అన్నీ `0` ఉంటేనే అవి anagrams.",
    "hashing"
  ),
  mk(
    "str-4",
    "Strings",
    "Coding Challenge",
    "Easy",
    "What does the second parameter of `std::string::substr(pos, len)` represent?",
    "It is the **length** (number of characters to extract), NOT the ending index! For example, `string(\"abcdef\").substr(2, 3)` returns `\"cde\"`."
    ,
    "`substr(pos, len)` లో రెండవ విలువ చివరి ఇండెక్స్ కాదు — తీసుకోవాల్సిన **అక్షరాల సంఖ్య (length)**!"
  ),
  mk(
    "str-5",
    "Strings",
    "Coding Challenge",
    "Easy",
    "How do you check if a string is a valid palindrome in O(1) extra space?",
    "Place `l = 0` and `r = n - 1`, skip non-alphanumeric characters if specified, compare `tolower(s[l])` vs `tolower(s[r])`, and move inward until `l >= r`.",
    "`l` మరియు `r` చివర్ల నుండి లోపలికి వెళ్తూ అక్షరాలు సమానంగా ఉన్నాయో లేదో O(1) స్పేస్‌లో చెక్ చేస్తాము.",
    "two-pointers"
  ),
  mk(
    "str-6",
    "Strings",
    "Pattern Identification",
    "Medium",
    "How do you find the Longest Substring Without Repeating Characters in O(n)?",
    "Use a variable-size Sliding Window with a hash map/array storing each character's last seen index. When a duplicate falls inside `[left..right]`, jump `left = max(left, lastSeen[c] + 1)` and update best length `right - left + 1`.",
    "Sliding Window తో ప్రతి అక్షరం చివరి స్థానాన్ని దాచుకుని, డూప్లికేట్ రాగానే `left` ను దాని తర్వాత స్థానానికి జరుపుతాము.",
    "sliding-window"
  ),
  mk(
    "str-7",
    "Strings",
    "Coding Challenge",
    "Medium",
    "How do you group anagrams efficiently from a list of `n` strings of max length `k`?",
    "Map each string to a canonical key in an `unordered_map<string, vector<string>>`. Using a 26-count signature string runs in O(n * k), faster than sorting each word in O(n * k log k).",
    "ప్రతి పదానికి సార్ట్ చేసిన కీ లేదా 26-అక్షరాల ఫ్రీక్వెన్సీ కీ తయారు చేసి `unordered_map` లో గ్రూప్ చేస్తాము.",
    "hashing"
  ),
  mk(
    "str-8",
    "Strings",
    "Coding Challenge",
    "Medium",
    "How do you find the Longest Palindromic Substring without O(n³) brute force?",
    "Expand around every possible center: `n` odd centers `(i, i)` and `n-1` even centers `(i, i+1)`. Expand outward while `s[l] == s[r]`. Total time O(n²), space O(1).",
    "ప్రతి అక్షరాన్ని (మరియు జతను) మధ్య బిందువుగా తీసుకుని రెండు వైపులా విస్తరిస్తూ అతిపెద్ద పాలీండ్రోమ్ కనుగొంటాము.",
    "two-pointers"
  ),
  mk(
    "str-9",
    "Strings",
    "Conceptual",
    "Medium",
    "What is the difference between a substring and a subsequence?",
    "A **substring** must be contiguous characters (e.g., `\"abc\"` in `\"xabcy\"`). A **subsequence** preserves relative order but may skip characters (e.g., `\"acy\"` in `\"xabcy\"`).",
    "**Substring** వరుసగా ఉండాలి. **Subsequence** క్రమం పాటిస్తే చాలు, మధ్యలో అక్షరాలు వదిలేయవచ్చు."
  ),
  mk(
    "str-10",
    "Strings",
    "Conceptual",
    "Hard",
    "Explain the core idea of the KMP (Knuth-Morris-Pratt) string matching algorithm.",
    "KMP precomputes an LPS (Longest Proper Prefix which is also Suffix) array for the pattern in O(m). On mismatch, it shifts the pattern using LPS instead of backing up in the text, guaranteeing **O(n + m)** worst-case matching.",
    "LPS array వాడి టెక్స్ట్ లో వెనక్కి వెళ్లకుండా ప్యాటర్న్‌ను ముందుకు జరిపి **O(n + m)** లో మ్యాచ్ చేస్తాము."
  ),
  mk(
    "str-11",
    "Strings",
    "Coding Challenge",
    "Hard",
    "How does Minimum Window Substring run in O(n + m) time?",
    "Use a variable-size Sliding Window tracking required character counts and `formed` distinct characters satisfied. Expand `right` until `formed == required`, then shrink `left` greedily to record the shortest valid window.",
    "అవసరమైన అక్షరాలు అన్నీ వచ్చే వరకు `right` పెంచి, తర్వాత `left` తగ్గిస్తూ అతిచిన్న విండో కనుగొంటాము.",
    "sliding-window"
  ),
  mk(
    "str-12",
    "Strings",
    "Conceptual",
    "Hard",
    "What is a Rolling Hash (Rabin-Karp) and what is its main pitfall?",
    "It updates the hash of a sliding window in O(1) by subtracting the outgoing char and adding the incoming char modulo a large prime. Pitfall: **hash collisions** — always verify exact string equality on hash match.",
    "విండో మారినప్పుడు O(1) లో హాష్ అప్‌డేట్ చేస్తుంది. కొలిషన్ ప్రమాదం ఉన్నందున మ్యాచ్ దొరికినప్పుడు అసలు స్ట్రింగ్ పోల్చాలి.",
    "hashing"
  ),
  mk(
    "str-13",
    "Strings",
    "C++ STL",
    "Easy",
    "How do you safely read a full line containing spaces after reading an integer with `cin >> n`?",
    "Call `cin.ignore(numeric_limits<streamsize>::max(), '\\n');` (or `cin >> ws`) to consume the leftover newline character before calling `getline(cin, line)`.",
    "`cin >> n` తర్వాత మిగిలిన newline తీసేయడానికి `cin.ignore()` వాడిన తర్వాతే `getline(cin, line)` పిలవాలి."
  ),

  // ================= LINKED LISTS (13) =================
  mk(
    "ll-q1",
    "Linked Lists",
    "Conceptual",
    "Easy",
    "What is the difference between a Singly Linked List and a Doubly Linked List?",
    "A singly linked list node holds only `next` (forward traversal, less memory). A doubly linked list holds both `prev` and `next` (bidirectional traversal and O(1) deletion given just the node pointer).",
    "Singly లో `next` మాత్రమే ఉంటుంది. Doubly లో `prev`, `next` రెండూ ఉండి వెనక్కి కూడా తిరగవచ్చు.",
    "linked-list"
  ),
  mk(
    "ll-q2",
    "Linked Lists",
    "Coding Challenge",
    "Easy",
    "Why do we use a dummy (sentinel) node in Linked List problems?",
    "A dummy node placed before `head` eliminates special-case `if` logic whenever the head node itself might be inserted, replaced, or deleted. At the end, simply return `dummy.next`.",
    "`head` నోడ్ మారే లేదా తొలగించే సందర్భాల్లో ఎడ్జ్ కేసులు లేకుండా `dummy` నోడ్ సహాయపడుతుంది.",
    "linked-list"
  ),
  mk(
    "ll-q3",
    "Linked Lists",
    "Coding Challenge",
    "Easy",
    "Walk through reversing a Singly Linked List iteratively in O(1) extra space.",
    "Use `prev = nullptr`, `curr = head`. Each loop: `nxt = curr->next;` (save tail), `curr->next = prev;` (reverse arrow), `prev = curr;`, `curr = nxt;`. Return `prev` when `curr == nullptr`.",
    "`nxt` సేవ్ చేసి, `curr->next = prev` తో బాణాన్ని తిప్పి, `prev` & `curr` ముందుకు జరపండి.",
    "linked-list"
  ),
  mk(
    "ll-q4",
    "Linked Lists",
    "Pattern Identification",
    "Easy",
    "How do you find the middle node of a linked list in a single pass?",
    "Start `slow = head` and `fast = head`. While `fast && fast->next`, move `slow = slow->next` and `fast = fast->next->next`. When `fast` reaches the end, `slow` sits at the middle.",
    "`slow` 1 అడుగు, `fast` 2 అడుగులు వేస్తే, `fast` చివరకు చేరేసరికి `slow` మధ్యలో ఉంటుంది.",
    "linked-list"
  ),
  mk(
    "ll-q5",
    "Linked Lists",
    "Conceptual",
    "Medium",
    "Explain Floyd's Cycle Detection algorithm and why `slow` and `fast` must meet.",
    "Once both pointers enter a cycle of length `L`, `fast` gains 1 step relative to `slow` each iteration. Since the gap decreases by 1 modulo `L` each turn, they must collide inside `L` steps — O(n) time, O(1) space.",
    "సైకిల్‌లో `fast` ప్రతిసారి 1 అడుగు దగ్గరవుతుంది కాబట్టి తప్పనిసరిగా `slow` ను కలుస్తుంది.",
    "linked-list"
  ),
  mk(
    "ll-q6",
    "Linked Lists",
    "Follow-up",
    "Medium",
    "After detecting a cycle with Floyd's algorithm, how do you find the exact node where the cycle starts?",
    "Reset one pointer to `head` while keeping the other at the meeting point. Advance BOTH pointers 1 step at a time — they meet at the cycle entry node.",
    "ఒక పాయింటర్‌ను `head` కు పెట్టి, రెండింటినీ 1 అడుగు చొప్పున నడిపితే అవి సైకిల్ మొదలయ్యే నోడ్ వద్ద కలుస్తాయి.",
    "linked-list"
  ),
  mk(
    "ll-q7",
    "Linked Lists",
    "Coding Challenge",
    "Medium",
    "How do you remove the Nth node from the end of a linked list in ONE pass?",
    "Attach a dummy node before `head`. Advance `fast` `n` steps ahead of `slow`. Then move both until `fast->next == nullptr`. Now `slow->next` is the target node — splice it out.",
    "`fast` ను `n` అడుగులు ముందుకు పంపి, ఆ తర్వాత రెండింటినీ కలిపి నడిపితే `slow->next` తొలగించాల్సిన నోడ్ అవుతుంది.",
    "linked-list"
  ),
  mk(
    "ll-q8",
    "Linked Lists",
    "Coding Challenge",
    "Medium",
    "How do you check if a linked list is a palindrome in O(1) extra space?",
    "Find the middle using slow/fast pointers, reverse the second half in-place, compare both halves node by node, and optionally reverse the second half back to restore the list.",
    "మధ్య భాగం కనుగొని, రెండవ సగాన్ని reverse చేసి రెండు సగాలను పోల్చడం ద్వారా O(1) స్పేస్‌లో చెక్ చేయవచ్చు.",
    "linked-list"
  ),
  mk(
    "ll-q9",
    "Linked Lists",
    "Coding Challenge",
    "Medium",
    "How do you detect the intersection node of two singly linked lists in O(m + n) time and O(1) space?",
    "Run `pA = headA`, `pB = headB`. When `pA` hits null jump to `headB`; when `pB` hits null jump to `headA`. Both travel `m + n` steps and align exactly at the intersection (or both hit `nullptr`).",
    "ఒక లిస్ట్ ముగియగానే రెండవ లిస్ట్ `head` కు వెళ్తే రెండు పాయింటర్లు సమాన దూరం ప్రయాణించి intersection వద్ద కలుస్తాయి.",
    "linked-list"
  ),
  mk(
    "ll-q10",
    "Linked Lists",
    "Coding Challenge",
    "Hard",
    "Which data structures combine to build an O(1) LRU Cache?",
    "A **Doubly Linked List** (maintains recency order: MRU at front, LRU at back, O(1) move/evict) plus an **`unordered_map<int, Node*>`** (O(1) key lookup to node pointer).",
    "**Doubly Linked List** (తాజా/పాత క్రమం కోసం) + **`unordered_map`** (O(1) యాక్సెస్ కోసం) కలిపి LRU Cache నిర్మిస్తాము.",
    "linked-list"
  ),
  mk(
    "ll-q11",
    "Linked Lists",
    "Coding Challenge",
    "Hard",
    "How do you merge `k` sorted linked lists efficiently?",
    "Either push the heads of all `k` lists into a min-heap (pop smallest, push its `next`) OR use Divide & Conquer pairwise merging. Both run in **O(N log k)** where `N` is total nodes.",
    "Min-heap లేదా Divide & Conquer వాడి **O(N log k)** సమయంలో `k` సార్టెడ్ లిస్ట్‌లను కలపవచ్చు.",
    "divide-and-conquer"
  ),
  mk(
    "ll-q12",
    "Linked Lists",
    "Coding Challenge",
    "Hard",
    "How do you sort a linked list in O(n log n) time?",
    "Use **Merge Sort**! Split the list in half with slow/fast pointers (cutting `prev->next = nullptr`), recursively sort both halves, and merge them with a dummy node.",
    "Slow/fast తో మధ్యలో విభజించి, **Merge Sort** వాడి O(n log n) లో సార్ట్ చేస్తాము.",
    "linked-list"
  ),
  mk(
    "ll-q13",
    "Linked Lists",
    "Conceptual",
    "Easy",
    "What happens if you dereference `node->next` when `node == nullptr` in C++?",
    "Undefined behavior — typically an immediate Segmentation Fault (`SIGSEGV`) crash. Always guard pointer dereferences with `if (node != nullptr)`.",
    "`nullptr` పై `->` వాడితే Undefined Behavior / Segmentation Fault క్రాష్ వస్తుంది.",
    "linked-list"
  ),

  // ================= STACKS & QUEUES (13) =================
  mk(
    "sq-1",
    "Stacks",
    "Conceptual",
    "Easy",
    "What is the fundamental difference between a Stack and a Queue?",
    "Stack is **LIFO** (Last-In, First-Out — newest item leaves first, like plates). Queue is **FIFO** (First-In, First-Out — oldest item leaves first, like a line).",
    "Stack = **LIFO** (చివరిది ముందు). Queue = **FIFO** (మొదటిది ముందు).",
    "stack"
  ),
  mk(
    "sq-2",
    "Stacks",
    "C++ STL",
    "Easy",
    "Why does `std::stack::pop()` return `void` in C++ STL instead of returning the top value?",
    "For strong exception safety: if copying/moving the returned object threw an exception after popping, the element would be permanently lost. Calling `top()` then `pop()` avoids that risk.",
    "Exception safety కోసం C++ లో `pop()` విలువను రిటర్న్ చేయదు. ముందు `top()` చదివాకే `pop()` చేయాలి.",
    "stack"
  ),
  mk(
    "sq-3",
    "Stacks",
    "Coding Challenge",
    "Easy",
    "How do you validate balanced parentheses `()[]{}` using a stack?",
    "Push opening brackets. On a closing bracket, fail immediately if the stack is empty or top doesn't match the pair; otherwise pop. Return `st.empty()` at the end.",
    "ఓపెన్ బ్రాకెట్ push చేయండి; క్లోజ్ వస్తే top తో సరిపోలుస్తుందో చూసి pop చేయండి. చివర స్టాక్ ఖాళీగా ఉండాలి.",
    "stack"
  ),
  mk(
    "sq-4",
    "Stacks",
    "Coding Challenge",
    "Medium",
    "How do you design a `MinStack` supporting `push`, `pop`, `top`, and `getMin` in O(1)?",
    "Store `{value, currentMin}` pairs on the stack (or maintain a parallel stack tracking the running minimum at each depth). Every operation stays O(1).",
    "ప్రతి ఎంట్రీతో పాటు అప్పటి వరకు ఉన్న కనిష్ట విలువను (`minSoFar`) దాస్తే `getMin()` ఎప్పుడూ O(1) అవుతుంది.",
    "stack"
  ),
  mk(
    "sq-5",
    "Stacks",
    "Pattern Identification",
    "Medium",
    "Why is a Monotonic Stack O(n) despite having a `while` loop inside a `for` loop?",
    "Each element/index is pushed onto the stack exactly **once** and popped at most **once** across the entire traversal, yielding at most `2n` stack operations = O(n) amortized.",
    "ప్రతి ఎలిమెంట్ ఒక్కసారే push మరియు ఒక్కసారే pop అవుతుంది కాబట్టి మొత్తం **O(n)** మాత్రమే.",
    "stack"
  ),
  mk(
    "sq-6",
    "Stacks",
    "Coding Challenge",
    "Medium",
    "How do you solve Daily Temperatures (days until warmer temperature) in O(n)?",
    "Keep a monotonic decreasing stack of day indices. Whenever `temp[i] > temp[st.top()]`, pop `idx` and set `ans[idx] = i - idx`. Push `i` afterward.",
    "తగ్గే ఉష్ణోగ్రతల ఇండెక్స్‌లను స్టాక్‌లో ఉంచి, ఎక్కువ ఉష్ణోగ్రత వచ్చినప్పుడు pop చేసి తేడా `i - idx` సేవ్ చేస్తాము.",
    "stack"
  ),
  mk(
    "sq-7",
    "Stacks",
    "Coding Challenge",
    "Hard",
    "Explain the O(n) Monotonic Stack approach for Largest Rectangle in Histogram.",
    "Maintain a monotonic increasing stack of bar indices. When a shorter bar arrives, pop `h` — the current index `i` is its right boundary and the new `st.top()` is its left boundary, giving width `i - left - 1`.",
    "చిన్న బార్ వచ్చినప్పుడు స్టాక్‌లోని పొడవైన బార్ pop చేసి, దాని ఎడమ/కుడి హద్దులతో గరిష్ట వైశాల్యం లెక్కిస్తాము.",
    "stack"
  ),
  mk(
    "sq-8",
    "Queues",
    "Conceptual",
    "Easy",
    "What is a Circular Queue and what problem does it solve?",
    "A fixed-size array queue that wraps `head` and `tail` with `% capacity`. It prevents wasted empty slots left behind at the front after repeated dequeues.",
    "`% capacity` తో ముందు ఖాళీ అయిన స్థలాలను మళ్లీ వాడుకునే ఫిక్స్‌డ్ సైజ్ క్యూని Circular Queue అంటారు.",
    "queue"
  ),
  mk(
    "sq-9",
    "Queues",
    "Coding Challenge",
    "Easy",
    "How do you implement a FIFO Queue using two Stacks in amortized O(1)?",
    "Push incoming items into `inStack`. When popping/peeking and `outStack` is empty, transfer ALL elements from `inStack` to `outStack` (reversing order into FIFO). Each element moves at most twice → amortized O(1).",
    "కొత్తవి `inStack` లో వేసి, `outStack` ఖాళీగా ఉన్నప్పుడే మార్చుకుంటే సగటున O(1) లో FIFO క్యూ వస్తుంది.",
    "queue"
  ),
  mk(
    "sq-10",
    "Queues",
    "C++ STL",
    "Easy",
    "What is the difference between `std::queue` and `std::deque` in C++ STL?",
    "`std::queue` allows push at back and pop at front only (FIFO). `std::deque` (double-ended queue) supports O(1) push/pop at **both** ends plus O(1) random access `dq[i]`.",
    "`queue` ఒకవైపు నుండి insert, మరొకవైపు నుండి delete చేస్తుంది. `deque` రెండు చివర్లా O(1) లో పని చేస్తుంది.",
    "queue"
  ),
  mk(
    "sq-11",
    "Queues",
    "C++ STL",
    "Medium",
    "How do you declare a min-heap using `std::priority_queue` in C++?",
    "`priority_queue<int, vector<int>, greater<int>> minHeap;` (default `priority_queue<int>` is a max-heap!).",
    "`priority_queue<int, vector<int>, greater<int>> minHeap;` — డిఫాల్ట్‌గా ఇది max-heap.",
    "queue"
  ),
  mk(
    "sq-12",
    "Queues",
    "Coding Challenge",
    "Hard",
    "How does a Monotonic Deque solve Sliding Window Maximum in O(n)?",
    "Store indices in decreasing value order inside a `deque`. Drop expired indices (`<= i - k`) from the front, pop smaller values (`<= nums[i]`) from the back, push `i`, and read the max from `dq.front()`.",
    "ముందు నుండి పాత ఇండెక్స్‌లను, వెనక నుండి చిన్న విలువలను తీసేస్తే `dq.front()` ఎప్పుడూ విండో గరిష్టం ఇస్తుంది.",
    "queue"
  ),
  mk(
    "sq-13",
    "Stacks",
    "Coding Challenge",
    "Medium",
    "In Postfix (RPN) expression evaluation, what order must operands be popped for subtraction/division?",
    "The first popped value is the **right operand (`b`)** and the second popped value is the **left operand (`a`)**, so compute `a - b` or `a / b`.",
    "మొదట pop అయ్యేది కుడి విలువ (`b`), రెండవది ఎడమ విలువ (`a`). కాబట్టి `a - b` / `a / b` లెక్కించాలి.",
    "stack"
  ),
];
