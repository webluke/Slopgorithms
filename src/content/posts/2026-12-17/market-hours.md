---
title: "One Shift at the Night Market"
algorithm: "Kadane’s Algorithm"
date: 2026-12-17
createdAt: "2026-12-17T04:32:25.961Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🏮"
description: "Pick a continuous stretch of profitable booth hours even when a slow hour splits the crowd."
code:
  csharp: |
    static int BestShift(int[] hours) {
        if (hours.Length == 0) {
            return 0;
        }
        int current = hours[0];
        int best = current;
        int i = 1;
        while (i < hours.Length) {
            if (current < 0) {
                current = 0;
            }
            current += hours[i];
            if (current > best) {
                best = current;
            }
            i += 1;
        }
        return best;
    }
  cpp: |
    #include <vector>

    int bestShift(const std::vector<int>& hours) {
        if (static_cast<int>(hours.size()) == 0) {
            return 0;
        }
        int current = hours[0];
        int best = current;
        int i = 1;
        while (i < static_cast<int>(hours.size())) {
            if (current < 0) {
                current = 0;
            }
            current += hours[i];
            if (current > best) {
                best = current;
            }
            i += 1;
        }
        return best;
    }
  java: |
    static int bestShift(int[] hours) {
        if (hours.length == 0) {
            return 0;
        }
        int current = hours[0];
        int best = current;
        int i = 1;
        while (i < hours.length) {
            if (current < 0) {
                current = 0;
            }
            current += hours[i];
            if (current > best) {
                best = current;
            }
            i += 1;
        }
        return best;
    }
  kotlin: |
    fun bestShift(hours: IntArray): Int {
        if (hours.size == 0) {
            return 0
        }
        var current = hours[0]
        var best = current
        var i = 1
        while (i < hours.size) {
            if (current < 0) {
                current = 0
            }
            current += hours[i]
            if (current > best) {
                best = current
            }
            i += 1
        }
        return best
    }
  typescript: |
    function bestShift(hours: number[]): number {
        if (hours.length == 0) {
            return 0;
        }
        let current = hours[0];
        let best = current;
        let i = 1;
        while (i < hours.length) {
            if (current < 0) {
                current = 0;
            }
            current += hours[i];
            if (current > best) {
                best = current;
            }
            i += 1;
        }
        return best;
    }
  python: |
    def best_shift(hours):
        if len(hours) == 0:
            return 0
        current = hours[0]
        best = current
        i = 1
        while i < len(hours):
            if current < 0:
                current = 0
            current += hours[i]
            if current > best:
                best = current
            i += 1
        return best
  swift: |
    func bestShift(_ hours: [Int]) -> Int {
        if hours.count == 0 {
            return 0
        }
        var current = hours[0]
        var best = current
        var i = 1
        while i < hours.count {
            if current < 0 {
                current = 0
            }
            current += hours[i]
            if current > best {
                best = current
            }
            i += 1
        }
        return best
    }
  go: |
    func bestShift(hours []int) int {
        if len(hours) == 0 {
            return 0
        }
        current := hours[0]
        best := current
        i := 1
        for i < len(hours) {
            if current < 0 {
                current = 0
            }
            current += hours[i]
            if current > best {
                best = current
            }
            i += 1
        }
        return best
    }
  vb: |
    Function BestShift(hours As Integer()) As Integer
        If hours.Length = 0 Then
            Return 0
        End If
        Dim current As Integer = hours(0)
        Dim best As Integer = current
        Dim i As Integer = 1
        While i < hours.Length
            If current < 0 Then
                current = 0
            End If
            current += hours(i)
            If current > best Then
                best = current
            End If
            i += 1
        End While
        Return best
    End Function
  rust: |
    fn best_shift(hours: &[i32]) -> i32 {
        if hours.len() == 0 {
            return 0;
        }
        let mut current = hours[0];
        let mut best = current;
        let mut i = 1;
        while i < hours.len() {
            if current < 0 {
                current = 0;
            }
            current += hours[i];
            if current > best {
                best = current;
            }
            i += 1;
        }
        return best;
    }
---

## 1. The real-world problem

Renting a stall at Thursday's night market comes with one odd condition. You can roll your print cart in once and roll it out once. Leave for dinner and the candle vendor gets your spot. You've promised to show up for at least one hour, so which stretch should you book?

Last week you wrote down what you kept each hour after paying for paper, ink and the hourly stall fee. From five in the afternoon to eleven at night the entries were a loss of 6 dollars, a gain of 8, a loss of 3, a gain of 7, a loss of 14 and a gain of 9.

That last hour looks lovely. The crowd coming out of the theater apparently has strong feelings about linocuts. But if you book just that hour, you miss two earlier bursts of sales. You want the biggest total you can earn in one unbroken shift. For planning purposes, assume this Thursday goes exactly like last Thursday.

## 2. How the algorithm works

Imagine a strip of cash register tape with one entry per hour. Put your finger under the latest entry and ask where you'd tear off the left end to get the best strip ending right here. You can keep the previous hour's pencil mark or move it all the way up to your finger. That little choice is the heart of Kadane's algorithm.

1. Use the first hour for both the current strip and your best total so far.
2. Move to the next hour. If the current strip owes money, let it go.
3. Add the new hour to whatever you kept, even if this hour lost money.
4. Save the new total if it beats your record. Repeat until the tape runs out.

At five, both totals show a loss of 6. At six, dragging that loss along would leave just 2 dollars. Start fresh and keep all 8. That's the new record.

Seven costs 3 dollars. The strip is still worth 5, so keep it. At eight the next 7 takes it to 12. Notice that the best shift so far includes a whole hour when you'd have made more sitting on a bench. Giving up the spot then would also give up the chance to join the two good hours.

At nine the loss of 14 sinks the strip to a loss of 2. The record stays safely at 12. At ten we start over with 9, which falls short. Any other strip coming into ten was already doing at least as badly as the one we dropped.

Suppose a downpour leaves just three entries, losses of 6, 3 and 14. Each hour starts fresh. The record improves once, from losing 6 to losing 3, then stays there. An initial record of zero would quietly break your promise to attend.

On the original tape the winning booking runs from six until nine. The exact output is **12 dollars**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A shop testing extended opening hours faces the same decision when staffing a single continuous shift.
- **Common mistake:** Throwing away every losing hour splits perfectly good stretches. Check the total on the whole strip before tearing.
- **Real-world tweaks:** Save the start hour whenever you tear and copy both endpoints when you break a record. You still read each entry once and keep just a handful of numbers, even with a full year's worth of hourly receipts.
- **Try this:** Reduce the loss at nine to 8 dollars. Follow the strip through closing time and see why the theater crowd now belongs in your booking.
