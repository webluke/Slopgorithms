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

You’ve borrowed the photography club’s darkroom for an hour on Saturday. The door has a bolt on the inside, a large red light outside and, judging by last weekend, a powerful attraction for people looking for the mop.

You need four uninterrupted minutes with the door shut to load a reel. Before booking the same hour next week, you pull up the sensor log. There were six good minutes in the little stretch you’re looking at. Could you have used them?

The logger writes a one if the door stayed shut for the entire minute. Any opening earns that minute a zero, even if the visitor immediately remembers where the mop lives. For this exercise the door is the only source of stray light.

The eight readings are `[1, 1, 0, 1, 1, 1, 0, 1]`. You want the length of the longest solid stretch, in whole minutes.

## 2. How the algorithm works

Think of joining strips of photographic paper with tape. Every good minute adds an inch to the strip in your hand. When the door opens, snip the paper and start a fresh strip. Keep a pencil mark on the table showing the longest piece you’ve made so far.

That little measuring station is enough to solve Maximum Consecutive Ones.

1. Start with an empty strip and a record of zero.
2. Read the next minute in time order.
3. Add one to the strip for a closed minute, or drop the strip for an opening.
4. Move the record mark whenever the current strip beats it.
5. After the last reading, report the record.

Minute one gives you an inch. Minute two takes the strip to two inches and the record moves with it. At minute three the scissors come out. Your hand is empty again, but the pencil mark stays at two.

Minutes four and five build another two. A tie leaves the mark alone. Minute six gives you three, the first improvement since the second reading. Minute seven cuts the paper. The last minute starts a lonely little strip of one.

Notice how little the last strip tells you. Looking at your hand now would suggest you barely had time to take the lid off the tank. Looking at the mark tells you exactly how much time you had.

Suppose the last five readings were all ones instead. After the cut at minute three, the new strip would grow through one, two, three, four and five. There’s no closing zero to remind you to measure it. Updating the mark as you go catches the full five.

For the recorded hour’s eight-minute sample, the exact output is `3`. Keep looking for another slot.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A habit calendar can keep your longest practice streak this way. Each extra day takes one quick check. Two counters do the job even after years of lessons.
- **Common mistake:** Skipping missing readings quietly glues separate strips together. Treat a gap as a cut if you need a guaranteed stretch.
- **Real-world tweaks:** Note the minute when a new record ends. Counting back by the length of the strip gives the club a useful time to put on the booking sheet.
- **Try this:** Change minute seven to a one. Trace the strip from minute four to the end and check whether you can finally load that reel.
