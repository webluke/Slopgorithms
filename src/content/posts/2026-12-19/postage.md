---
title: "Leave Room for the Address"
algorithm: "Minimum Coin Change"
date: 2026-12-19
createdAt: "2026-12-19T04:32:08.911Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "✉️"
description: "Fit six cents of postage beside a hand-painted whale using the fewest stamps in the drawer."
code:
  csharp: |
    static int stamps(int amount) {
        int[] cost = new int[amount + 1];
        int i = 1;
        while (i <= amount) {
            cost[i] = cost[i - 1] + 1;
            if (i >= 3 && cost[i - 3] + 1 < cost[i]) {
                cost[i] = cost[i - 3] + 1;
            }
            if (i >= 4 && cost[i - 4] + 1 < cost[i]) {
                cost[i] = cost[i - 4] + 1;
            }
            i = i + 1;
        }
        return cost[amount];
    }
  cpp: |
    #include <vector>
    int stamps(int amount) {
        std::vector<int> cost(amount + 1);
        int i = 1;
        while (i <= amount) {
            cost[i] = cost[i - 1] + 1;
            if (i >= 3 && cost[i - 3] + 1 < cost[i]) {
                cost[i] = cost[i - 3] + 1;
            }
            if (i >= 4 && cost[i - 4] + 1 < cost[i]) {
                cost[i] = cost[i - 4] + 1;
            }
            i = i + 1;
        }
        return cost[amount];
    }
  java: |
    static int stamps(int amount) {
        int[] cost = new int[amount + 1];
        int i = 1;
        while (i <= amount) {
            cost[i] = cost[i - 1] + 1;
            if (i >= 3 && cost[i - 3] + 1 < cost[i]) {
                cost[i] = cost[i - 3] + 1;
            }
            if (i >= 4 && cost[i - 4] + 1 < cost[i]) {
                cost[i] = cost[i - 4] + 1;
            }
            i = i + 1;
        }
        return cost[amount];
    }
  kotlin: |
    fun stamps(amount: Int): Int {
        val cost = IntArray(amount + 1)
        var i = 1
        while (i <= amount) {
            cost[i] = cost[i - 1] + 1
            if (i >= 3 && cost[i - 3] + 1 < cost[i]) {
                cost[i] = cost[i - 3] + 1
            }
            if (i >= 4 && cost[i - 4] + 1 < cost[i]) {
                cost[i] = cost[i - 4] + 1
            }
            i = i + 1
        }
        return cost[amount]
    }
  typescript: |
    function stamps(amount: number): number {
        const cost = new Array<number>(amount + 1).fill(0);
        let i = 1;
        while (i <= amount) {
            cost[i] = cost[i - 1] + 1;
            if (i >= 3 && cost[i - 3] + 1 < cost[i]) {
                cost[i] = cost[i - 3] + 1;
            }
            if (i >= 4 && cost[i - 4] + 1 < cost[i]) {
                cost[i] = cost[i - 4] + 1;
            }
            i = i + 1;
        }
        return cost[amount];
    }
  python: |
    def stamps(amount: int) -> int:
        cost = [0] * (amount + 1)
        i = 1
        while i <= amount:
            cost[i] = cost[i - 1] + 1
            if i >= 3 and cost[i - 3] + 1 < cost[i]:
                cost[i] = cost[i - 3] + 1
            if i >= 4 and cost[i - 4] + 1 < cost[i]:
                cost[i] = cost[i - 4] + 1
            i = i + 1
        return cost[amount]
  swift: |
    func stamps(_ amount: Int) -> Int {
        var cost = Array(repeating: 0, count: amount + 1)
        var i = 1
        while i <= amount {
            cost[i] = cost[i - 1] + 1
            if i >= 3 && cost[i - 3] + 1 < cost[i] {
                cost[i] = cost[i - 3] + 1
            }
            if i >= 4 && cost[i - 4] + 1 < cost[i] {
                cost[i] = cost[i - 4] + 1
            }
            i = i + 1
        }
        return cost[amount]
    }
  go: |
    func stamps(amount int) int {
        cost := make([]int, amount + 1)
        i := 1
        for i <= amount {
            cost[i] = cost[i - 1] + 1
            if i >= 3 && cost[i - 3] + 1 < cost[i] {
                cost[i] = cost[i - 3] + 1
            }
            if i >= 4 && cost[i - 4] + 1 < cost[i] {
                cost[i] = cost[i - 4] + 1
            }
            i = i + 1
        }
        return cost[amount]
    }
  vb: |
    Function stamps(amount As Integer) As Integer
        Dim cost(amount) As Integer
        Dim i = 1
        While i <= amount
            cost(i) = cost(i - 1) + 1
            If i >= 3 AndAlso cost(i - 3) + 1 < cost(i) Then
                cost(i) = cost(i - 3) + 1
            End If
            If i >= 4 AndAlso cost(i - 4) + 1 < cost(i) Then
                cost(i) = cost(i - 4) + 1
            End If
            i = i + 1
        End While
        Return cost(amount)
    End Function
  rust: |
    fn stamps(amount: usize) -> usize {
        let mut cost = vec![0; amount + 1];
        let mut i = 1;
        while i <= amount {
            cost[i] = cost[i - 1] + 1;
            if i >= 3 && cost[i - 3] + 1 < cost[i] {
                cost[i] = cost[i - 3] + 1;
            }
            if i >= 4 && cost[i - 4] + 1 < cost[i] {
                cost[i] = cost[i - 4] + 1;
            }
            i = i + 1;
        }
        return cost[amount];
    }
