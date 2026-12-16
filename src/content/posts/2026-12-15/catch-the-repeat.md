---
title: "Catch the Repeat Track"
algorithm: "Hash Set"
date: 2026-12-15
createdAt: "2026-12-16T00:44:29.689Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎧"
description: "Spot the first song that plays twice in a shuffled playlist."
code:
  csharp: |
    static int Repeat(int[] tracks)
    {
        var seen = new System.Collections.Generic.HashSet<int>();
        foreach (int id in tracks)
            if (!seen.Add(id)) return id;
        return -1;
    }
  cpp: |
    #include <unordered_set>
    #include <vector>

    int repeat(const std::vector<int>& tracks) {
        std::unordered_set<int> seen;
        for (int id : tracks)
            if (!seen.insert(id).second) return id;
        return -1;
    }
  java: |
    static int repeat(int[] tracks) {
        var seen = new java.util.HashSet<Integer>();
        for (int id : tracks)
            if (!seen.add(id)) return id;
        return -1;
    }
  kotlin: |
    fun repeatTrack(tracks: IntArray): Int {
        val seen = hashSetOf<Int>()
        for (id in tracks)
            if (!seen.add(id)) return id
        return -1
    }
  typescript: |
    function repeatTrack(tracks: number[]): number {
        const seen = new Set<number>();
        for (const id of tracks) {
            if (seen.has(id)) return id;
            seen.add(id);
        }
        return -1;
    }
  python: |
    def repeat_track(tracks):
        seen = set()
        for track in tracks:
            if track in seen:
                return track
            seen.add(track)
        return -1
  swift: |
    func repeatTrack(_ tracks: [Int]) -> Int {
        var seen = Set<Int>()
        for id in tracks {
            if !seen.insert(id).inserted { return id }
        }
        return -1
    }
  go: |
    func repeatTrack(tracks []int) int {
        seen := make(map[int]bool)
        for _, id := range tracks {
            if seen[id] {
                return id
            }
            seen[id] = true
        }
        return -1
    }
  vb: |
    Function RepeatTrack(tracks As Integer()) As Integer
        Dim seen As New System.Collections.Generic.HashSet(Of Integer)()
        For Each id As Integer In tracks
            If Not seen.Add(id) Then Return id
        Next
        Return -1
    End Function
  rust: |
    fn repeat_track(tracks: &[i32]) -> i32 {
        let mut seen = std::collections::HashSet::new();
        for &id in tracks {
            if !seen.insert(id) {
                return id;
            }
        }
        -1
    }
---

## 1. The real-world problem

Halfway through a long drive you hear a familiar intro. Did shuffle play that track twice? Given nonnegative track IDs in playback order, find the first ID to make a second appearance.

## 2. How the algorithm works

Start with an empty set. Before storing each track, check whether it’s already there. For `[7, 3, 9, 3, 7]`, the second 3 ends the scan. Even though 7 started the playlist, its repeat comes later. Return `-1` when every ID is unique.

## 4. Why it's useful & real-world tweaks

Hash lookups take constant time on average, giving O(n) expected time and O(n) space. To report the gap between plays, replace the set with a map from track ID to its first index.
