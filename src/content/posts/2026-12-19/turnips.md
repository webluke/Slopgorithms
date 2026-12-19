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

Your village in a farming game has just acquired a cellar. It holds exactly one crate of turnips. The previous tenant used it for a single decorative mushroom, so this feels like progress.

You’re replaying a week with the market prices written down. You can buy one crate, store it overnight and sell it on any later day. After that the merchant goes on vacation. You can also leave the cellar empty if the whole business looks like a waste of time.

From Monday through Saturday the prices in coins were `[7, 9, 2, 5, 1, 4]`. Your brother insists Tuesday was the day to sell because the merchant was offering nine coins. You suspect you can do better. What’s the most you could have cleared in one trade?

## 2. How the algorithm works

Carry a little price tag in your pocket. Every time you see a cheaper crate, cross out the old price and write down the new one. Beside the till, keep a separate scrap of paper with the best profit you could have made so far.

The pocket tag answers a very specific question. If you sell today, how cheaply could you have bought the crate beforehand? That’s the useful shortcut in Best Time to Buy and Sell Stock.

1. Put Monday’s price on the tag and write zero on the scrap.
2. Visit each later day in order.
3. Take the tag price out of today’s offer to see what you’d keep.
4. Record the profit if it beats your best.
5. Lower the tag if today offers a cheaper purchase for a future sale.

Monday puts seven in your pocket. Tuesday offers nine, leaving two coins after the purchase. Your brother has a point.

Wednesday offers two. Selling a seven-coin crate now would hurt. Keep the record of two coins and change the tag to two. Those two identical numbers are doing completely different jobs.

Thursday offers five. With Wednesday’s cheap crate you’d pocket three, so the scrap gets an update. Friday brings the price down to one. Change the tag again. The three stays on the scrap.

Here’s the catch with Friday’s bargain. On paper you can see a one and a nine and imagine walking away with eight coins. By the time you can buy for one, Tuesday’s generous offer is several days gone.

Saturday’s four leaves three after Friday’s purchase. That ties the Wednesday to Thursday trade. You can take either deal, but adding the two profits would require a second visit from a merchant who’s already packed his sandals.

The exact output is `3`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A game’s weekly recap can show the best missed deal this way. One extra day means one extra comparison round. The tag and scrap stay the same size.
- **Common mistake:** Forcing a purchase makes a falling market look worse than it is. With prices of seven, five and two, the scrap stays at zero throughout.
- **Real-world tweaks:** Keep the purchase day on the tag. Copy it together with the sale day whenever the record improves, before a later bargain wipes the tag clean.
- **Try this:** Give the merchant a one-coin selling fee. Deduct it when you check each offer and see whether Tuesday still loses.
