---
title: "The Pizza Rush"
algorithm: "Sliding Window"
date: 2026-12-15
createdAt: "2026-12-16T00:44:29.676Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🍕"
description: "Find the busiest hour at a pizza shop from quarter-hour order counts."
code:
  csharp: |
    static int Peak(int[] orders)
    {
        int sum = 0, best = 0;
        for (int i = 0; i < orders.Length; i++)
        {
            sum += orders[i];
            if (i >= 4) sum -= orders[i - 4];
            if (i >= 3) best = System.Math.Max(best, sum);
        }
        return best;
    }
  cpp: |
    #include <vector>
    #include <algorithm>

    int peak(const std::vector<int>& orders) {
        int sum = 0, best = 0;
        for (size_t i = 0; i < orders.size(); ++i) {
            sum += orders[i];
            if (i >= 4) sum -= orders[i - 4];
            if (i >= 3) best = std::max(best, sum);
        }
        return best;
    }
  java: |
    static int peak(int[] orders) {
        int sum = 0, best = 0;
        for (int i = 0; i < orders.length; i++) {
            sum += orders[i];
            if (i >= 4) sum -= orders[i - 4];
            if (i >= 3) best = Math.max(best, sum);
        }
        return best;
    }
  kotlin: |
    fun peak(orders: IntArray): Int {
        var sum = 0
        var best = 0
        for (i in orders.indices) {
            sum += orders[i]
            if (i >= 4) sum -= orders[i - 4]
            if (i >= 3) best = maxOf(best, sum)
        }
        return best
    }
  typescript: |
    function peak(orders: number[]): number {
        let sum = 0, best = 0;
        orders.forEach((count, i) => {
            sum += count;
            if (i >= 4) sum -= orders[i - 4];
            if (i >= 3) best = Math.max(best, sum);
        });
        return best;
    }
  python: |
    def peak(orders):
        total = best = 0
        for i, count in enumerate(orders):
            total += count
            if i >= 4:
                total -= orders[i - 4]
            if i >= 3:
                best = max(best, total)
        return best
  swift: |
    func peak(_ orders: [Int]) -> Int {
        var sum = 0, best = 0
        for i in orders.indices {
            sum += orders[i]
            if i >= 4 { sum -= orders[i - 4] }
            if i >= 3 { best = max(best, sum) }
        }
        return best
    }
  go: |
    func peak(orders []int) int {
        sum, best := 0, 0
        for i, count := range orders {
            if i >= 4 {
                sum -= orders[i-4]
            }
            sum += count
            if i >= 3 && sum > best {
                best = sum
            }
        }
        return best
    }
  vb: |
    Function Peak(orders As Integer()) As Integer
        Dim total As Integer = 0
        Dim best As Integer = 0
        For i As Integer = 0 To orders.Length - 1
            If i >= 4 Then total -= orders(i - 4)
            total += orders(i)
            If i >= 3 Then best = Math.Max(best, total)
        Next
        Return best
    End Function
  rust: |
    fn peak(orders: &[i32]) -> i32 {
        orders.windows(4)
            .map(|hour| hour.iter().sum::<i32>())
            .max()
            .unwrap_or(0)
    }
---

## 1. The real-world problem

You have one extra cook for exactly an hour. Sales come in 15-minute buckets, so a shift can start at 5:15 or 5:30 just as easily as 5:00. How many orders could that cook help with at peak demand?

## 2. How the algorithm works

Keep a running total of the last four buckets. Add each new count and remove the one that just fell out of the hour. Record the largest complete total. With `[2, 4, 1, 6, 8]`, the first hour has 13 orders. Sliding one step drops 2 and adds 8, bringing the peak to 19.

## 4. Why it's useful & real-world tweaks

One pass takes O(n) time and O(1) extra space. Counts are nonnegative and fewer than four readings return zero. To schedule the shift, save the start index `i - 3` each time the best total increases. Using a strict comparison keeps the earliest tie.
