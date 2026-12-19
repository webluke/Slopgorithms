---
title: "How Long Did the Darkroom Stay Dark?"
algorithm: "Maximum Consecutive Ones"
date: 2026-12-19
createdAt: "2026-12-19T04:31:15.469Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎞️"
description: "Read a door sensor log to see whether you had four uninterrupted minutes to load film."
code:
  csharp: |
    static int longest(int[] logbook) {
        int streak = 0;
        int best = 0;
        int i = 0;
        while (i < logbook.Length) {
            if (logbook[i] == 1) {
                streak = streak + 1;
            } else {
                streak = 0;
            }
            if (streak > best) {
                best = streak;
            }
            i = i + 1;
        }
        return best;
    }
  cpp: |
    #include <vector>
    int longest(const std::vector<int>& logbook) {
        int streak = 0;
        int best = 0;
        int i = 0;
        while (i < static_cast<int>(logbook.size())) {
            if (logbook[i] == 1) {
                streak = streak + 1;
            } else {
                streak = 0;
            }
            if (streak > best) {
                best = streak;
            }
            i = i + 1;
        }
        return best;
    }
  java: |
    static int longest(int[] logbook) {
        int streak = 0;
        int best = 0;
        int i = 0;
        while (i < logbook.length) {
            if (logbook[i] == 1) {
                streak = streak + 1;
            } else {
                streak = 0;
            }
            if (streak > best) {
                best = streak;
            }
            i = i + 1;
        }
        return best;
    }
  kotlin: |
    fun longest(logbook: IntArray): Int {
        var streak = 0
        var best = 0
        var i = 0
        while (i < logbook.size) {
            if (logbook[i] == 1) {
                streak = streak + 1
            } else {
                streak = 0
            }
            if (streak > best) {
                best = streak
            }
            i = i + 1
        }
        return best
    }
  typescript: |
    function longest(logbook: number[]): number {
        let streak = 0;
        let best = 0;
        let i = 0;
        while (i < logbook.length) {
            if (logbook[i] == 1) {
                streak = streak + 1;
            } else {
                streak = 0;
            }
            if (streak > best) {
                best = streak;
            }
            i = i + 1;
        }
        return best;
    }
  python: |
    def longest(logbook: list[int]) -> int:
        streak = 0
        best = 0
        i = 0
        while i < len(logbook):
            if logbook[i] == 1:
                streak = streak + 1
            else:
                streak = 0
            if streak > best:
                best = streak
            i = i + 1
        return best
  swift: |
    func longest(_ logbook: [Int]) -> Int {
        var streak = 0
        var best = 0
        var i = 0
        while i < logbook.count {
            if logbook[i] == 1 {
                streak = streak + 1
            } else {
                streak = 0
            }
            if streak > best {
                best = streak
            }
            i = i + 1
        }
        return best
    }
  go: |
    func longest(logbook []int) int {
        streak := 0
        best := 0
        i := 0
        for i < len(logbook) {
            if logbook[i] == 1 {
                streak = streak + 1
            } else {
                streak = 0
            }
            if streak > best {
                best = streak
            }
            i = i + 1
        }
        return best
    }
  vb: |
    Function longest(logbook As Integer()) As Integer
        Dim streak = 0
        Dim best = 0
        Dim i = 0
        While i < logbook.Length
            If logbook(i) = 1 Then
                streak = streak + 1
            Else
                streak = 0
            End If
            If streak > best Then
                best = streak
            End If
            i = i + 1
        End While
        Return best
    End Function
  rust: |
    fn longest(logbook: &[usize]) -> usize {
        let mut streak = 0;
        let mut best = 0;
        let mut i = 0;
        while i < logbook.len() {
            if logbook[i] == 1 {
                streak = streak + 1;
            } else {
                streak = 0;
            }
            if streak > best {
                best = streak;
            }
            i = i + 1;
        }
        return best;
    }
---

## 1. The real-world problem

You need 4 uninterrupted minutes in the photography club’s darkroom to load a reel of film. Last Saturday the door stayed shut for 6 of the 8 minutes you’d like to book again. Did you ever get 4 in a row?

The door sensor recorded `[1, 1, 0, 1, 1, 1, 0, 1]`. A 1 means the door stayed shut for the entire minute. A 0 means someone opened it, even if they took a quick look and left.

You want the longest stretch of complete minutes with the door shut. That tells you whether the same slot is worth trying again.

## 2. How the algorithm works

Track the current stretch and the longest stretch so far so that when the door opens you can reset the current stretch without losing the longest stretch.

1. Start the current stretch and the longest stretch at 0 minutes.
2. Read the next minute in the log.
3. For a 1, add 1 minute to the current stretch. For a 0, reset the current stretch to 0.
4. If the current stretch beats the longest stretch, update the longest stretch.
5. Repeat to the end and report the longest stretch.

Here’s what you’d write down after each reading.

| Minute | Reading | Current stretch | Longest stretch |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 2 | 1 | 2 | 2 |
| 3 | 0 | 0 | 2 |
| 4 | 1 | 1 | 2 |
| 5 | 1 | 2 | 2 |
| 6 | 1 | 3 | 3 |
| 7 | 0 | 0 | 3 |
| 8 | 1 | 1 | 3 |

Minutes 4 through 6 gave you the longest stretch. You needed the door to stay shut through minute 7 to finish loading the reel.

Suppose the visitor had waited outside. The log would read `[1, 1, 0, 1, 1, 1, 1, 1]`. At minute 7 the current stretch reaches 4, then at minute 8 it reaches 5. Both times you update the longest stretch immediately. If you waited for the next opening to do that, you’d miss the best stretch because the log ends first.

For Saturday’s actual log, the exact output is `3`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A booking report can scan a whole day of readings this way. Twice as many minutes take twice as many checks. The same two counts are enough.
- **Common mistake:** Skipping a missing reading can join stretches across a possible opening. Reset the current stretch if you need a guaranteed run.
- **Try this:** Save the minute whenever the longest stretch increases. You can then tell the club exactly when that stretch ended.
