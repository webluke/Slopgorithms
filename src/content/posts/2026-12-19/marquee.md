---
title: "The Marquee Has Lost Its Knob"
algorithm: "Horner’s Method"
date: 2026-12-19
createdAt: "2026-12-19T04:31:32.423Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "💡"
description: "Decode a row of tiny lights to recover the theater’s favorite curtain setting."
code:
  csharp: |
    static int decode(int[] lights) {
        int total = 0;
        int i = 0;
        while (i < lights.Length) {
            total = total * 2 + lights[i];
            i = i + 1;
        }
        return total;
    }
  cpp: |
    #include <vector>
    int decode(const std::vector<int>& lights) {
        int total = 0;
        int i = 0;
        while (i < static_cast<int>(lights.size())) {
            total = total * 2 + lights[i];
            i = i + 1;
        }
        return total;
    }
  java: |
    static int decode(int[] lights) {
        int total = 0;
        int i = 0;
        while (i < lights.length) {
            total = total * 2 + lights[i];
            i = i + 1;
        }
        return total;
    }
  kotlin: |
    fun decode(lights: IntArray): Int {
        var total = 0
        var i = 0
        while (i < lights.size) {
            total = total * 2 + lights[i]
            i = i + 1
        }
        return total
    }
  typescript: |
    function decode(lights: number[]): number {
        let total = 0;
        let i = 0;
        while (i < lights.length) {
            total = total * 2 + lights[i];
            i = i + 1;
        }
        return total;
    }
  python: |
    def decode(lights: list[int]) -> int:
        total = 0
        i = 0
        while i < len(lights):
            total = total * 2 + lights[i]
            i = i + 1
        return total
  swift: |
    func decode(_ lights: [Int]) -> Int {
        var total = 0
        var i = 0
        while i < lights.count {
            total = total * 2 + lights[i]
            i = i + 1
        }
        return total
    }
  go: |
    func decode(lights []int) int {
        total := 0
        i := 0
        for i < len(lights) {
            total = total * 2 + lights[i]
            i = i + 1
        }
        return total
    }
  vb: |
    Function decode(lights As Integer()) As Integer
        Dim total = 0
        Dim i = 0
        While i < lights.Length
            total = total * 2 + lights(i)
            i = i + 1
        End While
        Return total
    End Function
  rust: |
    fn decode(lights: &[usize]) -> usize {
        let mut total = 0;
        let mut i = 0;
        while i < lights.len() {
            total = total * 2 + lights[i];
            i = i + 1;
        }
        return total;
    }
---

## 1. The real-world problem

The old theater has a motorized curtain with a very particular opening for puppet shows. Too narrow and the king gets clipped on his entrance. Too wide and the audience gets a lovely view of a folding chair and the person operating the horse.

The knob that selected the opening came off in your hand during cleanup. Fortunately the lighting desk has a spare controller that takes a setting from zero through thirty-one. Unfortunately the only record of last night’s perfect opening is a photo of five little lamps on the marquee panel backstage.

The manual says the lamps spell out a binary number, with the heaviest place on the left. Read a lit lamp as one and a dark lamp as zero. Last night’s photo shows `[1, 0, 1, 1, 0]`. Which setting goes on the cue sheet?

## 2. How the algorithm works

Picture a photocopier with a tray beside it. Feed in everything on the tray and put both the originals and their copies back. Then, if the next lamp is lit, toss in one fresh sheet. Each pass doubles the influence of every sheet that arrived earlier.

This is Horner’s Method applied to binary digits. You can read straight across the photo without labeling the lamps with their individual values.

1. Start with an empty tray.
2. Look at the next lamp from the left.
3. Double the number of sheets on the tray.
4. Add one sheet if the lamp is lit.
5. Repeat through the last lamp and read off the count.

The first lamp is lit. Copying an empty tray is a pleasantly cheap operation. Add a sheet and you have one.

The second lamp is dark. Copy the single sheet anyway. You have two. At the third lamp, two becomes four and the light earns you one more. There are five sheets in the tray.

The fourth lamp is also lit. Make the five into ten and add a sheet to get eleven. Now look at the last lamp. It’s dark, the royal entrance is coming up and eleven looks like a perfectly respectable answer.

That dark lamp is doing half the work of the final pass. You still have to copy all eleven sheets. Skip it and you’ve decoded a shorter message. The king will have a very short evening.

A dark lamp at the other end behaves differently. Put an extra zero before the first one and the tray stays empty for one more pass. Every lit lamp still has the same number of copying rounds ahead of it, so the answer stays put.

For the five lamps in the photo, the exact output is `22`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** When a calculator reads decimal digits, it can grow the running value tenfold before adding each digit. The amount of work grows one round per digit and you keep one running number.
- **Common mistake:** Reading from the wrong end gives every lamp a different job except the middle one. Check which end of the panel the manual calls first.
- **Real-world tweaks:** Five lamps fit comfortably in a small counter. For a much longer panel, check how large the result can get before doubling it again.
- **Try this:** Light the rightmost lamp and run the photo through again. You should get twenty-three. Mark both settings on the cue sheet before anyone touches the knob.
