import type { DsaProblem, ProblemDifficulty } from "@/types/dsa";

export function mkProblem(
  id: string,
  leetcodeNumber: number,
  slug: string,
  title: string,
  difficulty: ProblemDifficulty,
  primaryPatternSlug: string,
  tags: string[],
  shortDescription: string,
  opts?: {
    secondaryPatterns?: string[];
    section?: DsaProblem["section"];
    patternExplanationNote?: string;
    starterCodeCpp?: string;
    sampleInput?: string;
    sampleOutput?: string;
  }
): DsaProblem {
  const fnStub = slug
    .split("-")
    .map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1)))
    .join("");
  return {
    id,
    leetcodeNumber,
    slug,
    title,
    leetcodeUrl: `https://leetcode.com/problems/${slug}/`,
    difficulty,
    primaryPatternSlug,
    secondaryPatterns: opts?.secondaryPatterns ?? [],
    tags,
    shortDescription,
    starterCodeCpp:
      opts?.starterCodeCpp ??
      `#include <bits/stdc++.h>
using namespace std;

// LeetCode ${leetcodeNumber}. ${title} (${difficulty})
// Write your own solution and test with custom input below.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // TODO: Implement ${fnStub}
    cout << "Ready to solve ${title}!\\n";
    return 0;
}`,
    sampleInput: opts?.sampleInput ?? "",
    sampleOutput: opts?.sampleOutput ?? "",
    isCompulsory: (opts?.section ?? "core") === "core",
    section: opts?.section ?? "core",
    patternExplanationNote: opts?.patternExplanationNote,
  };
}

