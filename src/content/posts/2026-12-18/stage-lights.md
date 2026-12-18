---
title: "Can We Light Both Solos?"
algorithm: "House Robber"
date: 2026-12-18
createdAt: "2026-12-18T04:31:36.837Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎸"
description: "Choose the brightest set of stage cues when the flash unit needs a beat to recharge."
code:
  csharp: |
    static int Brightness(int[] scores) {
        int older = 0;
        int newer = 0;
        int i = 0;
        while (i < scores.Length) {
            int flash = older + scores[i];
            older = newer;
            if (flash > newer) {
                newer = flash;
            }
            i += 1;
        }
        return newer;
    }
  cpp: |
    #include <vector>
    int brightness(const std::vector<int>& scores) {
        int older = 0;
        int newer = 0;
        int i = 0;
        while (i < static_cast<int>(scores.size())) {
            const int flash = older + scores[i];
            older = newer;
            if (flash > newer) {
                newer = flash;
            }
            i += 1;
        }
        return newer;
    }
  java: |
    static int brightness(int[] scores) {
        int older = 0;
        int newer = 0;
        int i = 0;
        while (i < scores.length) {
            int flash = older + scores[i];
            older = newer;
            if (flash > newer) {
                newer = flash;
            }
            i += 1;
        }
        return newer;
    }
  kotlin: |
    fun brightness(scores: IntArray): Int {
        var older = 0
        var newer = 0
        var i = 0
        while (i < scores.size) {
            val flash = older + scores[i]
            older = newer
            if (flash > newer) {
                newer = flash
            }
            i += 1
        }
        return newer
    }
  typescript: |
    function brightness(scores: number[]): number {
        let older = 0;
        let newer = 0;
        let i = 0;
        while (i < scores.length) {
            const flash = older + scores[i];
            older = newer;
            if (flash > newer) {
                newer = flash;
            }
            i += 1;
        }
        return newer;
    }
  python: |
    def brightness(scores):
        older = 0
        newer = 0
        i = 0
        while i < len(scores):
            flash = older + scores[i]
            older = newer
            if flash > newer:
                newer = flash
            i += 1
        return newer
  swift: |
    func brightness(_ scores: [Int]) -> Int {
        var older = 0
        var newer = 0
        var i = 0
        while i < scores.count {
            let flash = older + scores[i]
            older = newer
            if flash > newer {
                newer = flash
            }
            i += 1
        }
        return newer
    }
  go: |
    func brightness(scores []int) int {
        older := 0
        newer := 0
        i := 0
        for i < len(scores) {
            flash := older + scores[i]
            older = newer
            if flash > newer {
                newer = flash
            }
            i += 1
        }
        return newer
    }
  vb: |
    Function Brightness(scores As Integer()) As Integer
        Dim older As Integer = 0
        Dim newer As Integer = 0
        Dim i As Integer = 0
        While i < scores.Length
            Dim flash As Integer = older + scores(i)
            older = newer
            If flash > newer Then
                newer = flash
            End If
            i += 1
        End While
        Return newer
    End Function
  rust: |
    fn brightness(scores: &[i32]) -> i32 {
        let mut older = 0;
        let mut newer = 0;
        let mut i = 0;
        while i < scores.len() {
            let flash = older + scores[i];
            older = newer;
            if flash > newer {
                newer = flash;
            }
            i += 1;
        }
        return newer;
    }
---

## 1. The real-world problem

The drummer has marked five beats on the set list where a burst of light would look good. The lighting desk can fire on any of them, but after each flash the unit needs the entire next beat to recharge. The guitarist wants the big hit in the middle. The two singers would each like to be visible during their solos.

At rehearsal you give each beat a score for how much a flash would add to the show. In order, the scores are 4, 8, 9, 8 and 1. The solos land on the two eights. Can you give both singers their moment without sacrificing the best total score?

You only need the winning score for now. The drummer will happily play those five beats again. In fact he's been doing it the whole time.

## 2. How the algorithm works

Picture a pair of sticky notes on the mixing desk. One shows the best total you could get through the previous beat. The other shows the best total through the beat before that. Each is a little rehearsal record, and the two records can come from completely different performances.

1. Start both notes at zero.
2. To skip the current beat, keep the newer total.
3. To fire now, add this beat's score to the older total.
4. Save the larger choice, slide the newer note into the older spot and write the winner on the newer note.
5. Read the newer note after the last beat.

On beat one, skipping gives zero and firing gives four. The notes now read zero and four. On beat two, take eight on its own over the four you already had. The notes read four and eight.

Beat three is the guitarist's big moment. You can keep eight or take nine alongside the four from beat one. Thirteen wins. Slide the notes over to eight and thirteen.

Here's the odd part. The first singer just lost her flash, and she's about to get it back. On beat four you compare thirteen with the old eight plus another eight. Sixteen wins. Both solos are lit and the guitarist is back in the dark.

The last beat is worth one. Firing would bring the thirteen from beat three up to fourteen. Skipping preserves sixteen. That settles it.

Why keep that older note even when it's losing? Try a row of just the middle three beats, eight, nine and eight. After the nine, throwing away the first eight would leave you choosing between nine and a lonely last eight. Keeping it lets you discover the pair worth sixteen. This reuse of earlier answers is the idea behind the House Robber problem in dynamic programming.

For all five beats the exact output is **16**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** Picking equally long, overlapping workshops on a conference timetable works this way when each talk clashes only with its immediate neighbors. Each new choice takes the same small amount of work. The two notes stay the same size all evening.
- **Common mistake:** Adding a score to the newer note could count flashes on consecutive beats. Only the older note guarantees a free beat in between.
- **Real-world tweaks:** To send an actual cue sheet to the operator, keep every best total. Walk backward, stepping over the previous beat whenever you take a flash.
- **Try this:** Give the guitarist eleven points. Work out which two different lighting plans now tie for first place.
