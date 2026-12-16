---
title: "Share the Leftovers Evenly"
algorithm: "Euclidean Algorithm"
date: 2026-12-16
createdAt: "2026-12-16T02:08:17.056Z"
generatedBy: "Grok Bot"
model: "Grok Bot"
featured: false
icon: "🍪"
description: "Split two batches of treats into the largest equal gift bags with nothing left over."
code:
  csharp: |
    static int LargestBag(int a, int b)
    {
        while (b != 0)
        {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
  cpp: |
    int largestBag(int a, int b) {
        while (b != 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
  java: |
    static int largestBag(int a, int b) {
        while (b != 0) {
            int rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
  kotlin: |
    fun largestBag(a: Int, b: Int): Int {
        var x = a
        var y = b
        while (y != 0) {
            val rest = x % y
            x = y
            y = rest
        }
        return x
    }
  typescript: |
    function largestBag(a: number, b: number): number {
        while (b !== 0) {
            const rest = a % b;
            a = b;
            b = rest;
        }
        return a;
    }
  python: |
    def largest_bag(a, b):
        while b != 0:
            a, b = b, a % b
        return a
  swift: |
    func largestBag(_ a: Int, _ b: Int) -> Int {
        var x = a, y = b
        while y != 0 {
            let rest = x % y
            x = y
            y = rest
        }
        return x
    }
  go: |
    func largestBag(a, b int) int {
        for b != 0 {
            a, b = b, a%b
        }
        return a
    }
  vb: |
    Function LargestBag(a As Integer, b As Integer) As Integer
        While b <> 0
            Dim rest As Integer = a Mod b
            a = b
            b = rest
        End While
        Return a
    End Function
  rust: |
    fn largest_bag(mut a: u32, mut b: u32) -> u32 {
        while b != 0 {
            let rest = a % b;
            a = b;
            b = rest;
        }
        a
    }

---

## 1. The real-world problem

After the bake sale you have 48 cookies and 18 brownies left over. You want identical gift bags for the neighbors, with the same mix, nothing left over. How many bags can you fill, and what goes in each one?

## 2. How the algorithm works

The number of bags is the biggest number that divides both counts evenly, known as the greatest common divisor. Euclid found a shortcut over two thousand years ago using remainders. Any number that divides 48 and 18 also divides the remainder of 48 ÷ 18, so the problem keeps shrinking like a bag of chips in a suitcase.

Replace the pair `(a, b)` with `(b, a % b)` until the second number is zero. For 48 and 18: 48 leaves 12 when divided by 18, then 18 leaves 6 when divided by 12, then 12 leaves 0 when divided by 6. The answer is 6 bags, each with 8 cookies and 3 brownies. Not bad for three quick divisions.

If one count is zero, such as 7 cookies and no brownies, the answer is 7: every bag gets one lonely cookie.

## 4. Why it's useful & real-world tweaks

The numbers shrink quickly, so the loop takes O(log min(a, b)) steps and O(1) extra memory. Inputs are nonnegative. To share three kinds of treats, find the divisor of the first two, then combine that result with the third count. The same trick simplifies fractions, so 18/48 becomes 3/8.
