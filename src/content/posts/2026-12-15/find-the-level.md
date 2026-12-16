---
title: "Find the First Hard Level"
algorithm: "Binary Search"
date: 2026-12-15
createdAt: "2026-12-16T00:44:29.721Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎮"
description: "Locate the first level above your skill rating in a sorted campaign."
code:
  csharp: |
    static int FirstHard(int[] levels, int score)
    {
        int lo = 0, hi = levels.Length;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (levels[mid] > score) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
  cpp: |
    #include <algorithm>
    #include <vector>

    int firstHard(const std::vector<int>& levels, int score) {
        auto it = std::upper_bound(levels.begin(), levels.end(), score);
        return it - levels.begin();
    }
  java: |
    static int firstHard(int[] levels, int score) {
        int lo = 0, hi = levels.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (levels[mid] > score) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
  kotlin: |
    fun firstHard(levels: IntArray, score: Int): Int {
        var lo = 0
        var hi = levels.size
        while (lo < hi) {
            val mid = lo + (hi - lo) / 2
            if (levels[mid] > score) hi = mid
            else lo = mid + 1
        }
        return lo
    }
  typescript: |
    function firstHard(levels: number[], score: number): number {
        let lo = 0, hi = levels.length;
        while (lo < hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (levels[mid] > score) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
  python: |
    from bisect import bisect_right

    def first_hard(levels, score):
        return bisect_right(levels, score)
  swift: |
    func firstHard(_ levels: [Int], _ score: Int) -> Int {
        var lo = 0, hi = levels.count
        while lo < hi {
            let mid = lo + (hi - lo) / 2
            if levels[mid] > score { hi = mid }
            else { lo = mid + 1 }
        }
        return lo
    }
  go: |
    func firstHard(levels []int, score int) int {
        lo, hi := 0, len(levels)
        for lo < hi {
            mid := lo + (hi-lo)/2
            if levels[mid] > score {
                hi = mid
            } else {
                lo = mid + 1
            }
        }
        return lo
    }
  vb: |
    Function FirstHard(levels As Integer(), score As Integer) As Integer
        Dim lo As Integer = 0
        Dim hi As Integer = levels.Length
        While lo < hi
            Dim mid As Integer = lo + (hi - lo) \ 2
            If levels(mid) > score Then
                hi = mid
            Else
                lo = mid + 1
            End If
        End While
        Return lo
    End Function
  rust: |
    fn first_hard(levels: &[i32], score: i32) -> usize {
        levels.partition_point(|&rating| rating <= score)
    }
---

## 1. The real-world problem

Your game starts with a hundred practice levels. Difficulty ratings rise or stay the same. You want to skip straight to the first level whose rating beats your score.

## 2. How the algorithm works

Search the half-open range `[lo, hi)`. If the middle rating beats your score, keep that index as a possible answer by moving the upper boundary there. Otherwise discard everything through the middle. When the bounds meet, that index is the answer.

For `[1, 3, 3, 8]` and a score of 3, the answer is index 3. Equal ratings are still practice. If nothing qualifies, return the length.

## 4. Why it's useful & real-world tweaks

Each comparison halves the remaining range, so the search costs O(log n) time and O(1) space. The same upper-bound operation finds the first departure after a given time. For an inclusive cutoff, change the comparison to `>=`.
