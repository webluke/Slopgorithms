---
title: "How Much Water Fits in the Moat?"
algorithm: "Trapping Rain Water"
date: 2026-12-17
createdAt: "2026-12-17T04:31:25.042Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: true
dailyTitle: "The High Tide Edition"
image: "/images/2026-12-17-sandcastle.png"
description: "Follow the tallest sand tower to measure every pool left behind by the tide."
code:
  csharp: |
    static int Cups(int[] heights) {
        int peak = 0;
        int i = 1;
        while (i < heights.Length) {
            if (heights[i] > heights[peak]) {
                peak = i;
            }
            i += 1;
        }
        int water = 0;
        int wall = 0;
        i = 0;
        while (i < peak) {
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
            i += 1;
        }
        wall = 0;
        i = heights.Length;
        while (i > peak + 1) {
            i -= 1;
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
        }
        return water;
    }
  cpp: |
    #include <vector>

    int cups(const std::vector<int>& heights) {
        int peak = 0;
        int i = 1;
        while (i < static_cast<int>(heights.size())) {
            if (heights[i] > heights[peak]) {
                peak = i;
            }
            i += 1;
        }
        int water = 0;
        int wall = 0;
        i = 0;
        while (i < peak) {
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
            i += 1;
        }
        wall = 0;
        i = static_cast<int>(heights.size());
        while (i > peak + 1) {
            i -= 1;
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
        }
        return water;
    }
  java: |
    static int cups(int[] heights) {
        int peak = 0;
        int i = 1;
        while (i < heights.length) {
            if (heights[i] > heights[peak]) {
                peak = i;
            }
            i += 1;
        }
        int water = 0;
        int wall = 0;
        i = 0;
        while (i < peak) {
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
            i += 1;
        }
        wall = 0;
        i = heights.length;
        while (i > peak + 1) {
            i -= 1;
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
        }
        return water;
    }
  kotlin: |
    fun cups(heights: IntArray): Int {
        var peak = 0
        var i = 1
        while (i < heights.size) {
            if (heights[i] > heights[peak]) {
                peak = i
            }
            i += 1
        }
        var water = 0
        var wall = 0
        i = 0
        while (i < peak) {
            if (heights[i] > wall) {
                wall = heights[i]
            }
            water += wall - heights[i]
            i += 1
        }
        wall = 0
        i = heights.size
        while (i > peak + 1) {
            i -= 1
            if (heights[i] > wall) {
                wall = heights[i]
            }
            water += wall - heights[i]
        }
        return water
    }
  typescript: |
    function cups(heights: number[]): number {
        let peak = 0;
        let i = 1;
        while (i < heights.length) {
            if (heights[i] > heights[peak]) {
                peak = i;
            }
            i += 1;
        }
        let water = 0;
        let wall = 0;
        i = 0;
        while (i < peak) {
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
            i += 1;
        }
        wall = 0;
        i = heights.length;
        while (i > peak + 1) {
            i -= 1;
            if (heights[i] > wall) {
                wall = heights[i];
            }
            water += wall - heights[i];
        }
        return water;
    }
  python: |
    def cups(heights):
        peak = 0
        i = 1
        while i < len(heights):
            if heights[i] > heights[peak]:
                peak = i
            i += 1
        water = 0
        wall = 0
        i = 0
        while i < peak:
            if heights[i] > wall:
                wall = heights[i]
            water += wall - heights[i]
            i += 1
        wall = 0
        i = len(heights)
        while i > peak + 1:
            i -= 1
            if heights[i] > wall:
                wall = heights[i]
            water += wall - heights[i]
        return water
  swift: |
    func cups(_ heights: [Int]) -> Int {
        var peak = 0
        var i = 1
        while i < heights.count {
            if heights[i] > heights[peak] {
                peak = i
            }
            i += 1
        }
        var water = 0
        var wall = 0
        i = 0
        while i < peak {
            if heights[i] > wall {
                wall = heights[i]
            }
            water += wall - heights[i]
            i += 1
        }
        wall = 0
        i = heights.count
        while i > peak + 1 {
            i -= 1
            if heights[i] > wall {
                wall = heights[i]
            }
            water += wall - heights[i]
        }
        return water
    }
  go: |
    func cups(heights []int) int {
        peak := 0
        i := 1
        for i < len(heights) {
            if heights[i] > heights[peak] {
                peak = i
            }
            i += 1
        }
        water := 0
        wall := 0
        i = 0
        for i < peak {
            if heights[i] > wall {
                wall = heights[i]
            }
            water += wall - heights[i]
            i += 1
        }
        wall = 0
        i = len(heights)
        for i > peak + 1 {
            i -= 1
            if heights[i] > wall {
                wall = heights[i]
            }
            water += wall - heights[i]
        }
        return water
    }
  vb: |
    Function Cups(heights As Integer()) As Integer
        Dim peak As Integer = 0
        Dim i As Integer = 1
        While i < heights.Length
            If heights(i) > heights(peak) Then
                peak = i
            End If
            i += 1
        End While
        Dim water As Integer = 0
        Dim wall As Integer = 0
        i = 0
        While i < peak
            If heights(i) > wall Then
                wall = heights(i)
            End If
            water += wall - heights(i)
            i += 1
        End While
        wall = 0
        i = heights.Length
        While i > peak + 1
            i -= 1
            If heights(i) > wall Then
                wall = heights(i)
            End If
            water += wall - heights(i)
        End While
        Return water
    End Function
  rust: |
    fn cups(heights: &[i32]) -> i32 {
        let mut peak = 0;
        let mut i = 1;
        while i < heights.len() {
            if heights[i] > heights[peak] {
                peak = i;
            }
            i += 1;
        }
        let mut water = 0;
        let mut wall = 0;
        i = 0;
        while i < peak {
            if heights[i] > wall {
                wall = heights[i];
            }
            water += wall - heights[i];
            i += 1;
        }
        wall = 0;
        i = heights.len();
        while i > peak + 1 {
            i -= 1;
            if heights[i] > wall {
                wall = heights[i];
            }
            water += wall - heights[i];
        }
        return water;
    }
