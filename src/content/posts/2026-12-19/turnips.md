---
title: "The Trouble with Tuesday’s Turnips"
algorithm: "Best Time to Buy and Sell Stock"
date: 2026-12-19
createdAt: "2026-12-19T04:31:50.333Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🥬"
description: "A week of market prices hides a better trade than the one with the highest sale price."
code:
  csharp: |
    static int profit(int[] prices) {
        if (prices.Length == 0) {
            return 0;
        }
        int low = prices[0];
        int best = 0;
        int i = 1;
        while (i < prices.Length) {
            int gain = prices[i] - low;
            if (gain > best) {
                best = gain;
            }
            if (prices[i] < low) {
                low = prices[i];
            }
            i = i + 1;
        }
        return best;
    }
  cpp: |
    #include <vector>
    int profit(const std::vector<int>& prices) {
        if (static_cast<int>(prices.size()) == 0) {
            return 0;
        }
        int low = prices[0];
        int best = 0;
        int i = 1;
        while (i < static_cast<int>(prices.size())) {
            int gain = prices[i] - low;
            if (gain > best) {
                best = gain;
            }
            if (prices[i] < low) {
                low = prices[i];
            }
            i = i + 1;
        }
        return best;
    }
  java: |
    static int profit(int[] prices) {
        if (prices.length == 0) {
            return 0;
        }
        int low = prices[0];
        int best = 0;
        int i = 1;
        while (i < prices.length) {
            int gain = prices[i] - low;
            if (gain > best) {
                best = gain;
            }
            if (prices[i] < low) {
                low = prices[i];
            }
            i = i + 1;
        }
        return best;
    }
  kotlin: |
    fun profit(prices: IntArray): Int {
        if (prices.size == 0) {
            return 0
        }
        var low = prices[0]
        var best = 0
        var i = 1
        while (i < prices.size) {
            var gain = prices[i] - low
            if (gain > best) {
                best = gain
            }
            if (prices[i] < low) {
                low = prices[i]
            }
            i = i + 1
        }
        return best
    }
  typescript: |
    function profit(prices: number[]): number {
        if (prices.length == 0) {
            return 0;
        }
        let low = prices[0];
        let best = 0;
        let i = 1;
        while (i < prices.length) {
            let gain = prices[i] - low;
            if (gain > best) {
                best = gain;
            }
            if (prices[i] < low) {
                low = prices[i];
            }
            i = i + 1;
        }
        return best;
    }
  python: |
    def profit(prices: list[int]) -> int:
        if len(prices) == 0:
            return 0
        low = prices[0]
        best = 0
        i = 1
        while i < len(prices):
            gain = prices[i] - low
            if gain > best:
                best = gain
            if prices[i] < low:
                low = prices[i]
            i = i + 1
        return best
  swift: |
    func profit(_ prices: [Int]) -> Int {
        if prices.count == 0 {
            return 0
        }
        var low = prices[0]
        var best = 0
        var i = 1
        while i < prices.count {
            let gain = prices[i] - low
            if gain > best {
                best = gain
            }
            if prices[i] < low {
                low = prices[i]
            }
            i = i + 1
        }
        return best
    }
  go: |
    func profit(prices []int) int {
        if len(prices) == 0 {
            return 0
        }
        low := prices[0]
        best := 0
        i := 1
        for i < len(prices) {
            gain := prices[i] - low
            if gain > best {
                best = gain
            }
            if prices[i] < low {
                low = prices[i]
            }
            i = i + 1
        }
        return best
    }
  vb: |
    Function profit(prices As Integer()) As Integer
        If prices.Length = 0 Then
            Return 0
        End If
        Dim low = prices(0)
        Dim best = 0
        Dim i = 1
        While i < prices.Length
            Dim gain = prices(i) - low
            If gain > best Then
                best = gain
            End If
            If prices(i) < low Then
                low = prices(i)
            End If
            i = i + 1
        End While
        Return best
    End Function
  rust: |
    fn profit(prices: &[usize]) -> usize {
        if prices.len() == 0 {
            return 0;
        }
        let mut low = prices[0];
        let mut best = 0;
        let mut i = 1;
        while i < prices.len() {
            let gain = prices[i].saturating_sub(low);
            if gain > best {
                best = gain;
            }
            if prices[i] < low {
                low = prices[i];
            }
            i = i + 1;
        }
        return best;
    }
---

## 1. The real-world problem

Tuesday’s turnip price was the highest of the week. Your brother says that settles when you should have sold. Before you replay the week in your farming game, you’d like to check what you’d actually have earned.

The prices from Monday through Saturday were `[7, 9, 2, 5, 1, 4]` coins per crate. You can buy 1 crate and sell it on a later day. You can also skip the trade and keep your coins.

What’s the best profit you can make? Tuesday’s offer of 9 sounds good until you remember what the crate cost on Monday.

## 2. How the algorithm works

Keep the lowest earlier price and the best profit so far because the lowest earlier price gives you the most you could earn by selling today.

1. Start with Monday’s price as the lowest earlier price and 0 as the best profit.
2. Starting on Tuesday, subtract the lowest earlier price from today’s price.
3. If the profit from selling today beats the best profit, update the best profit.
4. If today’s price is lower, save it as the lowest earlier price for tomorrow.
5. Repeat through Saturday and report the best profit.

Here’s how the week plays out. The lowest earlier price in each row is the one available **before** that day’s sale.

| Sale day | Price | Lowest earlier price | Profit if sold | Best profit |
| --- | --- | --- | --- | --- |
| Tuesday | 9 | 7 | 2 | 2 |
| Wednesday | 2 | 7 | -5 | 2 |
| Thursday | 5 | 2 | 3 | 3 |
| Friday | 1 | 2 | -1 | 3 |
| Saturday | 4 | 1 | 3 | 3 |

Wednesday’s price of 2 makes for a terrible sale and a great purchase. By Thursday you can sell for just 5 and still earn 3 coins, beating Tuesday’s profit of 2.

Friday’s price of 1 is even better for buying, but the only sale left is Saturday at 4. That earns another possible profit of 3. You can choose either trade. Adding them together would require buying twice.

If prices fell every day, say `[7, 5, 2]`, selling on day 2 would lose 2 coins. Buying at 5 and selling on day 3 would lose 3. The best profit stays at 0 because you can skip the trade.

For the original week, the exact output is `3`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A game’s market recap can check each new price as it arrives. A longer season adds one round per day, and you still only need to remember the lowest earlier price and the best profit.
- **Common mistake:** Pairing Friday’s 1 with Tuesday’s 9 gives an impossible profit of 8. You’d have to sell before buying.
- **Try this:** Record the purchase day alongside the lowest earlier price. When the best profit improves, save both trade dates so you can replay the deal.
