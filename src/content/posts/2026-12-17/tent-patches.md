---
title: "Three Holes and One Last Patch"
algorithm: "Greedy Interval Covering"
date: 2026-12-17
createdAt: "2026-12-17T04:33:26.104Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "⛺"
description: "Position fixed-length repair strips along a leaky tent seam and count how many strips you need."
code:
  csharp: |
    static int Strips(int[] holes) {
        int total = 0;
        int i = 0;
        while (i < holes.Length) {
            int edge = holes[i] + 4;
            total += 1;
            while (i < holes.Length && holes[i] <= edge) {
                i += 1;
            }
        }
        return total;
    }
  cpp: |
    #include <vector>

    int strips(const std::vector<int>& holes) {
        int total = 0;
        int i = 0;
        while (i < static_cast<int>(holes.size())) {
            int edge = holes[i] + 4;
            total += 1;
            while (i < static_cast<int>(holes.size()) && holes[i] <= edge) {
                i += 1;
            }
        }
        return total;
    }
  java: |
    static int strips(int[] holes) {
        int total = 0;
        int i = 0;
        while (i < holes.length) {
            int edge = holes[i] + 4;
            total += 1;
            while (i < holes.length && holes[i] <= edge) {
                i += 1;
            }
        }
        return total;
    }
  kotlin: |
    fun strips(holes: IntArray): Int {
        var total = 0
        var i = 0
        while (i < holes.size) {
            val edge = holes[i] + 4
            total += 1
            while (i < holes.size && holes[i] <= edge) {
                i += 1
            }
        }
        return total
    }
  typescript: |
    function strips(holes: number[]): number {
        let total = 0;
        let i = 0;
        while (i < holes.length) {
            const edge = holes[i] + 4;
            total += 1;
            while (i < holes.length && holes[i] <= edge) {
                i += 1;
            }
        }
        return total;
    }
  python: |
    def strips(holes):
        total = 0
        i = 0
        while i < len(holes):
            edge = holes[i] + 4
            total += 1
            while i < len(holes) and holes[i] <= edge:
                i += 1
        return total
  swift: |
    func strips(_ holes: [Int]) -> Int {
        var total = 0
        var i = 0
        while i < holes.count {
            let edge = holes[i] + 4
            total += 1
            while i < holes.count && holes[i] <= edge {
                i += 1
            }
        }
        return total
    }
  go: |
    func strips(holes []int) int {
        total := 0
        i := 0
        for i < len(holes) {
            edge := holes[i] + 4
            total += 1
            for i < len(holes) && holes[i] <= edge {
                i += 1
            }
        }
        return total
    }
  vb: |
    Function Strips(holes As Integer()) As Integer
        Dim total As Integer = 0
        Dim i As Integer = 0
        While i < holes.Length
            Dim edge As Integer = holes(i) + 4
            total += 1
            While i < holes.Length AndAlso holes(i) <= edge
                i += 1
            End While
        End While
        Return total
    End Function
  rust: |
    fn strips(holes: &[i32]) -> i32 {
        let mut total = 0;
        let mut i = 0;
        while i < holes.len() {
            let edge = holes[i] + 4;
            total += 1;
            while i < holes.len() && holes[i] <= edge {
                i += 1;
            }
        }
        return total;
    }
---

## 1. The real-world problem

Rain is coming through the roof of your tent in a surprisingly straight line. You've dried the seam, borrowed a tape measure and found three pinholes at the 2, 5 and 6 centimeter marks. There's one repair strip left in the tin. It's four centimeters long. Can you cover all three holes before the next shower?

Your first instinct is to center the patch over the first drip. That would cover the seam from zero through 4 and leave two excellent little faucets above your sleeping bag. Slide the same patch right a couple of centimeters and the answer changes.

For this exercise, a hole right on the edge counts as covered. The seam has plenty of room at both ends, and strips can overlap. You've also got a longer list from the other side of the tent. The holes there sit at 2, 5, 6, 7, 11 and 16 centimeters, already in order. How many strips should you borrow from the campers next door?

## 2. How the algorithm works

Imagine laying a ruler along a row of pencil dots. Pin its left end to the first dot. You can slide it left and still cover that dot for a while, but every bit you slide left costs you the same distance at the far end. That observation gives us a greedy interval covering rule. We take the best reach available right now.

1. Start at the first uncovered hole and count out one strip.
2. Put its left edge on that hole. Remember where the right edge lands.
3. Walk past every hole up to and including that right edge.
4. If any holes remain, repeat from the first one you missed.

On the longer seam the first strip begins at 2 and reaches 6. Walk past 2, 5 and 6. That's also the answer to the emergency on your side of the tent. The last strip in the tin fits all three holes exactly.

Next comes 7. A strip there reaches 11, catching the hole right on its far edge. Now there's just the lonely drip at 16. Give it a strip of its own, ending at 20.

Notice the bare stretch between 6 and 7. It feels untidy enough to tempt you into starting the second strip at 6. That strip would stop at 10. You'd need another for 11 and yet another for 16. Leaving a little perfectly good fabric exposed saves an entire strip.

Could a clever arrangement get the count down to two? Look at the holes at 2, 7 and 16. Even the closest pair are five centimeters apart. Each needs its own strip, and our placements meet that minimum.

For the longer seam the exact output is **3 strips**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** Covering a row of scratches with equal lengths of protective film gives you the same freedom to leave clean gaps.
- **Common mistake:** Reading the holes out of order can skip real leaks. If you see 16 first, an earlier hole at 2 looks safely below the remembered right edge. Sort the measurements first.
- **Real-world tweaks:** Ordered marks take one walk and a couple of counters. Twice as many holes mean twice as many checks. If the adhesive needs a centimeter of sound fabric at each end, only the middle two centimeters count toward coverage.
- **Try this:** Give each strip those two margins. Start the first physical strip at 1 so its useful part starts at 2. Count again and sketch where the strips overlap.