---

## 1. The real-world problem

Your niece painted a whale across the front of a postcard for the classroom post office. There’s room for 2 stamps between the whale’s hat and the address. Can you fit exactly 6 cents of postage in that space?

The available stamp values are `[1, 3, 4]` cents, and you have plenty of each. Start with a 4-cent stamp and you’ll need 2 more stamps worth 1 cent each. That’s 3 stamps, and the whale is about to lose its hat.

You’d like to know the fewest stamps that can pay the exact amount.

## 2. How the algorithm works

Keep the minimum stamp count for each amount because choosing the last stamp leaves a smaller amount whose minimum count you already know.

1. Record a minimum count of 0 stamps for 0 cents.
2. Work up from 1 cent to the target, 1 cent at a time.
3. Try each stamp that fits the current amount as the last stamp.
4. Subtract its value, look up the minimum count for the remaining amount, and add 1 for the last stamp.
5. Record the smallest count you found for the current amount.

For 1 cent you need 1 stamp. For 2 cents you need 2 singles. At 3 cents you can use a single 3-cent stamp, so the minimum count drops to 1. At 4 cents it stays at 1.

For 5 cents, finishing with a 1 leaves 4 cents, which takes 1 stamp. That’s 2 stamps altogether. Finishing with a 3 leaves 2 singles, for 3 stamps altogether. Finishing with a 4 leaves 1 single, tying the minimum count of 2.

Now compare the choices for 6 cents.

| Last stamp | Cents remaining | Minimum count for remainder | Total stamps |
| --- | --- | --- | --- |
| 1 | 5 | 2 | 3 |
| 3 | 3 | 1 | 2 |
| 4 | 2 | 2 | 3 |

The smaller 3-cent stamp leaves exactly enough postage for another 3-cent stamp. That’s why it beats the 4-cent stamp here. Every possible combination ends with a stamp in the table, so those rows cover all the choices.

The exact output is `2`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A postage kiosk can use this calculation to dispense stamps. With the same denominations, doubling the target roughly doubles the work and the number of counts stored.
- **Common mistake:** The calculation assumes an unlimited supply. If the drawer holds only one 3-cent stamp, the winning pair is unavailable.
- **Try this:** Extend the counts through 8 cents. Check whether a pair of 4-cent stamps earns its place on the return postcard.
