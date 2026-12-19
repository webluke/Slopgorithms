---
title: "A Frog, Two Duds and a Very Long Hop"
algorithm: "Jump Game"
date: 2026-12-19
createdAt: "2026-12-19T04:30:58.272Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: true
dailyTitle: "The Short Hop Edition"
image: "/images/2026-12-19-lilies.png"
description: "The biggest opening jump strands your frog. See how one pencil mark can settle whether the pond is crossable."
code:
  csharp: |
    static int crossing(int[] pads) {
        int reach = 0;
        int i = 0;
        while (i < pads.Length) {
            if (i > reach) {
                return 0;
            }
            if (pads[i] >= pads.Length - i - 1) {
                return 1;
            }
            if (i + pads[i] > reach) {
                reach = i + pads[i];
            }
            i = i + 1;
        }
        return 0;
    }
  cpp: |
    #include <vector>
    int crossing(const std::vector<int>& pads) {
        int reach = 0;
        int i = 0;
        while (i < static_cast<int>(pads.size())) {
            if (i > reach) {
                return 0;
            }
            if (pads[i] >= static_cast<int>(pads.size()) - i - 1) {
                return 1;
            }
            if (i + pads[i] > reach) {
                reach = i + pads[i];
            }
            i = i + 1;
        }
        return 0;
    }
  java: |
    static int crossing(int[] pads) {
        int reach = 0;
        int i = 0;
        while (i < pads.length) {
            if (i > reach) {
                return 0;
            }
            if (pads[i] >= pads.length - i - 1) {
                return 1;
            }
            if (i + pads[i] > reach) {
                reach = i + pads[i];
            }
            i = i + 1;
        }
        return 0;
    }
  kotlin: |
    fun crossing(pads: IntArray): Int {
        var reach = 0
        var i = 0
        while (i < pads.size) {
            if (i > reach) {
                return 0
            }
            if (pads[i] >= pads.size - i - 1) {
                return 1
            }
            if (i + pads[i] > reach) {
                reach = i + pads[i]
            }
            i = i + 1
        }
        return 0
    }
  typescript: |
    function crossing(pads: number[]): number {
        let reach = 0;
        let i = 0;
        while (i < pads.length) {
            if (i > reach) {
                return 0;
            }
            if (pads[i] >= pads.length - i - 1) {
                return 1;
            }
            if (i + pads[i] > reach) {
                reach = i + pads[i];
            }
            i = i + 1;
        }
        return 0;
    }
  python: |
    def crossing(pads: list[int]) -> int:
        reach = 0
        i = 0
        while i < len(pads):
            if i > reach:
                return 0
            if pads[i] >= len(pads) - i - 1:
                return 1
            if i + pads[i] > reach:
                reach = i + pads[i]
            i = i + 1
        return 0
  swift: |
    func crossing(_ pads: [Int]) -> Int {
        var reach = 0
        var i = 0
        while i < pads.count {
            if i > reach {
                return 0
            }
            if pads[i] >= pads.count - i - 1 {
                return 1
            }
            if i + pads[i] > reach {
                reach = i + pads[i]
            }
            i = i + 1
        }
        return 0
    }
  go: |
    func crossing(pads []int) int {
        reach := 0
        i := 0
        for i < len(pads) {
            if i > reach {
                return 0
            }
            if pads[i] >= len(pads) - i - 1 {
                return 1
            }
            if i + pads[i] > reach {
                reach = i + pads[i]
            }
            i = i + 1
        }
        return 0
    }
  vb: |
    Function crossing(pads As Integer()) As Integer
        Dim reach = 0
        Dim i = 0
        While i < pads.Length
            If i > reach Then
                Return 0
            End If
            If pads(i) >= pads.Length - i - 1 Then
                Return 1
            End If
            If i + pads(i) > reach Then
                reach = i + pads(i)
            End If
            i = i + 1
        End While
        Return 0
    End Function
  rust: |
    fn crossing(pads: &[usize]) -> usize {
        let mut reach = 0;
        let mut i = 0;
        while i < pads.len() {
            if i > reach {
                return 0;
            }
            if pads[i] >= pads.len() - i - 1 {
                return 1;
            }
            if i + pads[i] > reach {
                reach = i + pads[i];
            }
            i = i + 1;
        }
        return 0;
    }
---

## 1. The real-world problem

You’ve almost finished building a level for the little arcade cabinet at the laundromat. A frog has to cross five lily pads before the spin cycle ends. Your nephew takes the biggest hop the game offers, lands on a limp leaf and spends the rest of his turn staring at a dragonfly.

He wants his quarter back. Before you start moving lily pads around, you’d like to know whether anyone can actually reach the last one.

Each pad gives the frog a fresh allowance of forward hops. A two lets you move either one or two spaces in a single leap. You lose anything you don’t use when you land. A zero means the frog is staying for lunch.

The pads read `[2, 3, 0, 0, 1]` from left to right. The frog starts on the first one. Have the level checker return `1` for a playable crossing and `0` for a dead end.

## 2. How the algorithm works

Lay a ruler along the pond and draw a pencil line under every pad you can visit. You’ll find you can draw the whole thing without lifting the pencil. All you need to remember is where the line ends. That’s the trick behind the Jump Game.

1. Number the pads from zero and put the pencil tip at pad zero.
2. Read the pads in order, stopping if you get beyond the line.
3. From each covered pad, count forward by its allowance.
4. Extend the line if that landing would take you farther.
5. Check whether the line covers the last pad.

At pad zero the allowance is two. Draw through pad two. The line includes pad one because you could always take the shorter leap.

Here’s the odd bit. Your pencil is at two, but the next pad you read is one. You’re checking all the possible takeoffs along the line. Your nephew’s frog only got to try one of them.

Pad one offers three spaces. Count them out, two, three, four. Extend the line to four. Both of the limp leaves are now safely under the pencil mark. Neither can extend it, and neither can erase it. The trip that works goes from zero to one to four.

Now change the three to a one. The opening leap still covers two. From one you can only reach two again. Two offers nothing, so when you come to three the pencil line has already run out. Even putting a magnificent nine on pad three would give you `0`. Nobody gets there to use it.

With the original leaves, pad four is covered. The exact output is `1`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A level editor can run this check every time you drag a springboard. Twice as many pads means at most twice as many inspections, and the pencil mark still takes one number.
- **Common mistake:** Treating each allowance as a compulsory jump leaves holes in the line. If your game forces full jumps, keeping only the far end can wrongly approve a level.
- **Real-world tweaks:** Save the takeoff that first covers each new pad. Following those notes backward gives you a hint button for the next customer with a quarter.
- **Try this:** Set the final leaf to zero and play again. Landing there still wins. You can save the spring animation for a leaf where someone needs it.
