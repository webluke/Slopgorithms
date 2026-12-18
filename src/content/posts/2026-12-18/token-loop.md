---
title: "Where Should the Parade Start?"
algorithm: "Gas Station Algorithm"
date: 2026-12-18
createdAt: "2026-12-18T04:32:09.636Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🚲"
description: "Use the first empty pocket on a bike parade route to rule out several starting blocks at once."
code:
  csharp: |
    static int StartBlock(int[] changes) {
        int total = 0;
        int balance = 0;
        int candidate = 0;
        int i = 0;
        while (i < changes.Length) {
            total += changes[i];
            balance += changes[i];
            i += 1;
            if (balance < 0) {
                candidate = i;
                balance = 0;
            }
        }
        if (total < 0 || i == 0) {
            return -1;
        }
        return candidate;
    }
  cpp: |
    #include <vector>
    int startBlock(const std::vector<int>& changes) {
        int total = 0;
        int balance = 0;
        int candidate = 0;
        int i = 0;
        while (i < static_cast<int>(changes.size())) {
            total += changes[i];
            balance += changes[i];
            i += 1;
            if (balance < 0) {
                candidate = i;
                balance = 0;
            }
        }
        if (total < 0 || i == 0) {
            return -1;
        }
        return candidate;
    }
  java: |
    static int startBlock(int[] changes) {
        int total = 0;
        int balance = 0;
        int candidate = 0;
        int i = 0;
        while (i < changes.length) {
            total += changes[i];
            balance += changes[i];
            i += 1;
            if (balance < 0) {
                candidate = i;
                balance = 0;
            }
        }
        if (total < 0 || i == 0) {
            return -1;
        }
        return candidate;
    }
  kotlin: |
    fun startBlock(changes: IntArray): Int {
        var total = 0
        var balance = 0
        var candidate = 0
        var i = 0
        while (i < changes.size) {
            total += changes[i]
            balance += changes[i]
            i += 1
            if (balance < 0) {
                candidate = i
                balance = 0
            }
        }
        if (total < 0 || i == 0) {
            return -1
        }
        return candidate
    }
  typescript: |
    function startBlock(changes: number[]): number {
        let total = 0;
        let balance = 0;
        let candidate = 0;
        let i = 0;
        while (i < changes.length) {
            total += changes[i];
            balance += changes[i];
            i += 1;
            if (balance < 0) {
                candidate = i;
                balance = 0;
            }
        }
        if (total < 0 || i == 0) {
            return -1;
        }
        return candidate;
    }
  python: |
    def startBlock(changes):
        total = 0
        balance = 0
        candidate = 0
        i = 0
        while i < len(changes):
            total += changes[i]
            balance += changes[i]
            i += 1
            if balance < 0:
                candidate = i
                balance = 0
        if total < 0 or i == 0:
            return -1
        return candidate
  swift: |
    func startBlock(_ changes: [Int]) -> Int {
        var total = 0
        var balance = 0
        var candidate = 0
        var i = 0
        while i < changes.count {
            total += changes[i]
            balance += changes[i]
            i += 1
            if balance < 0 {
                candidate = i
                balance = 0
            }
        }
        if total < 0 || i == 0 {
            return -1
        }
        return candidate
    }
  go: |
    func startBlock(changes []int) int {
        total := 0
        balance := 0
        candidate := 0
        i := 0
        for i < len(changes) {
            total += changes[i]
            balance += changes[i]
            i += 1
            if balance < 0 {
                candidate = i
                balance = 0
            }
        }
        if total < 0 || i == 0 {
            return -1
        }
        return candidate
    }
  vb: |
    Function StartBlock(changes As Integer()) As Integer
        Dim total As Integer = 0
        Dim balance As Integer = 0
        Dim candidate As Integer = 0
        Dim i As Integer = 0
        While i < changes.Length
            total += changes(i)
            balance += changes(i)
            i += 1
            If balance < 0 Then
                candidate = i
                balance = 0
            End If
        End While
        If total < 0 OrElse i = 0 Then
            Return -1
        End If
        Return candidate
    End Function
  rust: |
    fn start_block(changes: &[i32]) -> i32 {
        let mut total = 0;
        let mut balance = 0;
        let mut candidate = 0;
        let mut i = 0;
        while i < changes.len() {
            total += changes[i];
            balance += changes[i];
            i += 1;
            if balance < 0 {
                candidate = i;
                balance = 0;
            }
        }
        if total < 0 || i == 0 {
            return -1;
        }
        return candidate as i32;
    }
---

## 1. The real-world problem

Your neighborhood bike parade has a tiny economy. At the beginning of each block a volunteer hands you a few wooden tokens. As you pedal down the block you give one to each kid waiting at a decorated mailbox. The last mailbox on the last block brings you right back to the start.

You're riding the lead bike with an empty pocket. You get to pick the starting block, and you'd really like to avoid explaining credit to a six-year-old in a dinosaur helmet.

Number the five blocks from zero through four. After counting volunteers' supplies and mailboxes, you write down the change in your pocket for each block. In order, that's a gain of two, a loss of one, a loss of three, a gain of four and a loss of two. Volunteers always pay up front, so getting through a block comes down to whether you can cover its final balance.

## 2. How the algorithm works

Imagine a long paper receipt. Draw a line under the running balance every time it drops below zero, tear off that piece and start a fresh strip. Keep a separate total for the whole receipt. The Gas Station Algorithm uses those torn edges to pick a place to begin the lap.

1. Mark block zero as your first possible start.
2. Add each block's change to both the current strip and the whole lap.
3. When the strip goes below zero, mark the following block as the next start and reset the strip to zero.
4. After the last block, reject the route if the whole lap lost tokens.
5. Otherwise return the marked start. An empty route has no start.

Block zero leaves two tokens in your pocket. Block one takes one back. You're down to one, and block two needs three. That's a shortfall of two. Tear there and mark block three.

Notice how much you can throw away. You never even tried starting at block one. Coming into that block with two tokens still led to trouble, so arriving with empty pockets can only make things worse. The same goes for block two, where you arrived with one. Every start on that failed strip is out.

Block three puts four tokens in your pocket. Block four takes two. You're at the end of the paper with two left, and the entire lap breaks even. Ride through the wrap to check. Block zero brings you to four, block one leaves three and block two takes those last three exactly.

What if the final block took three instead? The fresh strip would still finish with one, which looks promising. Riding around the corner would bring you to three, then two, then one token short. The whole receipt catches that loss and returns negative one for impossible.

On the original route the exact output is **3**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** Planning a circular drive with fuel stops gives the method its name. Reading each block once keeps the work proportional to route length, and the handful of running totals fits on one slip of paper.
- **Common mistake:** Tearing at zero throws away a perfectly good start. You can reach the next volunteer with an empty pocket.
- **Real-world tweaks:** A pocket with a capacity limit changes the rules. Track any spilled tokens when checking a proposed lap.
- **Try this:** Move one token from block three's supply to block two's. Trace the first tear again and see whether it moves.
