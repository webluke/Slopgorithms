---
title: "Somebody Has to Referee"
algorithm: "Equilibrium Index"
date: 2026-12-18
createdAt: "2026-12-18T04:32:36.719Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🪢"
description: "Pick one camper to step out of line so the two sides pull with equal strength."
code:
  csharp: |
    static int Referee(int[] scores) {
        int right = 0;
        int i = 0;
        while (i < scores.Length) {
            right += scores[i];
            i += 1;
        }
        int left = 0;
        i = 0;
        while (i < scores.Length) {
            right -= scores[i];
            if (left == right) {
                return i + 1;
            }
            left += scores[i];
            i += 1;
        }
        return 0;
    }
  cpp: |
    #include <vector>
    int referee(const std::vector<int>& scores) {
        int right = 0;
        int i = 0;
        while (i < static_cast<int>(scores.size())) {
            right += scores[i];
            i += 1;
        }
        int left = 0;
        i = 0;
        while (i < static_cast<int>(scores.size())) {
            right -= scores[i];
            if (left == right) {
                return i + 1;
            }
            left += scores[i];
            i += 1;
        }
        return 0;
    }
  java: |
    static int referee(int[] scores) {
        int right = 0;
        int i = 0;
        while (i < scores.length) {
            right += scores[i];
            i += 1;
        }
        int left = 0;
        i = 0;
        while (i < scores.length) {
            right -= scores[i];
            if (left == right) {
                return i + 1;
            }
            left += scores[i];
            i += 1;
        }
        return 0;
    }
  kotlin: |
    fun referee(scores: IntArray): Int {
        var right = 0
        var i = 0
        while (i < scores.size) {
            right += scores[i]
            i += 1
        }
        var left = 0
        i = 0
        while (i < scores.size) {
            right -= scores[i]
            if (left == right) {
                return i + 1
            }
            left += scores[i]
            i += 1
        }
        return 0
    }
  typescript: |
    function referee(scores: number[]): number {
        let right = 0;
        let i = 0;
        while (i < scores.length) {
            right += scores[i];
            i += 1;
        }
        let left = 0;
        i = 0;
        while (i < scores.length) {
            right -= scores[i];
            if (left == right) {
                return i + 1;
            }
            left += scores[i];
            i += 1;
        }
        return 0;
    }
  python: |
    def referee(scores):
        right = 0
        i = 0
        while i < len(scores):
            right += scores[i]
            i += 1
        left = 0
        i = 0
        while i < len(scores):
            right -= scores[i]
            if left == right:
                return i + 1
            left += scores[i]
            i += 1
        return 0
  swift: |
    func referee(_ scores: [Int]) -> Int {
        var right = 0
        var i = 0
        while i < scores.count {
            right += scores[i]
            i += 1
        }
        var left = 0
        i = 0
        while i < scores.count {
            right -= scores[i]
            if left == right {
                return i + 1
            }
            left += scores[i]
            i += 1
        }
        return 0
    }
  go: |
    func referee(scores []int) int {
        right := 0
        i := 0
        for i < len(scores) {
            right += scores[i]
            i += 1
        }
        left := 0
        i = 0
        for i < len(scores) {
            right -= scores[i]
            if left == right {
                return i + 1
            }
            left += scores[i]
            i += 1
        }
        return 0
    }
  vb: |
    Function Referee(scores As Integer()) As Integer
        Dim right As Integer = 0
        Dim i As Integer = 0
        While i < scores.Length
            right += scores(i)
            i += 1
        End While
        Dim left As Integer = 0
        i = 0
        While i < scores.Length
            right -= scores(i)
            If left = right Then
                Return i + 1
            End If
            left += scores(i)
            i += 1
        End While
        Return 0
    End Function
  rust: |
    fn referee(scores: &[i32]) -> i32 {
        let mut right = 0;
        let mut i = 0;
        while i < scores.len() {
            right += scores[i];
            i += 1;
        }
        let mut left = 0;
        i = 0;
        while i < scores.len() {
            right -= scores[i];
            if left == right {
                return (i + 1) as i32;
            }
            left += scores[i];
            i += 1;
        }
        return 0;
    }
---

## 1. The real-world problem

Seven campers are lined up along a rope at the Friday field day. Everyone has a favorite spot, two kids have already dug footholds, and the counselor has decided that asking them to rearrange themselves would take the rest of the afternoon.

One camper gets the whistle. Everybody to the left of that camper pulls one way and everybody to the right pulls the other. The referee steps off the rope entirely. Can you pick someone who leaves the teams evenly matched?

Yesterday's practice pulls gave the campers strength scores of 3, 1, 2, 9, 4, 1 and 1, in that order. Count places starting at one. We want the first place that balances the scores, with zero reserved for a line where nobody works. For this little scorekeeper, even an empty side has a score of zero.

## 2. How the algorithm works

Think of a kitchen scale with two pans and a row of little brass weights. Start with all the weights in the right pan. Transfer them to the left one at a time. There's a brief moment when the weight you're moving is in your hand, and that's exactly when to read the scale.

1. Add everyone's scores to get the starting weight on the right.
2. Start the left side at zero.
3. Lift the next camper's score out of the right side.
4. If the sides match, return that camper's place.
5. Otherwise put the score on the left and keep going. Return zero if you run out.

The right pan starts at twenty-one. Lift the three. That leaves eighteen on the right and nothing on the left. Put the three down on the left.

Lift the one. Now you have three against seventeen. Slide the one across. Lift the two and you're comparing four against fifteen. Still lopsided. Put the two with its teammates and the left side reaches six.

Now lift the nine. The right side drops all the way to six. The left side is already at six. Hand the whistle to camper four.

Notice that we just split an odd total evenly. If you'd spent the first minute trying to divide twenty-one into two whole equal shares, you might have called the game off. The referee takes nine points out of circulation. That missing weight is the whole idea of an equilibrium index.

For a less cooperative lineup, try three, one and three with another one on the end. The comparisons are zero against five, three against four, four against one and seven against zero. The lead changes hands without ever producing a tie. The answer there is zero.

For the seven campers, the exact output is **4**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** Choosing a person in a queue to collect donations while the groups ahead and behind contribute equal amounts uses the same running totals. Two walks along the line are enough. Twice the campers means about twice the work and the same two pans.
- **Common mistake:** Moving the weight straight across counts the referee on the left. Pause with your hand in the air.
- **Real-world tweaks:** For an actual game, require at least one camper on each side. Still transfer the first camper's score before considering the second.
- **Try this:** Put two campers with zero scores between two equally strong pullers. Check which of the two gets the whistle.
