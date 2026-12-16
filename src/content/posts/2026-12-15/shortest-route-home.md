---
title: "The Shortest Route Home"
algorithm: "Dijkstra’s Algorithm"
date: 2026-12-15
createdAt: "2026-12-16T00:43:04.292Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: true
dailyTitle: "The Rush Hour Edition"
image: /images/2026-12-15-shortest-route-home.png
description: "Beat rush hour by finding the fastest path through a city of one-way streets and unpredictable traffic."
code:
  csharp: |
    static int Minutes(int[][] roads)
    {
        int n = roads.Length;
        var time = new int[n];
        System.Array.Fill(time, int.MaxValue);
        var done = new bool[n];
        time[0] = 0;
        while (true)
        {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || time[i] < time[u])) u = i;
            if (u < 0 || time[u] == int.MaxValue) return -1;
            if (u == n - 1) return time[u];
            done[u] = true;
            for (int v = 0; v < n; v++)
            {
                int w = roads[u][v];
                if (w >= 0 && w < time[v] - time[u])
                    time[v] = time[u] + w;
            }
        }
    }
  cpp: |
    #include <vector>
    #include <climits>

    int minutes(const std::vector<std::vector<int>>& roads) {
        int n = roads.size();
        std::vector<int> time(n, INT_MAX);
        std::vector<bool> done(n);
        time[0] = 0;
        while (true) {
            int u = -1;
            for (int i = 0; i < n; ++i)
                if (!done[i] && (u < 0 || time[i] < time[u])) u = i;
            if (u < 0 || time[u] == INT_MAX) return -1;
            if (u == n - 1) return time[u];
            done[u] = true;
            for (int v = 0; v < n; ++v) {
                int w = roads[u][v];
                if (w >= 0 && w < time[v] - time[u])
                    time[v] = time[u] + w;
            }
        }
    }
  java: |
    static int minutes(int[][] roads) {
        int n = roads.length;
        int[] time = new int[n];
        java.util.Arrays.fill(time, Integer.MAX_VALUE);
        boolean[] done = new boolean[n];
        time[0] = 0;
        while (true) {
            int u = -1;
            for (int i = 0; i < n; i++)
                if (!done[i] && (u < 0 || time[i] < time[u])) u = i;
            if (u < 0 || time[u] == Integer.MAX_VALUE) return -1;
            if (u == n - 1) return time[u];
            done[u] = true;
            for (int v = 0; v < n; v++) {
                int w = roads[u][v];
                if (w >= 0 && w < time[v] - time[u])
                    time[v] = time[u] + w;
            }
        }
    }
  kotlin: |
    fun minutes(roads: Array<IntArray>): Int {
        val time = IntArray(roads.size) { Int.MAX_VALUE }
        val done = BooleanArray(roads.size)
        time[0] = 0
        while (true) {
            val u = roads.indices.filter { !done[it] }
                .minByOrNull { time[it] } ?: return -1
            if (time[u] == Int.MAX_VALUE) return -1
            if (u == roads.lastIndex) return time[u]
            done[u] = true
            for ((v, w) in roads[u].withIndex())
                if (w >= 0 && w < time[v] - time[u])
                    time[v] = time[u] + w
        }
    }
  typescript: |
    function minutes(roads: number[][]): number {
        const n = roads.length;
        const time = Array<number>(n).fill(Infinity);
        const done = Array<boolean>(n).fill(false);
        time[0] = 0;
        while (true) {
            let u = -1;
            for (let i = 0; i < n; i++)
                if (!done[i] && (u < 0 || time[i] < time[u])) u = i;
            if (u < 0 || time[u] === Infinity) return -1;
            if (u === n - 1) return time[u];
            done[u] = true;
            roads[u].forEach((w, v) => {
                if (w >= 0) time[v] = Math.min(time[v], time[u] + w);
            });
        }
    }
  python: |
    def minutes(roads):
        time = [float("inf")] * len(roads)
        time[0] = 0
        remaining = set(range(len(roads)))
        while remaining:
            u = min(remaining, key=time.__getitem__)
            if time[u] == float("inf"):
                return -1
            if u == len(roads) - 1:
                return time[u]
            remaining.remove(u)
            for v, w in enumerate(roads[u]):
                if w >= 0:
                    time[v] = min(time[v], time[u] + w)
  swift: |
    func minutes(_ roads: [[Int]]) -> Int {
        var time = Array(repeating: Int.max, count: roads.count)
        var done = Array(repeating: false, count: roads.count)
        time[0] = 0
        while let u = roads.indices.filter({ !done[$0] })
            .min(by: { time[$0] < time[$1] }) {
            if time[u] == Int.max { return -1 }
            if u == roads.count - 1 { return time[u] }
            done[u] = true
            for (v, w) in roads[u].enumerated() {
                if w >= 0 && w < time[v] - time[u] {
                    time[v] = time[u] + w
                }
            }
        }
        return -1
    }
  go: |
    func minutes(roads [][]int) int {
        n := len(roads)
        dist := make([]int, n)
        done := make([]bool, n)
        for i := 1; i < n; i++ {
            dist[i] = -1 // No route yet.
        }
        for {
            u := -1
            for i, d := range dist {
                if !done[i] && d >= 0 && (u == -1 || d < dist[u]) {
                    u = i
                }
            }
            if u == -1 {
                return -1
            }
            if u == n-1 {
                return dist[u]
            }
            done[u] = true
            for v, weight := range roads[u] {
                if weight < 0 || done[v] {
                    continue
                }
                candidate := dist[u] + weight
                if dist[v] == -1 || candidate < dist[v] {
                    dist[v] = candidate
                }
            }
        }
    }
  vb: |
    Function Minutes(roads As Integer()()) As Integer
        Dim n As Integer = roads.Length
        Dim dist(n - 1) As Integer
        Dim done(n - 1) As Boolean
        Array.Fill(dist, Integer.MaxValue)
        dist(0) = 0

        Do
            Dim u As Integer = -1
            For i As Integer = 0 To n - 1
                If Not done(i) AndAlso (u = -1 OrElse dist(i) < dist(u)) Then
                    u = i
                End If
            Next
            If u = -1 OrElse dist(u) = Integer.MaxValue Then Return -1
            If u = n - 1 Then Return dist(u)
            done(u) = True

            For v As Integer = 0 To n - 1
                Dim weight As Integer = roads(u)(v)
                If weight >= 0 AndAlso weight < dist(v) - dist(u) Then
                    dist(v) = dist(u) + weight
                End If
            Next
        Loop
    End Function
  rust: |
    fn minutes(roads: &[Vec<i32>]) -> i32 {
        let n = roads.len();
        let mut dist = vec![i32::MAX; n];
        let mut done = vec![false; n];
        dist[0] = 0;

        while let Some(u) = (0..n)
            .filter(|&i| !done[i])
            .min_by_key(|&i| dist[i])
        {
            if dist[u] == i32::MAX {
                return -1;
            }
            if u == n - 1 {
                return dist[u];
            }
            done[u] = true;
            for (v, &weight) in roads[u].iter().enumerate() {
                if weight >= 0 {
                    dist[v] = dist[v].min(dist[u].saturating_add(weight));
                }
            }
        }
        -1
    }
---

## 1. The real-world problem

Your map offers a nine-minute drive straight home. The cafe is two minutes away, and the road from there gets you home in three more. A detour saves four minutes. How do you spot that shortcut among thousands of intersections?

## 2. How the algorithm works

Give each intersection a number and store travel times in a square matrix. A zero on the diagonal means staying put. Use `-1` for a missing road and nonnegative minutes for every other entry.

Start at intersection 0 with a time of zero. Pick the unvisited intersection with the smallest known time and mark it final. Try each outgoing road, keeping any faster arrival. Because travel times can’t be negative, a later stop can never improve a finalized time.

Try `[[0,2,9],[-1,0,3],[-1,-1,0]]`. The first pass sets home to 9. The cafe comes next, improving home to `2 + 3 = 5`. The function returns the time to the last intersection, or `-1` if unreachable.

## 4. Why it's useful & real-world tweaks

Scanning a matrix takes O(V²) time and O(V) extra space for V intersections. Use a nonempty matrix with totals below the integer limit. For sparse street maps, store only actual roads and use a min-heap. Save the previous intersection on each improvement to reconstruct the turns. If traffic changes, refresh the weights and run the search again.
