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

Your nephew is testing a new level on the arcade cabinet at the laundromat. He makes the longest jump he can, lands on a lily pad that won’t let him jump again, and asks for his quarter back.

Before you change the level, can you tell whether there’s a way across?

The 5 pads have jump limits of `[2, 3, 0, 0, 1]`. The frog starts on pad 0 and wins by landing on pad 4. A limit of 2 lets the frog jump forward either 1 or 2 pads. A limit of 0 means it’s stuck.

The level checker should return `1` if the frog can win and `0` otherwise.

## 2. How the algorithm works

Keep track of the farthest reachable pad because the option to take shorter jumps makes every pad up to that point reachable too.

1. Start with pad 0 as the farthest reachable pad.
2. Check each pad in order. If it’s beyond the farthest reachable pad, return `0`.
3. Add the pad’s jump limit to its position to see how far a jump from there could go.
4. If that jump can reach or pass the last pad, return `1`. The frog can shorten the jump to land exactly there.
5. Otherwise, update the farthest reachable pad if the jump extends it, then check the next pad.

On pad 0, the limit is 2. The farthest reachable pad is now 2. That’s where your nephew landed.

The next pad to check is **pad 1**. The frog could have landed there instead, and its limit is 3. From pad 1, a jump of 3 lands on pad 4, clearing both zeros.

What if you lower the limit on pad 1 to get `[2, 1, 0, 0, 1]`? Pad 0 still gets you to pad 2. Pad 1 only gets you to pad 2 as well. Pad 2 has a limit of 0, so the farthest reachable pad stays at 2. Pad 3 is out of reach. This version returns `0`.

For the original level, the winning route is `[0, 1, 4]`. The exact output is `1`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A level editor can check a row of platforms this way. Each extra pad takes at most one more check, and the checker remembers just the current position and the farthest reachable pad.
- **Common mistake:** If each pad forces a jump of exactly its limit, the frog might skip pad 1 entirely. The shortcut depends on being able to jump short.
- **Try this:** Change the last limit to 0 and test again. The frog only needs to land on pad 4 to win.
