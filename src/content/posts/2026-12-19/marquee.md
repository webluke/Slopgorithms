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

The curtain knob on the theater’s backstage marquee came off during cleanup. The spare controller takes a setting from 0 to 31, and you need last night’s opening width for the puppet show. A little too wide and the audience gets to see who’s operating the horse.

Luckily, you took a photo of the 5 lamps beside the knob. Reading from left to right, they show `[1, 0, 1, 1, 0]`, where 1 means lit and 0 means dark.

The manual says the lamps display the setting in binary, with the largest place value on the left. How do you turn that row of lights into a number you can type into the spare controller?

## 2. How the algorithm works

Keep a running total for the lamps you’ve read because each new binary digit doubles the value of the earlier digits and adds its own value.

1. Start the running total at 0.
2. Read the next lamp from the left.
3. Double the running total, even if the lamp is dark.
4. Add 1 if the lamp is lit.
5. After the last lamp, use the running total as the curtain setting.

Here’s how the running total changes as you read the photo.

- Lamp 1 is lit. Double 0 to get 0, then add 1. The running total is 1.
- Lamp 2 is dark. Double 1 to get 2.
- Lamp 3 is lit. Double 2 to get 4, then add 1 to get 5.
- Lamp 4 is lit. Double 5 to get 10, then add 1 to get 11.
- Lamp 5 is dark. Double 11 to get 22.

That last dark lamp is easy to skip. If you stopped at 11, you’d have read only `[1, 0, 1, 1]`. Including the final 0 moves every earlier digit into a place worth twice as much.

A dark lamp at the beginning works differently. Try `[0, 1, 0, 1, 1]`. The running total goes through `[0, 1, 2, 5, 11]`. Doubling 0 at the start leaves it at 0.

For the original photo, the exact output is `22`.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A controller can read a row of on-off switches the same way. Each extra switch takes one more round, and you only keep the running total.
- **Common mistake:** Check which end of the panel carries the largest place value. Reading the photo backward would give you 13.
- **Try this:** Switch the last lamp on and leave the other 4 as they were. Work through the final round again and check that the setting increases to 23.
