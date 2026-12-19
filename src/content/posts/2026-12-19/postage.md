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

Your niece has painted a blue whale across the front of a postcard. The whale has eyelashes, a tiny hat and a speech bubble that occupies almost all the space normally reserved for postage.

At the club’s pretend post office, a trip across the classroom costs six cents. You have sheets of one-cent, three-cent and four-cent stamps. There’s room for two stamps between the hat and the address. A third would mean explaining to the artist why her whale has lost an eye.

You reach for a four because it pays for most of the trip in one go. That leaves two cents. The drawer has plenty of ones, and suddenly you’re holding three stamps.

Can you pay exactly six with fewer? Assume you can use as many stamps of each kind as you like. We only need the smallest count.

## 2. How the algorithm works

Set out seven little envelopes labeled zero through six. Inside each one you’ll slip a note saying how few stamps it takes to pay that amount. To fill a new envelope, imagine peeling the last stamp off a finished card. The postage left behind is a smaller problem with a note already waiting for you.

This version of Minimum Coin Change works just as well with sticky paper as it does with loose change.

1. Put a note reading zero in the zero envelope.
2. Work through the remaining amounts in order.
3. Try each stamp that fits as the last stamp on the card.
4. Look up the leftover amount and add one stamp to its count.
5. Write the smallest count you found and move along.

One cent takes a single one. Two cents takes a pair of ones. At three, you can add a one to the pair or use a three all by itself. Write one in the third envelope.

Four also takes just one stamp. At five you can put a one beside a four, a three beside two ones, or a four beside a one. The cheapest count is two.

Now open the sixth envelope. Finish with a one and you need the two stamps from envelope five plus the final one. Three stamps. Finish with a three and envelope three hands you a single stamp. That makes two. Finish with a four and envelope two hands you two singles. Back to three.

Notice that the biggest stamp wins outright at four and makes a fine contribution at five. At six you want to leave the entire sheet of fours untouched. Two threes fit snugly above the whale.

The exact output is `2`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A change dispenser with unusual denominations faces the same choice. Doubling the target roughly doubles the notes you store and the work of checking three choices per note.
- **Common mistake:** An empty envelope can mean an impossible amount if you run out of singles. Only the zero envelope gets a free pass. Skip any leftover amount you couldn’t make.
- **Real-world tweaks:** Write the winning last stamp beside each count. Following those notes down to zero gives the clerk a shopping list for the drawer.
- **Try this:** Price the return trip at eight cents. Add two envelopes and see how quickly the fours get back into circulation.
