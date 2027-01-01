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

export const ALGO_OOP_CPP_QUESTIONS: Q[] = [
  // ================= SORTING (12) =================
  mk(
    "so-q1",
    "Sorting",
    "Conceptual",
    "Easy",
    "What does it mean for a sorting algorithm to be **stable**?",
    "A stable sort preserves the original relative order of elements that have equal keys (e.g., Merge Sort, Insertion Sort, `std::stable_sort`). Quick Sort and Heap Sort are unstable.",
    "సమాన విలువలు ఉన్న ఎలిమెంట్లు సార్ట్ తర్వాత కూడా వాటి అసలు క్రమంలోనే ఉంటే దానిని stable sort అంటారు.",
    "sorting"
  ),
  mk(
    "so-q2",
    "Sorting",
    "Complexity",
    "Easy",
    "Compare best, average, and worst time complexities of Insertion Sort.",
    "Best case (already sorted): **O(n)**. Average & worst case: **O(n²)**. Space: **O(1)** in-place. Very fast on tiny or nearly-sorted arrays.",
    "ఇప్పటికే సార్ట్ అయి ఉంటే O(n); లేకపోతే O(n²). చిన్న లేదా దాదాపు సార్ట్ అయిన డేటాకు ఇది చాలా ఫాస్ట్.",
    "sorting"
  ),
  mk(
    "so-q3",
    "Sorting",
    "Conceptual",
    "Easy",
    "Why is Merge Sort guaranteed O(n log n) even in the worst case?",
    "It always splits the array into two equal halves (`log n` levels) regardless of input values, and each level performs linear `O(n)` merging work → always `O(n log n)` (costing `O(n)` extra space).",
    "ఇన్‌పుట్ ఎలా ఉన్నా ప్రతిసారి సమాన భాగాలుగా విభజిస్తుంది కాబట్టి ఎప్పుడూ O(n log n) గ్యారంటీ.",
    "sorting"
  ),
  mk(
    "so-q4",
    "Sorting",
    "Conceptual",
    "Easy",
    "How does `std::sort` in C++ work under the hood?",
    "It uses **Introsort**: starts with Quick Sort, switches to Heap Sort if recursion depth exceeds `2 log n` (guaranteeing O(n log n) worst case), and uses Insertion Sort for tiny partitions.",
    "`std::sort` అనేది **Introsort** (Quick + Heap + Insertion), కాబట్టి చెత్త సందర్భంలో కూడా O(n log n).",
    "sorting"
  ),
  mk(
    "so-q5",
    "Sorting",
    "Complexity",
    "Medium",
    "When does basic Quick Sort degrade to O(n²) and how do you prevent it?",
    "When poor pivot choices (e.g., first/last element on an already-sorted array) create `0` vs `n-1` splits every time. Prevent it with **randomized pivot** or median-of-three selection.",
    "సార్ట్ అయిన డేటాపై తప్పుడు pivot తీసుకుంటే O(n²) అవుతుంది; **random pivot** వాడితే నివారించవచ్చు.",
    "sorting"
  ),
  mk(
    "so-q6",
    "Sorting",
    "Conceptual",
    "Medium",
    "When can Counting Sort beat the O(n log n) sorting lower bound?",
    "When keys are integers inside a small known range `K` (e.g., `0..1000`). Counting Sort avoids comparisons completely and runs in **O(n + K)** time.",
    "చిన్న పరిధిలో (`K`) ఉన్న సంఖ్యలను పోల్చకుండానే ఫ్రీక్వెన్సీతో **O(n + K)** లో సార్ట్ చేయవచ్చు.",
    "sorting"
  ),
  mk(
    "so-q7",
    "Sorting",
    "Coding Challenge",
    "Medium",
    "How do you merge overlapping intervals?",
    "Sort intervals by **start time ascending**. Initialize `merged` with the first interval; for each next interval, if `next.start <= last.end`, extend `last.end = max(last.end, next.end)`; else push as a new interval.",
    "ప్రారంభ సమయంతో సార్ట్ చేసి, `next.start <= last.end` అయితే కలిపేస్తాము.",
    "sorting"
  ),
  mk(
    "so-q8",
    "Sorting",
    "Coding Challenge",
    "Medium",
    "Explain the difference in sorting key between Merge Intervals and Non-overlapping Intervals.",
    "For **Merge Intervals**, sort by **start time**. For **Non-overlapping Intervals** (maximize kept / minimize removed), sort by **end time** ascending so you always free the timeline earliest.",
    "కలపడానికి (Merge) **start time** తో, గరిష్ట ఇంటర్వెల్స్ ఉంచడానికి **end time** తో సార్ట్ చేయాలి.",
    "greedy"
  ),
  mk(
    "so-q9",
    "Sorting",
    "Coding Challenge",
    "Medium",
    "How does Quickselect find the Kth largest element in average O(n) time?",
    "Partition like Quick Sort around a random pivot, then recurse **only** into the half containing the target index `n - k`. Average work: `n + n/2 + n/4 + ... = O(n)`.",
    "Quick Sort లా విభజించి, కావలసిన `n - k` ఉన్న సగంలోనే వెతకడం వల్ల సగటున O(n) లో దొరుకుతుంది.",
    "divide-and-conquer"
  ),
  mk(
    "so-q10",
    "Sorting",
    "Coding Challenge",
    "Hard",
    "How do you count Inversions in an array in O(n log n)?",
    "Modify **Merge Sort**: whenever an element from the right half `a[j]` is smaller than `a[i]` in the left half, it forms inversions with ALL remaining elements in the left half → add `(mid - i + 1)`.",
    "Merge Sort చేసేటప్పుడు కుడి విలువ చిన్నదైతే `mid - i + 1` ఇన్‌వర్షన్లను కౌంట్‌లో కలపండి.",
    "divide-and-conquer"
  ),
  mk(
    "so-q11",
    "Sorting",
    "C++ STL",
    "Easy",
    "How do you sort a `vector<int>` in descending order in C++?",
    "Pass `greater<int>()` or reverse iterators: `sort(v.begin(), v.end(), greater<int>());` or `sort(v.rbegin(), v.rend());`.",
    "`sort(v.begin(), v.end(), greater<int>());` లేదా `sort(v.rbegin(), v.rend());`.",
    "sorting"
  ),
  mk(
    "so-q12",
    "Sorting",
    "Conceptual",
    "Medium",
    "Compare Selection Sort and Bubble Sort swap counts.",
    "Selection Sort performs **at most `n - 1` swaps** (minimal writes, great if writes are expensive). Bubble Sort can perform up to **O(n²)** swaps, though it exits in O(n) on already-sorted arrays.",
    "Selection Sort గరిష్టంగా `n-1` swaps మాత్రమే చేస్తుంది. Bubble Sort O(n²) swaps చేస్తుంది.",
    "sorting"
  ),

  // ================= SEARCHING (12) =================
  mk(
    "sr-1",
    "Searching",
    "Conceptual",
    "Easy",
    "What precondition is required for classic Binary Search?",
    "The search space must be **sorted** (or exhibit a monotonic `false...false → true...true` property so discarding half the range never drops the answer).",
    "డేటా తప్పనిసరిగా సార్ట్ అయి ఉండాలి లేదా monotonic స్వభావం కలిగి ఉండాలి.",
    "binary-search"
  ),
  mk(
    "sr-2",
    "Searching",
    "Coding Challenge",
    "Easy",
    "Why should you write `lo + (hi - lo) / 2` instead of `(lo + hi) / 2`?",
    "If both `lo` and `hi` are large positive `int` values, `lo + hi` can overflow 32-bit signed int (`> 2.1×10⁹`), turning negative and crashing. `hi - lo` never overflows when `0 <= lo <= hi`.",
    "`lo + hi` పెద్ద సంఖ్యల వద్ద integer overflow కావచ్చు; `lo + (hi - lo) / 2` ఎప్పుడూ సురక్షితం.",
    "binary-search"
  ),
  mk(
    "sr-3",
    "Searching",
    "C++ STL",
    "Easy",
    "What is the difference between `std::lower_bound` and `std::upper_bound`?",
    "`lower_bound(x)` returns the first iterator with value **`>= x`**. `upper_bound(x)` returns the first iterator with value **`> x`**. Their difference gives the exact count of `x` in a sorted array!",
    "`lower_bound` మొదటి `>= x` ను, `upper_bound` మొదటి `> x` ను ఇస్తుంది.",
    "binary-search"
  ),
  mk(
    "sr-4",
    "Searching",
    "Coding Challenge",
    "Easy",
    "How do you find the first and last occurrence of a target in a sorted array in O(log n)?",
    "Run binary search twice: on match `a[mid] == target`, save `ans = mid` and continue LEFT (`hi = mid - 1`) for first, or RIGHT (`lo = mid + 1`) for last.",
    "మ్యాచ్ దొరకగానే ఆగకుండా ఎడమకు వెళ్తే మొదటిది, కుడికి వెళ్తే చివరిది O(log n) లో దొరుకుతుంది.",
    "binary-search"
  ),
  mk(
    "sr-5",
    "Searching",
    "Coding Challenge",
    "Medium",
    "How do you search in a Rotated Sorted Array (distinct elements) in O(log n)?",
    "At every `mid`, at least **one half** (`[lo..mid]` or `[mid..hi]`) is sorted. Check which half is sorted (`a[lo] <= a[mid]`), test whether `target` falls inside that sorted range, and discard the other half.",
    "రొటేట్ అయిన సార్టెడ్ array లో ఎప్పుడైనా ఒక సగం సార్ట్ అయి ఉంటుంది; ఆ సగాన్ని బట్టి సగం తొలగిస్తాము.",
    "binary-search"
  ),
  mk(
    "sr-6",
    "Searching",
    "Follow-up",
    "Medium",
    "What edge case breaks Rotated Sorted Array binary search when duplicates are allowed?",
    "When `a[lo] == a[mid] == a[hi]`, you cannot tell which half is sorted. Safely shrink both ends (`lo++; hi--;`) and continue — worst case degrades to O(n).",
    "`a[lo] == a[mid] == a[hi]` అయితే ఏ సగం సార్ట్ అయిందో తెలియదు కాబట్టి `lo++`, `hi--` చేయాలి.",
    "binary-search"
  ),
  mk(
    "sr-7",
    "Searching",
    "Pattern Identification",
    "Medium",
    "Explain the concept of Binary Search on Answer with an example.",
    "Instead of searching indices, binary search the **numeric answer range** `[minPossible, maxPossible]` with a greedy `bool canAchieve(mid)` predicate. Examples: Koko Eating Bananas, Allocate Books, Ship Packages.",
    "ఇండెక్స్ కాకుండా జవాబు రేంజ్‌పై `canAchieve(mid)` చెక్‌తో బైనరీ సెర్చ్ చేయడమే Binary Search on Answer.",
    "binary-search"
  ),
  mk(
    "sr-8",
    "Searching",
    "Coding Challenge",
    "Medium",
    "How do you find a Peak Element in an unsorted array in O(log n)?",
    "Compare `nums[mid]` with `nums[mid + 1]`. If `nums[mid] < nums[mid + 1]`, a peak MUST exist on the right (`lo = mid + 1`); otherwise a peak exists at or left of `mid` (`hi = mid`).",
    "`nums[mid] < nums[mid+1]` అయితే కుడివైపు తప్పకుండా peak ఉంటుంది, లేకపోతే ఎడమవైపు ఉంటుంది.",
    "binary-search"
  ),
  mk(
    "sr-9",
    "Searching",
    "Coding Challenge",
    "Medium",
    "How do you search a globally sorted `m × n` 2D matrix in O(log(m*n))?",
    "Treat it as a virtual 1D sorted array of size `m * n`. Map any index `mid` to row `mid / n` and column `mid % n`, then run standard binary search.",
    "`row = mid / n`, `col = mid % n` తో 2D మ్యాట్రిక్స్‌ను 1D లా O(log(m*n)) లో సెర్చ్ చేయవచ్చు.",
    "binary-search"
  ),
  mk(
    "sr-10",
    "Searching",
    "Coding Challenge",
    "Medium",
    "How do you search a matrix where rows AND columns are independently sorted?",
    "Start at the **top-right corner** `(0, n - 1)`. If current > target, move left (`col--`); if current < target, move down (`row++`). Runs in **O(m + n)**.",
    "పై-కుడి మూల నుండి మొదలై పెద్దదైతే ఎడమకు (`c--`), చిన్నదైతే కిందికి (`r++`) వెళ్లండి — O(m + n).",
    "matrix-traversal"
  ),
  mk(
    "sr-11",
    "Searching",
    "Coding Challenge",
    "Hard",
    "Explain the O(log(min(m, n))) idea behind Median of Two Sorted Arrays.",
    "Binary search the partition cut `i` in the smaller array, setting `j = (m + n + 1) / 2 - i` in the other array. Valid cut holds when `maxLeftA <= minRightB && maxLeftB <= minRightA`.",
    "చిన్న array పై సరైన cut `i` ను బైనరీ సెర్చ్‌తో కనుగొని రెండు సగాల మధ్య విలువను లెక్కిస్తాము.",
    "binary-search"
  ),
  mk(
    "sr-12",
    "Searching",
    "Complexity",
    "Easy",
    "How many comparisons at most does Binary Search need for 1,000,000,000 (10⁹) sorted items?",
    "About **30 comparisons** (`ceil(log₂(10⁹)) ≈ 30`), since `2³⁰ ≈ 1.07 × 10⁹`.",
    "100 కోట్ల (10⁹) ఎలిమెంట్లలో వెతకడానికి కేవలం **~30 పోలికలు** మాత్రమే చాలు!",
    "binary-search"
  ),

  // ================= OOP IN C++ (14) =================
  mk(
    "oop-1",
    "OOP",
    "Conceptual",
    "Easy",
    "What are the 4 pillars of Object-Oriented Programming (OOP)?",
    "1) **Encapsulation** (bundling data + methods and hiding internal state). 2) **Abstraction** (exposing only essential interfaces). 3) **Inheritance** (reusing behavior via base/derived classes). 4) **Polymorphism** (same interface, different runtime/compile-time behavior).",
    "1) Encapsulation, 2) Abstraction, 3) Inheritance, 4) Polymorphism."
  ),
  mk(
    "oop-2",
    "OOP",
    "Conceptual",
    "Easy",
    "What is the only language difference between `struct` and `class` in C++?",
    "Default access specifier and inheritance visibility: `struct` defaults to **`public`**, whereas `class` defaults to **`private`**.",
    "C++ లో `struct` సభ్యులు డిఫాల్ట్‌గా `public`, `class` సభ్యులు డిఫాల్ట్‌గా `private`."
  ),
  mk(
    "oop-3",
    "OOP",
    "Conceptual",
    "Easy",
    "What is the difference between a Constructor and a Destructor?",
    "A **constructor** shares the class name and runs automatically when an object is created to initialize state. A **destructor** (`~ClassName()`) runs automatically when an object goes out of scope to release resources.",
    "ఆబ్జెక్ట్ తయారయ్యేటప్పుడు Constructor, అది నాశనమయ్యేటప్పుడు (resources విడిచేందుకు) Destructor రన్ అవుతాయి."
  ),
  mk(
    "oop-4",
    "OOP",
    "Conceptual",
    "Easy",
    "Compare Compile-Time Polymorphism and Runtime Polymorphism in C++.",
    "**Compile-time:** function/operator overloading and templates (resolved at compile time). **Runtime:** virtual functions & overriding via base-class pointers/references (resolved via vtable at runtime).",
    "Compile-time = Overloading / Templates. Runtime = Virtual functions / Overriding."
  ),
  mk(
    "oop-5",
    "OOP",
    "Conceptual",
    "Medium",
    "What is a `virtual` function and how does C++ implement dynamic dispatch?",
    "Marking a base method `virtual` tells C++ to resolve calls using the actual derived object's type at runtime. Compilers implement this via a per-class **vtable** (function-pointer table) and a hidden **vptr** inside each object.",
    "`virtual` ఫంక్షన్ ఉంటే ఆబ్జెక్ట్ రకం బట్టి runtime లో సరైన ఫంక్షన్ (vtable ద్వారా) కాల్ అవుతుంది."
  ),
  mk(
    "oop-6",
    "OOP",
    "Conceptual",
    "Medium",
    "What is a Pure Virtual Function and an Abstract Class in C++?",
    "A pure virtual function ends with `= 0` (e.g., `virtual void draw() = 0;`). Any class containing at least one pure virtual function is **abstract** — it cannot be instantiated directly and must be overridden by subclasses.",
    "`= 0` ఉన్న virtual ఫంక్షన్ ఉంటే ఆ క్లాస్ Abstract అవుతుంది; దానికి నేరుగా ఆబ్జెక్ట్ తయారు చేయలేము."
  ),
  mk(
    "oop-7",
    "OOP",
    "Conceptual",
    "Medium",
    "Why should a polymorphic base class ALWAYS have a `virtual` destructor?",
    "If you `delete` a derived object through a base pointer (`Base* p = new Derived(); delete p;`) without a virtual destructor, ONLY the base destructor runs — causing **resource/memory leaks** and undefined behavior.",
    "Base పాయింటర్ ద్వారా Derived ఆబ్జెక్ట్ delete చేసినప్పుడు memory leak కాకుండా `virtual` destructor తప్పనిసరి."
  ),
  mk(
    "oop-8",
    "OOP",
    "Conceptual",
    "Medium",
    "Compare Shallow Copy and Deep Copy in C++.",
    "A **shallow copy** copies pointer addresses verbatim (two objects share the same heap memory → double-free crash!). A **deep copy** allocates fresh memory and duplicates the underlying data independently.",
    "Shallow copy ఒకే మెమొరీ అడ్రస్‌ను పంచుకుంటుంది (క్రాష్ ప్రమాదం). Deep copy కొత్త మెమొరీలో స్వతంత్ర కాపీ చేస్తుంది."
  ),
  mk(
    "oop-9",
    "OOP",
    "Conceptual",
    "Medium",
    "What is the Rule of Three (and Rule of Five) in modern C++?",
    "If a class manually manages a resource (raw pointer/file), define **Destructor, Copy Constructor, Copy Assignment** (Rule of 3) — plus **Move Constructor and Move Assignment** in C++11+ (Rule of 5). Better yet, prefer smart pointers/STL (**Rule of Zero**).",
    "కస్టమ్ మెమొరీ వాడితే Destructor, Copy & Move constructors/assignments సరిగ్గా రాయాలి."
  ),
  mk(
    "oop-10",
    "OOP",
    "Conceptual",
    "Medium",
    "What is the Diamond Problem in multiple inheritance and how does C++ solve it?",
    "When `D` inherits from both `B` and `C`, which both inherit from `A`, `D` gets two ambiguous copies of `A`. Solve it with **virtual inheritance**: `class B : virtual public A {};`.",
    "`D` కు `A` యొక్క రెండు కాపీలు రాకుండా **`virtual` inheritance** వాడి Diamond Problem ను పరిష్కరిస్తాము."
  ),
  mk(
    "oop-11",
    "OOP",
    "Conceptual",
    "Medium",
    "What is RAII (Resource Acquisition Is Initialization)?",
    "Tie a resource's lifetime (heap memory, file handle, mutex lock) to an object's stack lifetime: acquire in the constructor, release automatically in the destructor (used by `unique_ptr`, `vector`, `lock_guard`).",
    "మెమొరీ/ఫైల్ లాంటి రిసోర్సును constructor లో తీసుకుని destructor లో ఆటోమేటిక్‌గా విడిచిపెట్టే C++ పద్ధతే RAII."
  ),
  mk(
    "oop-12",
    "OOP",
    "Conceptual",
    "Hard",
    "Compare `std::unique_ptr`, `std::shared_ptr`, and `std::weak_ptr`.",
    "`unique_ptr`: exclusive single owner (zero overhead, move-only). `shared_ptr`: reference-counted shared ownership. `weak_ptr`: non-owning observer that breaks circular `shared_ptr` reference leaks.",
    "`unique_ptr` (ఒకే యజమాని), `shared_ptr` (కౌంటెడ్ షేర్డ్ ఓనర్స్), `weak_ptr` (సైకిల్ లీక్స్ ఆపేందుకు)."
  ),
  mk(
    "oop-13",
    "OOP",
    "Conceptual",
    "Easy",
    "What is the difference between `const` on a method parameter vs `const` at the end of a member function?",
    "A `const` parameter prevents modifying that argument. A trailing `const` (`int get() const`) promises the member function will **not modify the object's state**, letting it be called on `const` references.",
    "ఫంక్షన్ చివర `const` పెడితే ఆ మెథడ్ ఆబ్జెక్ట్ డేటాను మార్చదని హామీ ఇస్తుంది."
  ),
  mk(
    "oop-14",
    "OOP",
    "Conceptual",
    "Hard",
    "What is Object Slicing in C++?",
    "Assigning a `Derived` object **by value** to a `Base` object copies only the `Base` portion, slicing off derived fields and overriding behavior. Prevent it by passing base **pointers or references**.",
    "Derived ఆబ్జెక్ట్‌ను Base వేరియబుల్‌లోకి value గా కాపీ చేస్తే Derived భాగం కట్ అవుతుంది — pointers/references వాడండి."
  ),

  // ================= C++ STL & COMPLEXITY (14) =================
  mk(
    "stl-1",
    "C++ STL",
    "C++ STL",
    "Easy",
    "Why is `v.size() - 1` dangerous when a `std::vector` is empty?",
    "`v.size()` returns unsigned `size_t`. On an empty vector, `0u - 1u` wraps around to `~1.8 × 10¹⁹`, causing out-of-bounds loops or crashes. Always guard with `!v.empty()` or cast `(int)v.size()`.",
    "`v.size()` అనేది unsigned కాబట్టి ఖాళీ వెక్టర్‌పై `0 - 1` చాలా పెద్ద సంఖ్యగా మారుతుంది."
  ),
  mk(
    "stl-2",
    "C++ STL",
    "C++ STL",
    "Easy",
    "What is the difference between `mp.count(k)` and `mp[k]` on `std::unordered_map`?",
    "`mp[k]` **inserts** a default value (`0`) if `k` doesn't exist, mutating the map and wasting memory! `mp.count(k)` (or `mp.find(k) != mp.end()`) checks existence safely without inserting.",
    "`mp[k]` కీ లేకపోతే కొత్తగా `0` యాడ్ చేస్తుంది; చెక్ చేయడానికి ఎప్పుడూ `mp.count(k)` వాడండి.",
    "hashing"
  ),
  mk(
    "stl-3",
    "C++ STL",
    "C++ STL",
    "Easy",
    "What does `v.end()` point to in C++ STL?",
    "One position **past** the last element (half-open range `[begin, end)`). Never dereference `*v.end()`!",
    "`v.end()` చివరి ఎలిమెంట్ తర్వాత స్థానాన్ని సూచిస్తుంది; దాన్ని నేరుగా dereference చేయకూడదు."
  ),
  mk(
    "stl-4",
    "C++ STL",
    "C++ STL",
    "Medium",
    "Compare `std::set` and `std::multiset`.",
    "`std::set` stores **unique** sorted keys. `std::multiset` stores sorted keys **allowing duplicates** — be careful to call `ms.erase(ms.find(x))` to delete ONE copy (`ms.erase(x)` deletes ALL copies!).",
    "`multiset` డూప్లికేట్లను అనుమతిస్తుంది. ఒక్క కాపీ మాత్రమే తీయాలంటే `ms.erase(ms.find(x))` వాడండి."
  ),
  mk(
    "stl-5",
    "C++ STL",
    "C++ STL",
    "Medium",
    "Why is `s.lower_bound(x)` fast on `std::set` while `std::lower_bound(s.begin(), s.end(), x)` is slow?",
    "Set iterators are bidirectional (not random-access), so the global `std::lower_bound` advances linearly in **O(n)**. The member `s.lower_bound(x)` traverses the balanced BST directly in **O(log n)**.",
    "`std::set` పై member `s.lower_bound(x)` **O(log n)**; గ్లోబల్ ఫంక్షన్ **O(n)** అవుతుంది."
  ),
  mk(
    "stl-6",
    "C++ STL",
    "C++ STL",
    "Easy",
    "How do you compute the number of set (`1`) bits in an integer quickly in GCC/C++?",
    "Use `__builtin_popcount(x)` for 32-bit `int` or `__builtin_popcountll(x)` for 64-bit `long long`, or Brian Kernighan's loop `while (n) { n &= (n - 1); cnt++; }`.",
    "`__builtin_popcount(x)` లేదా `n &= (n - 1)` లూప్‌తో 1-బిట్ల సంఖ్యను త్వరగా కనుగొనవచ్చు.",
    "bit-manipulation"
  ),
  mk(
    "stl-7",
    "C++ STL",
    "C++ STL",
    "Easy",
    "Why does `if (n & 1 == 0)` fail to detect even numbers in C++?",
    "Equality `==` has **higher precedence** than bitwise `&`! C++ reads it as `n & (1 == 0)` → `n & 0` → always `0` (false). Always write `if ((n & 1) == 0)`.",
    "`==` ప్రాధాన్యత `&` కంటే ఎక్కువ; అందుకే ఎప్పుడూ బ్రాకెట్లు `((n & 1) == 0)` వాడాలి.",
    "bit-manipulation"
  ),
  mk(
    "stl-8",
    "C++ STL",
    "C++ STL",
    "Medium",
    "Why can't you use `pair<int, int>` directly as a key in `std::unordered_map`?",
    "The C++ standard library does not provide a default `std::hash<pair<int,int>>`. Either use `std::map` (O(log n)), supply a custom hash functor, or pack two 32-bit ints into a 64-bit key.",
    "`unordered_map` లో `pair` కు డిఫాల్ట్ hash లేదు; `map` వాడండి లేదా కస్టమ్ hash ఇవ్వండి.",
    "hashing"
  ),
  mk(
    "stl-9",
    "Complexity",
    "Complexity",
    "Easy",
    "Rank the major Big O complexity classes from fastest to slowest.",
    "`O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)`."
    ,
    "`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)`."
  ),
  mk(
    "stl-10",
    "Complexity",
    "Complexity",
    "Easy",
    "What is the rough maximum `n` that passes within a 1-second judge limit for O(n²) vs O(n log n)?",
    "Assuming ~10⁸ simple ops/sec: **O(n²)** handles `n <= ~5,000`; **O(n log n)** and **O(n)** handle `n <= ~10⁵ – 10⁶`; **O(2ⁿ)** handles `n <= ~20`.",
    "1 సెకన్‌లో: O(n²) → `n <= 5,000`; O(n log n)/O(n) → `n <= 10⁵–10⁶`; O(2ⁿ) → `n <= 20`."
  ),
  mk(
    "stl-11",
    "Complexity",
    "Complexity",
    "Medium",
    "What is the time complexity of `for (i = 0; i < n; i++) for (j = 1; j < n; j *= 2)`?",
    "Outer loop runs `n` times and inner loop doubles `j` (`log₂ n` times) → **O(n log n)**.",
    "బయటి లూప్ `n`, లోపలి లూప్ `log n` సార్లు తిరుగుతుంది కాబట్టి **O(n log n)**."
  ),
  mk(
    "stl-12",
    "Complexity",
    "Complexity",
    "Medium",
    "What is the time complexity of building a Binary Heap from `n` elements (`make_heap`)?",
    "**O(n)** using bottom-up heapify (NOT O(n log n)!), because most nodes sit near the bottom leaves and sift down only a few steps.",
    "Bottom-up heapify ద్వారా heap నిర్మించడానికి **O(n)** మాత్రమే పడుతుంది."
  ),
  mk(
    "stl-13",
    "C++ STL",
    "C++ STL",
    "Easy",
    "Why is `ios::sync_with_stdio(false); cin.tie(nullptr);` used in C++ DSA?",
    "It unties C++ streams from C `stdio` buffers and prevents `cin` from flushing `cout` on every read, drastically speeding up input/output for `10⁵+` elements.",
    "పెద్ద ఇన్‌పుట్/అవుట్‌పుట్ (`10⁵+`) ఉన్నప్పుడు `cin`/`cout` ను చాలా వేగవంతం చేస్తుంది."
  ),
  mk(
    "stl-14",
    "C++ STL",
    "C++ STL",
    "Hard",
    "What is `emplace_back` vs `push_back` on `std::vector`?",
    "`push_back` constructs a temporary object and moves/copies it into the vector. `emplace_back` constructs the object **directly in-place** inside the vector's buffer, avoiding extra move/copy overhead for complex types.",
    "`emplace_back` ఆబ్జెక్ట్‌ను నేరుగా vector లోపలే నిర్మిస్తుంది, అదనపు కాపీ/మూవ్ ఉండదు."
  ),
];