// Patterns 1–10: EXACTLY 6 Easy, 3 Medium, 1 Hard per pattern = 100 core problems + extra practice
export const PROBLEMS_PART_1: DsaProblem[] = [
  // ===================== 1. BRUTE FORCE (6E / 3M / 1H) =====================
  mkProblem("bf-1", 1512, "number-of-good-pairs", "Number of Good Pairs", "Easy", "brute-force", ["Array", "Counting"], "Count pairs (i, j) with i < j where nums[i] == nums[j].", { secondaryPatterns: ["hashing"] }),
  mkProblem("bf-2", 1365, "how-many-numbers-are-smaller-than-the-current-number", "How Many Numbers Are Smaller Than the Current Number", "Easy", "brute-force", ["Array", "Counting"], "For each element, count how many other elements are strictly smaller.", { secondaryPatterns: ["sorting"] }),
  mkProblem("bf-3", 2006, "count-number-of-pairs-with-absolute-difference-k", "Count Number of Pairs With Absolute Difference K", "Easy", "brute-force", ["Array", "Hash Table"], "Count pairs (i, j) with i < j such that |nums[i] - nums[j]| == k.", { secondaryPatterns: ["hashing"] }),
  mkProblem("bf-4", 1534, "count-good-triplets", "Count Good Triplets", "Easy", "brute-force", ["Array", "Enumeration"], "Count triplets (i, j, k) meeting three pairwise absolute-difference bounds."),
  mkProblem("bf-5", 1995, "count-special-quadruplets", "Count Special Quadruplets", "Easy", "brute-force", ["Array", "Enumeration"], "Count quadruplets a < b < c < d such that nums[a]+nums[b]+nums[c] == nums[d]."),
  mkProblem("bf-6", 1588, "sum-of-all-odd-length-subarrays", "Sum of All Odd Length Subarrays", "Easy", "brute-force", ["Array", "Prefix Sum"], "Compute the sum of every contiguous subarray having odd length.", { secondaryPatterns: ["prefix-sum"] }),
  mkProblem("bf-7", 1395, "count-number-of-teams", "Count Number of Teams", "Medium", "brute-force", ["Array", "Dynamic Programming"], "Count strictly increasing or decreasing triplets of soldiers' ratings."),
  mkProblem("bf-8", 1814, "count-nice-pairs-in-an-array", "Count Nice Pairs in an Array", "Medium", "brute-force", ["Array", "Hash Table"], "Count pairs where nums[i] + rev(nums[j]) == nums[j] + rev(nums[i]).", { secondaryPatterns: ["hashing"] }),
  mkProblem("bf-9", 611, "valid-triangle-number", "Valid Triangle Number", "Medium", "brute-force", ["Array", "Two Pointers"], "Count triplets that can form non-degenerate triangles.", { secondaryPatterns: ["sorting", "two-pointers"] }),
  mkProblem("bf-10", 493, "reverse-pairs", "Reverse Pairs", "Hard", "brute-force", ["Array", "Divide and Conquer"], "Count pairs (i, j) with i < j and nums[i] > 2 * nums[j]. Start with brute force, then optimize via Merge Sort.", { secondaryPatterns: ["divide-and-conquer"] }),

  // ===================== 2. ARRAY TRAVERSAL (6E / 3M / 1H) =====================
  mkProblem("at-1", 1920, "build-array-from-permutation", "Build Array from Permutation", "Easy", "array-traversal", ["Array", "Simulation"], "Construct ans[i] = nums[nums[i]] for every valid index."),
  mkProblem("at-2", 1480, "running-sum-of-1d-array", "Running Sum of 1d Array", "Easy", "array-traversal", ["Array", "Prefix Sum"], "Compute cumulative sum at every index in a single forward scan.", { secondaryPatterns: ["prefix-sum"] }),
  mkProblem("at-3", 485, "max-consecutive-ones", "Max Consecutive Ones", "Easy", "array-traversal", ["Array"], "Return the longest contiguous streak of 1s in a binary array."),
  mkProblem("at-4", 1295, "find-numbers-with-even-number-of-digits", "Find Numbers with Even Number of Digits", "Easy", "array-traversal", ["Array", "Math"], "Count integers in the array that contain an even number of digits."),
  mkProblem("at-5", 1431, "kids-with-the-greatest-number-of-candies", "Kids With the Greatest Number of Candies", "Easy", "array-traversal", ["Array"], "Determine which kids can match or exceed the maximum candy count."),
  mkProblem("at-6", 1299, "replace-elements-with-greatest-element-on-right-side", "Replace Elements with Greatest Element on Right Side", "Easy", "array-traversal", ["Array"], "Replace each element with the greatest element strictly to its right using reverse traversal."),
  mkProblem("at-7", 189, "rotate-array", "Rotate Array", "Medium", "array-traversal", ["Array", "Two Pointers"], "Rotate an array right by k steps in-place.", { secondaryPatterns: ["two-pointers"] }),
  mkProblem("at-8", 238, "product-of-array-except-self", "Product of Array Except Self", "Medium", "array-traversal", ["Array", "Prefix Sum"], "Compute product of all elements except nums[i] without division.", { secondaryPatterns: ["prefix-sum"] }),
  mkProblem("at-9", 53, "maximum-subarray", "Maximum Subarray", "Medium", "array-traversal", ["Array", "Dynamic Programming"], "Find the contiguous subarray with the largest sum (Kadane's traversal).", { secondaryPatterns: ["dynamic-programming"] }),
  mkProblem("at-10", 41, "first-missing-positive", "First Missing Positive", "Hard", "array-traversal", ["Array", "Hash Table"], "Find the smallest missing positive integer in O(n) time and O(1) space via cyclic placement."),

  // ===================== 3. HASHING (6E / 3M / 1H) =====================
  mkProblem("hs-1", 1, "two-sum", "Two Sum", "Easy", "hashing", ["Array", "Hash Table"], "Return indices of two numbers that add up to target.", { secondaryPatterns: ["brute-force"] }),
  mkProblem("hs-2", 217, "contains-duplicate", "Contains Duplicate", "Easy", "hashing", ["Array", "Hash Set"], "Return true if any value appears at least twice."),
  mkProblem("hs-3", 242, "valid-anagram", "Valid Anagram", "Easy", "hashing", ["String", "Hash Table"], "Check if two strings are anagrams of each other."),
  mkProblem("hs-4", 387, "first-unique-character-in-a-string", "First Unique Character in a String", "Easy", "hashing", ["String", "Counting"], "Return the index of the first non-repeating character."),
  mkProblem("hs-5", 349, "intersection-of-two-arrays", "Intersection of Two Arrays", "Easy", "hashing", ["Array", "Hash Set"], "Return unique elements present in both arrays."),
  mkProblem("hs-6", 383, "ransom-note", "Ransom Note", "Easy", "hashing", ["String", "Counting"], "Check if ransomNote can be built using characters from magazine."),
  mkProblem("hs-7", 49, "group-anagrams", "Group Anagrams", "Medium", "hashing", ["String", "Hash Table"], "Group strings that are anagrams together using a canonical key."),
  mkProblem("hs-8", 128, "longest-consecutive-sequence", "Longest Consecutive Sequence", "Medium", "hashing", ["Array", "Hash Set"], "Find length of the longest consecutive integer sequence in O(n)."),
  mkProblem("hs-9", 347, "top-k-frequent-elements", "Top K Frequent Elements", "Medium", "hashing", ["Array", "Heap"], "Return the k most frequent elements.", { secondaryPatterns: ["queue", "sorting"] }),
  mkProblem("hs-10", 149, "max-points-on-a-line", "Max Points on a Line", "Hard", "hashing", ["Geometry", "Hash Table"], "Find the maximum number of points lying on the same straight line using normalized slopes."),

  // ===================== 4. TWO POINTERS (6E / 3M / 1H) =====================
  mkProblem("tp-1", 125, "valid-palindrome", "Valid Palindrome", "Easy", "two-pointers", ["String", "Two Pointers"], "Check if a string is a palindrome ignoring non-alphanumeric characters and case."),
  mkProblem("tp-2", 344, "reverse-string", "Reverse String", "Easy", "two-pointers", ["String", "Two Pointers"], "Reverse a character vector in-place using O(1) memory."),
  mkProblem("tp-3", 283, "move-zeroes", "Move Zeroes", "Easy", "two-pointers", ["Array", "Two Pointers"], "Move all zeroes to the end while keeping non-zero order intact."),
  mkProblem("tp-4", 26, "remove-duplicates-from-sorted-array", "Remove Duplicates from Sorted Array", "Easy", "two-pointers", ["Array", "Two Pointers"], "Remove duplicates in-place and return the unique count."),
  mkProblem("tp-5", 27, "remove-element", "Remove Element", "Easy", "two-pointers", ["Array", "Two Pointers"], "Remove all occurrences of val in-place."),
  mkProblem("tp-6", 977, "squares-of-a-sorted-array", "Squares of a Sorted Array", "Easy", "two-pointers", ["Array", "Two Pointers"], "Return sorted squares of a sorted array with possible negatives in O(n)."),
  mkProblem("tp-7", 167, "two-sum-ii-input-array-is-sorted", "Two Sum II - Input Array Is Sorted", "Medium", "two-pointers", ["Array", "Two Pointers"], "Find 1-indexed pair summing to target in a sorted array with O(1) space."),
  mkProblem("tp-8", 15, "3sum", "3Sum", "Medium", "two-pointers", ["Array", "Two Pointers", "Sorting"], "Return all unique triplets summing to zero.", { secondaryPatterns: ["sorting"] }),
  mkProblem("tp-9", 11, "container-with-most-water", "Container With Most Water", "Medium", "two-pointers", ["Array", "Two Pointers", "Greedy"], "Find two lines trapping the maximum amount of water."),
  mkProblem("tp-10", 42, "trapping-rain-water", "Trapping Rain Water", "Hard", "two-pointers", ["Array", "Two Pointers", "Stack"], "Compute total trapped rainwater between elevation bars.", { secondaryPatterns: ["stack", "prefix-sum"] }),

  // ===================== 5. SLIDING WINDOW (6E / 3M / 1H) =====================
  mkProblem("sw-1", 643, "maximum-average-subarray-i", "Maximum Average Subarray I", "Easy", "sliding-window", ["Array", "Sliding Window"], "Find contiguous subarray of length k with the maximum average."),
  mkProblem("sw-2", 1876, "substrings-of-size-three-with-distinct-characters", "Substrings of Size Three with Distinct Characters", "Easy", "sliding-window", ["String", "Sliding Window"], "Count substrings of length 3 where all characters are unique."),
  mkProblem("sw-3", 219, "contains-duplicate-ii", "Contains Duplicate II", "Easy", "sliding-window", ["Array", "Hash Set"], "Check if duplicate values appear within distance k.", { secondaryPatterns: ["hashing"] }),
  mkProblem("sw-4", 1984, "minimum-difference-between-highest-and-lowest-of-k-scores", "Minimum Difference Between Highest and Lowest of K Scores", "Easy", "sliding-window", ["Array", "Sorting"], "Sort and slide a window of size k to minimize max - min.", { secondaryPatterns: ["sorting"] }),
  mkProblem("sw-5", 2269, "find-the-k-beauty-of-a-number", "Find the K-Beauty of a Number", "Easy", "sliding-window", ["String", "Sliding Window"], "Count length-k digit substrings that divide the integer num."),
  mkProblem("sw-6", 2379, "minimum-recolors-to-get-k-consecutive-black-blocks", "Minimum Recolors to Get K Consecutive Black Blocks", "Easy", "sliding-window", ["String", "Sliding Window"], "Find minimum 'W' blocks inside any fixed window of size k."),
  mkProblem("sw-7", 3, "longest-substring-without-repeating-characters", "Longest Substring Without Repeating Characters", "Medium", "sliding-window", ["String", "Hash Table"], "Length of longest substring containing no duplicate characters.", { secondaryPatterns: ["hashing"] }),
  mkProblem("sw-8", 209, "minimum-size-subarray-sum", "Minimum Size Subarray Sum", "Medium", "sliding-window", ["Array", "Sliding Window"], "Smallest contiguous subarray of positive ints with sum >= target."),
  mkProblem("sw-9", 424, "longest-repeating-character-replacement", "Longest Repeating Character Replacement", "Medium", "sliding-window", ["String", "Sliding Window"], "Longest substring convertible to one letter with at most k replacements."),
  mkProblem("sw-10", 76, "minimum-window-substring", "Minimum Window Substring", "Hard", "sliding-window", ["String", "Hash Table"], "Smallest substring of s containing all characters of t."),
  // Extra Practice for Sliding Window
  mkProblem("sw-ex1", 567, "permutation-in-string", "Permutation in String", "Medium", "sliding-window", ["String", "Sliding Window"], "Check if s2 contains any permutation of s1.", { section: "extra-intermediate" }),
  mkProblem("sw-ex2", 438, "find-all-anagrams-in-a-string", "Find All Anagrams in a String", "Medium", "sliding-window", ["String", "Sliding Window"], "Return all start indices of s1's anagrams in s2.", { section: "extra-intermediate" }),

  // ===================== 6. PREFIX SUM (6E / 3M / 1H) =====================
  mkProblem("ps-1", 303, "range-sum-query-immutable", "Range Sum Query - Immutable", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Precompute prefix sums to answer multiple range sum queries in O(1)."),
  mkProblem("ps-2", 724, "find-pivot-index", "Find Pivot Index", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Find leftmost index where left sum strictly equals right sum."),
  mkProblem("ps-3", 1732, "find-the-highest-altitude", "Find the Highest Altitude", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Find highest point reached by accumulating altitude gain deltas."),
  mkProblem("ps-4", 1413, "minimum-value-to-get-positive-step-by-step-sum", "Minimum Value to Get Positive Step by Step Sum", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Find smallest positive start value keeping every prefix sum >= 1."),
  mkProblem("ps-5", 1991, "find-the-middle-index-in-array", "Find the Middle Index in Array", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Return the leftmost equilibrium index where left and right totals match."),
  mkProblem("ps-6", 2574, "left-and-right-sum-differences", "Left and Right Sum Differences", "Easy", "prefix-sum", ["Array", "Prefix Sum"], "Build array of |leftSum[i] - rightSum[i]|."),
  mkProblem("ps-7", 560, "subarray-sum-equals-k", "Subarray Sum Equals K", "Medium", "prefix-sum", ["Array", "Hash Table"], "Count contiguous subarrays summing to k (includes negatives!).", { secondaryPatterns: ["hashing"] }),
  mkProblem("ps-8", 525, "contiguous-array", "Contiguous Array", "Medium", "prefix-sum", ["Array", "Hash Table"], "Longest subarray with equal count of 0s and 1s.", { secondaryPatterns: ["hashing"] }),
  mkProblem("ps-9", 974, "subarray-sums-divisible-by-k", "Subarray Sums Divisible by K", "Medium", "prefix-sum", ["Array", "Prefix Sum"], "Count subarrays whose sum is divisible by k using normalized remainders.", { secondaryPatterns: ["hashing"] }),
  mkProblem("ps-10", 1074, "number-of-submatrices-that-sum-to-target", "Number of Submatrices That Sum to Target", "Hard", "prefix-sum", ["Matrix", "Hash Table"], "Extend 1D Subarray Sum Equals K to 2D submatrices.", { secondaryPatterns: ["matrix-traversal", "hashing"] }),

  // ===================== 7. SORTING (6E / 3M / 1H) =====================
  mkProblem("so-1", 88, "merge-sorted-array", "Merge Sorted Array", "Easy", "sorting", ["Array", "Two Pointers"], "Merge nums2 into nums1 in sorted order in-place.", { secondaryPatterns: ["two-pointers"] }),
  mkProblem("so-2", 169, "majority-element", "Majority Element", "Easy", "sorting", ["Array", "Sorting"], "Find the element appearing more than n/2 times."),
  mkProblem("so-3", 268, "missing-number", "Missing Number", "Easy", "sorting", ["Array", "Bit Manipulation"], "Find the missing integer from [0..n].", { secondaryPatterns: ["bit-manipulation"] }),
  mkProblem("so-4", 1200, "minimum-absolute-difference", "Minimum Absolute Difference", "Easy", "sorting", ["Array", "Sorting"], "Return all pairs having the minimum absolute difference."),
  mkProblem("so-5", 1051, "height-checker", "Height Checker", "Easy", "sorting", ["Array", "Counting Sort"], "Count indices where heights differ from sorted expected order."),
  mkProblem("so-6", 1356, "sort-integers-by-the-number-of-1-bits", "Sort Integers by The Number of 1 Bits", "Easy", "sorting", ["Sorting", "Bit Manipulation"], "Sort with a custom comparator using popcount then value.", { secondaryPatterns: ["bit-manipulation"] }),
  mkProblem("so-7", 56, "merge-intervals", "Merge Intervals", "Medium", "sorting", ["Array", "Intervals"], "Sort by start time and merge all overlapping intervals.", { secondaryPatterns: ["greedy"] }),
  mkProblem("so-8", 75, "sort-colors", "Sort Colors", "Medium", "sorting", ["Array", "Two Pointers"], "Sort 0s, 1s, and 2s in a single pass (Dutch National Flag).", { secondaryPatterns: ["two-pointers"] }),
  mkProblem("so-9", 179, "largest-number", "Largest Number", "Medium", "sorting", ["String", "Custom Comparator"], "Arrange integers to form the largest possible concatenated number."),
  mkProblem("so-10", 164, "maximum-gap", "Maximum Gap", "Hard", "sorting", ["Array", "Bucket Sort"], "Find maximum difference between successive sorted elements in O(n)."),

  // ===================== 8. BINARY SEARCH (6E / 3M / 1H) =====================
  mkProblem("bs-1", 704, "binary-search", "Binary Search", "Easy", "binary-search", ["Array", "Binary Search"], "Classic O(log n) target lookup in a sorted array."),
  mkProblem("bs-2", 35, "search-insert-position", "Search Insert Position", "Easy", "binary-search", ["Array", "Binary Search"], "Return target index or where it should be inserted (lower bound)."),
  mkProblem("bs-3", 278, "first-bad-version", "First Bad Version", "Easy", "binary-search", ["Binary Search"], "Find the first failing version using minimal API calls."),
  mkProblem("bs-4", 374, "guess-number-higher-or-lower", "Guess Number Higher or Lower", "Easy", "binary-search", ["Binary Search"], "Locate the picked number from 1..n in O(log n) guesses."),
  mkProblem("bs-5", 69, "sqrtx", "Sqrt(x)", "Easy", "binary-search", ["Math", "Binary Search"], "Compute integer floor square root using binary search on answer."),
  mkProblem("bs-6", 744, "find-smallest-letter-greater-than-target", "Find Smallest Letter Greater Than Target", "Easy", "binary-search", ["Array", "Binary Search"], "Circular upper-bound lookup over sorted characters."),
  mkProblem("bs-7", 34, "find-first-and-last-position-of-element-in-sorted-array", "Find First and Last Position of Element in Sorted Array", "Medium", "binary-search", ["Array", "Binary Search"], "Find starting and ending indices of target in O(log n)."),
  mkProblem("bs-8", 33, "search-in-rotated-sorted-array", "Search in Rotated Sorted Array", "Medium", "binary-search", ["Array", "Binary Search"], "Search a target in a rotated distinct sorted array in O(log n)."),
  mkProblem("bs-9", 875, "koko-eating-bananas", "Koko Eating Bananas", "Medium", "binary-search", ["Array", "BS on Answer"], "Find minimum eating speed finishing all piles within h hours."),
  mkProblem("bs-10", 4, "median-of-two-sorted-arrays", "Median of Two Sorted Arrays", "Hard", "binary-search", ["Array", "Binary Search"], "Partition two sorted arrays in O(log(min(m,n))) to find median."),
  mkProblem("bs-ex1", 1011, "capacity-to-ship-packages-within-d-days", "Capacity To Ship Packages Within D Days", "Medium", "binary-search", ["BS on Answer"], "Find minimum ship weight capacity to ship within given days.", { section: "extra-intermediate" }),
  mkProblem("bs-ex2", 74, "search-a-2d-matrix", "Search a 2D Matrix", "Medium", "binary-search", ["Matrix", "Binary Search"], "Binary search a globally sorted matrix in O(log(m*n)).", { section: "extra-beginner", secondaryPatterns: ["matrix-traversal"] }),

  // ===================== 9. STACK (6E / 3M / 1H) =====================
  mkProblem("st-1", 20, "valid-parentheses", "Valid Parentheses", "Easy", "stack", ["String", "Stack"], "Verify every opening bracket is matched in proper LIFO order."),
  mkProblem("st-2", 1047, "remove-all-adjacent-duplicates-in-string", "Remove All Adjacent Duplicates In String", "Easy", "stack", ["String", "Stack"], "Repeatedly cancel matching adjacent letters using a stack."),
  mkProblem("st-3", 496, "next-greater-element-i", "Next Greater Element I", "Easy", "stack", ["Array", "Monotonic Stack"], "Precompute next greater values using a monotonic decreasing stack.", { secondaryPatterns: ["hashing"] }),
  mkProblem("st-4", 844, "backspace-string-compare", "Backspace String Compare", "Easy", "stack", ["String", "Stack"], "Compare two strings after applying '#' backspace edits.", { secondaryPatterns: ["two-pointers"] }),
  mkProblem("st-5", 1614, "maximum-nesting-depth-of-the-parentheses", "Maximum Nesting Depth of the Parentheses", "Easy", "stack", ["String", "Stack"], "Track max open parenthesis depth across a valid expression."),
  mkProblem("st-6", 682, "baseball-game", "Baseball Game", "Easy", "stack", ["Array", "Stack"], "Simulate score operations with C (pop), D (double), + (sum top 2)."),
  mkProblem("st-7", 155, "min-stack", "Min Stack", "Medium", "stack", ["Design", "Stack"], "Design a stack supporting push, pop, top, and getMin in O(1)."),
  mkProblem("st-8", 739, "daily-temperatures", "Daily Temperatures", "Medium", "stack", ["Array", "Monotonic Stack"], "For each day, find how many days until a warmer temperature."),
  mkProblem("st-9", 150, "evaluate-reverse-polish-notation", "Evaluate Reverse Polish Notation", "Medium", "stack", ["Array", "Stack"], "Evaluate a postfix arithmetic expression using a stack."),
  mkProblem("st-10", 84, "largest-rectangle-in-histogram", "Largest Rectangle in Histogram", "Hard", "stack", ["Array", "Monotonic Stack"], "Find largest rectangular area in histogram bars in O(n)."),

  // ===================== 10. QUEUE (6E / 3M / 1H) =====================
  mkProblem("qu-1", 933, "number-of-recent-calls", "Number of Recent Calls", "Easy", "queue", ["Design", "Queue"], "Count requests received in the sliding window [t - 3000, t]."),
  mkProblem("qu-2", 225, "implement-stack-using-queues", "Implement Stack using Queues", "Easy", "queue", ["Design", "Queue"], "Simulate LIFO stack operations using FIFO queue(s)."),
  mkProblem("qu-3", 232, "implement-queue-using-stacks", "Implement Queue using Stacks", "Easy", "queue", ["Design", "Stack"], "Simulate FIFO queue operations in amortized O(1) using two stacks.", { secondaryPatterns: ["stack"] }),
  mkProblem("qu-4", 1700, "number-of-students-unable-to-eat-lunch", "Number of Students Unable to Eat Lunch", "Easy", "queue", ["Queue", "Simulation"], "Simulate student queue cycling around sandwich preferences."),
  mkProblem("qu-5", 2073, "time-needed-to-buy-tickets", "Time Needed to Buy Tickets", "Easy", "queue", ["Queue", "Simulation"], "Determine seconds until person k finishes buying tickets."),
  mkProblem("qu-6", 1046, "last-stone-weight", "Last Stone Weight", "Easy", "queue", ["Heap", "Priority Queue"], "Repeatedly smash the two heaviest stones using a max-heap."),
  mkProblem("qu-7", 622, "design-circular-queue", "Design Circular Queue", "Medium", "queue", ["Design", "Queue"], "Implement fixed-size ring buffer circular queue with modulo indexing."),
  mkProblem("qu-8", 649, "dota2-senate", "Dota2 Senate", "Medium", "queue", ["Queue", "Greedy"], "Simulate round-by-round voting bans with two queues."),
  mkProblem("qu-9", 215, "kth-largest-element-in-an-array", "Kth Largest Element in an Array", "Medium", "queue", ["Heap", "Priority Queue"], "Find kth largest element using a bounded min-heap of size k.", { secondaryPatterns: ["divide-and-conquer"] }),
  mkProblem("qu-10", 239, "sliding-window-maximum", "Sliding Window Maximum", "Hard", "queue", ["Deque", "Monotonic Queue"], "Track max inside every size-k window in O(n) using a monotonic deque.", { secondaryPatterns: ["sliding-window"] }),
];
