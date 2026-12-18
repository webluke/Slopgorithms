---
title: "The Last Gondola Down"
algorithm: "Two Pointers"
date: 2026-12-18
createdAt: "2026-12-18T04:31:07.554Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: true
dailyTitle: "The Last Lift Edition"
image: "/images/2026-12-18-gondolas.png"
description: "Pair freight crates for the ride down the mountain and see why the lightest one might have to wait."
code:
  csharp: |
    static int Cabins(int[] weights) {
        int left = 0;
        int right = weights.Length;
        int trips = 0;
        while (left < right) {
            right -= 1;
            if (left < right && weights[left] + weights[right] <= 10) {
                left += 1;
            }
            trips += 1;
        }
        return trips;
    }
  cpp: |
    #include <vector>
    int cabins(const std::vector<int>& weights) {
        int left = 0;
        int right = static_cast<int>(weights.size());
        int trips = 0;
        while (left < right) {
            right -= 1;
            if (left < right && weights[left] + weights[right] <= 10) {
                left += 1;
            }
            trips += 1;
        }
        return trips;
    }
  java: |
    static int cabins(int[] weights) {
        int left = 0;
        int right = weights.length;
        int trips = 0;
        while (left < right) {
            right -= 1;
            if (left < right && weights[left] + weights[right] <= 10) {
                left += 1;
            }
            trips += 1;
        }
        return trips;
    }
  kotlin: |
    fun cabins(weights: IntArray): Int {
        var left = 0
        var right = weights.size
        var trips = 0
        while (left < right) {
            right -= 1
            if (left < right && weights[left] + weights[right] <= 10) {
                left += 1
            }
            trips += 1
        }
        return trips
    }
  typescript: |
    function cabins(weights: number[]): number {
        let left = 0;
        let right = weights.length;
        let trips = 0;
        while (left < right) {
            right -= 1;
            if (left < right && weights[left] + weights[right] <= 10) {
                left += 1;
            }
            trips += 1;
        }
        return trips;
    }
  python: |
    def cabins(weights):
        left = 0
        right = len(weights)
        trips = 0
        while left < right:
            right -= 1
            if left < right and weights[left] + weights[right] <= 10:
                left += 1
            trips += 1
        return trips
  swift: |
    func cabins(_ weights: [Int]) -> Int {
        var left = 0
        var right = weights.count
        var trips = 0
        while left < right {
            right -= 1
            if left < right && weights[left] + weights[right] <= 10 {
                left += 1
            }
            trips += 1
        }
        return trips
    }
  go: |
    func cabins(weights []int) int {
        left := 0
        right := len(weights)
        trips := 0
        for left < right {
            right -= 1
            if left < right && weights[left] + weights[right] <= 10 {
                left += 1
            }
            trips += 1
        }
        return trips
    }
  vb: |
    Function Cabins(weights As Integer()) As Integer
        Dim left As Integer = 0
        Dim right As Integer = weights.Length
        Dim trips As Integer = 0
        While left < right
            right -= 1
            If left < right AndAlso weights(left) + weights(right) <= 10 Then
                left += 1
            End If
            trips += 1
        End While
        Return trips
    End Function
  rust: |
    fn cabins(weights: &[i32]) -> i32 {
        let mut left = 0;
        let mut right = weights.len();
        let mut trips = 0;
        while left < right {
            right -= 1;
            if left < right && weights[left] + weights[right] <= 10 {
                left += 1;
            }
            trips += 1;
        }
        return trips;
    }
---

## 1. The real-world problem

The ski lodge closes in twenty minutes. You have six crates of rental gear on the platform, three empty freight cabins coming up the cable and a very specific interest in getting home for dinner. If all six crates fit on those three cabins, you can lock up. Otherwise you need to call the operator for another one.

Each cabin has two floor slots and can carry ten units of freight. Every crate fits on its own. The crates are already lined up by weight, lightest first. Their tags read 1, 2, 4, 6, 7 and 9. You can reach either end of the line. Which two do you send first?

The couple who packed the boots suggest loading the two little ones together. They fit beautifully. Unfortunately, this leaves you standing next to a nine with absolutely nothing small enough to keep it company.

## 2. How the algorithm works

Think of two bookends on a shelf. Every time you take a book off one end, slide that bookend inward to touch the next book. The two pointers are just a way to keep track of where those bookends sit without actually moving any crates.

1. Put a finger on each end of the sorted line.
2. Reserve a cabin for the heaviest remaining crate.
3. If a different crate remains and the lightest one fits beside it, take that one too.
4. Move only the fingers whose crates you took one place inward and count the cabin.
5. Repeat until the fingers cross.

The code keeps the right marker one place beyond the last available crate, moving it back to pick up each heavy crate.

Start with nine. It has room for exactly one unit, and the other finger happens to be on one. Send them down together. The fingers now point to two and seven.

Seven could take three more units. Two will do. That leaves a little unused capacity, which feels wasteful until you look at the next crate. Four would put the cabin over the limit.

Now four and six slide into the last cabin together. The fingers have traded places. There's nothing left on the platform.

Notice what happened to the nine. Loading it first gave the smallest crate a job that none of the others could do. Even when several partners would fit, choosing the lightest is safe. Suppose a better plan paired the heavy crate with somebody else and sent the lightest with another partner. Swap the partners. The displaced crate can ride with that other partner because the other partner weighs at most as much as the heavy crate. A vacant slot makes the swap easier still.

Try changing the one to a two. Nine now has to ride alone. Leave the left finger right where it is. Seven takes the first two, six takes the second two, and four gets a cabin to itself. That's four cabins, even though the combined weight is only thirty units.

For the original line, the exact output is **3**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A rental desk matching pairs of gear bags to two compartments on a luggage cart faces the same decision. Each bag leaves the line once, so twice as many bags take roughly twice the work. Two positions and a count are enough extra storage.
- **Common mistake:** Reaching for the ends of an unsorted line can strand a perfectly good partner somewhere in the middle. Sorting first adds work.
- **Real-world tweaks:** Check individual tags before loading. A crate heavier than ten needs a different service, even if every cabin is empty.
- **Try this:** Lower the cabin limit to nine and trace which crate gets the first solo trip.
