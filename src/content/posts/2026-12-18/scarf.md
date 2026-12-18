---
title: "Will the Scarf Pattern Fit on a Postcard?"
algorithm: "Run-Length Encoding"
date: 2026-12-18
createdAt: "2026-12-18T04:33:05.741Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🧶"
description: "Count the boxes a striped knitting pattern needs before squeezing it into a postcard grid."
code:
  csharp: |
    static int Boxes(int[] colors) {
        int used = 0;
        int i = 0;
        while (i < colors.Length) {
            int color = colors[i];
            i += 1;
            while (i < colors.Length && colors[i] == color) {
                i += 1;
            }
            used += 2;
        }
        return used;
    }
  cpp: |
    #include <vector>
    int boxes(const std::vector<int>& colors) {
        int used = 0;
        int i = 0;
        while (i < static_cast<int>(colors.size())) {
            const int color = colors[i];
            i += 1;
            while (i < static_cast<int>(colors.size()) && colors[i] == color) {
                i += 1;
            }
            used += 2;
        }
        return used;
    }
  java: |
    static int boxes(int[] colors) {
        int used = 0;
        int i = 0;
        while (i < colors.length) {
            int color = colors[i];
            i += 1;
            while (i < colors.length && colors[i] == color) {
                i += 1;
            }
            used += 2;
        }
        return used;
    }
  kotlin: |
    fun boxes(colors: IntArray): Int {
        var used = 0
        var i = 0
        while (i < colors.size) {
            val color = colors[i]
            i += 1
            while (i < colors.size && colors[i] == color) {
                i += 1
            }
            used += 2
        }
        return used
    }
  typescript: |
    function boxes(colors: number[]): number {
        let used = 0;
        let i = 0;
        while (i < colors.length) {
            const color = colors[i];
            i += 1;
            while (i < colors.length && colors[i] == color) {
                i += 1;
            }
            used += 2;
        }
        return used;
    }
  python: |
    def boxes(colors):
        used = 0
        i = 0
        while i < len(colors):
            color = colors[i]
            i += 1
            while i < len(colors) and colors[i] == color:
                i += 1
            used += 2
        return used
  swift: |
    func boxes(_ colors: [Int]) -> Int {
        var used = 0
        var i = 0
        while i < colors.count {
            let color = colors[i]
            i += 1
            while i < colors.count && colors[i] == color {
                i += 1
            }
            used += 2
        }
        return used
    }
  go: |
    func boxes(colors []int) int {
        used := 0
        i := 0
        for i < len(colors) {
            color := colors[i]
            i += 1
            for i < len(colors) && colors[i] == color {
                i += 1
            }
            used += 2
        }
        return used
    }
  vb: |
    Function Boxes(colors As Integer()) As Integer
        Dim used As Integer = 0
        Dim i As Integer = 0
        While i < colors.Length
            Dim color As Integer = colors(i)
            i += 1
            While i < colors.Length AndAlso colors(i) = color
                i += 1
            End While
            used += 2
        End While
        Return used
    End Function
  rust: |
    fn boxes(colors: &[i32]) -> i32 {
        let mut used = 0;
        let mut i = 0;
        while i < colors.len() {
            let color = colors[i];
            i += 1;
            while i < colors.len() && colors[i] == color {
                i += 1;
            }
            used += 2;
        }
        return used;
    }
---

## 1. The real-world problem

Your aunt wants the pattern for the striped scarf you wore last weekend. She also wants a postcard from the little wool shop by the station. You have one stamp, and the shop has helpfully printed a grid of eight empty boxes on the back of each card.

The scarf repeats a twelve-row pattern. Each row uses one color, and your aunt has the same numbered yarn samples you do. Reading up from the fringe, the colors are 2, 2, 2, 2, 5, 5, 2, 2, 2, 7, 7 and 7. Writing a color in each box would leave four rows somewhere out in the postage area.

You could send instructions in pairs of boxes instead. Use one for the color and one for how many rows to knit in it. Each box has room for a whole number, including a count like twelve. How many boxes will this version take?

## 2. How the algorithm works

Imagine winding the yarn into little bundles as you unravel a sample. As long as the color stays the same, keep winding. At a color change, tie off the old bundle and start another. Each bundle needs just one tag with two pieces of information. That's run-length encoding.

1. Start with zero boxes used and put a finger on the first row.
2. Remember the color under your finger.
3. Walk forward until you hit a different color or the end.
4. Allow two boxes for the color and the distance you just walked.
5. Repeat from the first uncounted row until the pattern runs out.

The first four rows are all color two. Stop with your finger on the first five. Write two and four in the first pair of boxes. You've described a third of the pattern with a quarter of the card.

Walk across both fives. Put five and two in the next pair. Four boxes down, four left.

Now you're back at color two. Notice that the first pair already mentions this yarn. Could you just cross out the four and write seven? Your aunt would knit seven rows of that color before ever picking up the five. The scarf would have exactly the right amount of each yarn and a very different stripe across the middle.

Give these three rows their own pair, two and three. The final stretch of sevens takes the last two boxes, seven and three. You can count the space without saving the pairs themselves, which is what the code does.

Try alternating two and five for six rows. Every bundle lasts just one row. Six pairs would eat twelve boxes, twice the space of the original six numbers. You'd be better off copying those rows directly.

For the twelve-row scarf the exact output is **8**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A row of single-color pixels in a simple bitmap can be stored in runs like these. Each row of knitting gets passed once, and counting boxes only takes a few counters, even for a blanket.
- **Common mistake:** Waiting for a color change to close a bundle loses the last stripe. Reaching the end closes it too.
- **Real-world tweaks:** A format with single-digit counts has to split a stretch of twelve into nine and three. That takes another pair of boxes.
- **Try this:** Change the two fives to twos and sketch the new postcard. Count how many boxes you freed by removing just one stripe.