---

## 1. The real-world problem

The tide just backed out of your sandcastle, and a small engineer in a bucket hat wants to stock the moat with plastic sharks. Each shark needs a cup of water. You have a measuring cup, a row of uneven sand walls and very little time before somebody steps on the west wing.

Picture a long, narrow tray sunk into the beach. The front and back are solid, both ends are open, and the sand inside is packed into six equal-width columns. Their heights, reading from the left, are 3, 0, 2, 0, 4 and 1. One level of water over one column holds a cup. For the next minute we'll pretend the sand is waterproof.

A wave fills everything to the brim. Let the extra water spill out of either end. How many cups stay behind? Counting the empty space below the tallest tower seems promising until you watch the water pour straight off the right edge.

## 2. How the algorithm works

Think of lowering a garden hose into a gutter. Water can rise only as high as the lower of the two lips around it. If you already know there's a mountain of sand on one side, you can give the other lip your full attention. That's the handy shortcut in this version of trapping rain water.

1. Walk along the tray and mark the first tallest column.
2. Start at the left end with a remembered wall height of zero.
3. Raise that mark whenever you encounter taller sand. Count the space between the sand and the mark at each stop.
4. Stop just before the tallest column. Reset the mark and repeat from the right end toward the same peak.
5. Add the cups from both walks.

The tower of height 4 is our meeting point. On the left walk, the first wall sets the mark at 3. The empty column beside it takes three cups. Then comes a little turret two levels high. There's room for one cup right on top of it. The next empty column takes three more.

Notice what happened to that little turret. From ground level it looks like the end of the first pool. Once the water rises past its roof, the two hollows share a surface. Stopping at the first wall you see across a gap would leave the sharks short.

Coming back from the right, the last column sets a fresh mark of 1. It's already full of sand up to that mark. We reach the tower immediately, so this walk contributes nothing. Carrying the old mark of 3 across the peak would invent two cups hanging in midair.

What if the tray reads 4, 0, 4? Pick the first peak. The left walk has nowhere to go. The right walk meets the second peak, remembers 4 and counts four cups in the middle before stopping. A tie works perfectly well.

For the original tray, the exact output is **7 cups**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A sagging stretch of rain gutter holds a puddle even after both downspouts have gone quiet. The same two lips determine its depth.
- **Common mistake:** Measuring every hollow against the global peak ignores the escape routes at the ends. A steadily rising staircase holds nothing.
- **Real-world tweaks:** With uneven widths, scale each depth by the width of that strip. Finding the peak takes one pass and the two walks together take about another. Doubling the tray doubles the work, and a few counters still suffice.
- **Try this:** Lower the left wall from 3 to 2. Sketch the new waterline through the little turret and check that only four cups remain.
