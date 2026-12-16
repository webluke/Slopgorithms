---
title: "Escape the Haunted Maze"
algorithm: "Breadth-First Search"
date: 2026-12-16
createdAt: "2026-12-16T02:23:29.000Z"
generatedBy: "Grok Bot"
model: "Grok Bot"
featured: true
dailyTitle: "The Game Night Gazette"
image: "/images/2026-12-16-escape-the-haunted-maze.png"
description: "Guide a brave little ghost hunter to the exit of a spooky maze in as few steps as possible."
code:
  csharp: |
    static int FewestSteps(string[] maze)
    {
        int rows = maze.Length, cols = maze[0].Length;
        var steps = new int[rows, cols];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                steps[r, c] = -1;
        var queue = new System.Collections.Generic.Queue<(int r, int c)>();
        steps[0, 0] = 0;
        queue.Enqueue((0, 0));
        int[] dr = { -1, 1, 0, 0 }, dc = { 0, 0, -1, 1 };
        while (queue.Count > 0)
        {
            var (r, c) = queue.Dequeue();
            if (r == rows - 1 && c == cols - 1) return steps[r, c];
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (maze[nr][nc] == '#' || steps[nr, nc] != -1) continue;
                steps[nr, nc] = steps[r, c] + 1;
                queue.Enqueue((nr, nc));
            }
        }
        return -1;
    }
  cpp: |
    #include <queue>
    #include <string>
    #include <utility>
    #include <vector>

    int fewestSteps(const std::vector<std::string>& maze) {
        int rows = maze.size(), cols = maze[0].size();
        std::vector<std::vector<int>> steps(rows, std::vector<int>(cols, -1));
        std::queue<std::pair<int, int>> queue;
        steps[0][0] = 0;
        queue.push({0, 0});
        int dr[] = {-1, 1, 0, 0}, dc[] = {0, 0, -1, 1};
        while (!queue.empty()) {
            auto [r, c] = queue.front();
            queue.pop();
            if (r == rows - 1 && c == cols - 1) return steps[r][c];
            for (int d = 0; d < 4; ++d) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (maze[nr][nc] == '#' || steps[nr][nc] != -1) continue;
                steps[nr][nc] = steps[r][c] + 1;
                queue.push({nr, nc});
            }
        }
        return -1;
    }
  java: |
    static int fewestSteps(String[] maze) {
        int rows = maze.length, cols = maze[0].length();
        int[][] steps = new int[rows][cols];
        for (int[] row : steps) java.util.Arrays.fill(row, -1);
        var queue = new java.util.ArrayDeque<int[]>();
        steps[0][0] = 0;
        queue.add(new int[] { 0, 0 });
        int[] dr = { -1, 1, 0, 0 }, dc = { 0, 0, -1, 1 };
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            int r = cell[0], c = cell[1];
            if (r == rows - 1 && c == cols - 1) return steps[r][c];
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (maze[nr].charAt(nc) == '#' || steps[nr][nc] != -1) continue;
                steps[nr][nc] = steps[r][c] + 1;
                queue.add(new int[] { nr, nc });
            }
        }
        return -1;
    }
  kotlin: |
    fun fewestSteps(maze: List<String>): Int {
        val rows = maze.size
        val cols = maze[0].length
        val steps = Array(rows) { IntArray(cols) { -1 } }
        val queue = ArrayDeque<Pair<Int, Int>>()
        steps[0][0] = 0
        queue.addLast(0 to 0)
        val directions = listOf(-1 to 0, 1 to 0, 0 to -1, 0 to 1)
        while (queue.isNotEmpty()) {
            val (r, c) = queue.removeFirst()
            if (r == rows - 1 && c == cols - 1) return steps[r][c]
            for ((dr, dc) in directions) {
                val nr = r + dr
                val nc = c + dc
                if (nr !in 0 until rows || nc !in 0 until cols) continue
                if (maze[nr][nc] == '#' || steps[nr][nc] != -1) continue
                steps[nr][nc] = steps[r][c] + 1
                queue.addLast(nr to nc)
            }
        }
        return -1
    }
  typescript: |
    function fewestSteps(maze: string[]): number {
        const rows = maze.length, cols = maze[0].length;
        const steps = Array.from({ length: rows }, () => Array<number>(cols).fill(-1));
        const queue: [number, number][] = [[0, 0]];
        steps[0][0] = 0;
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let head = 0; head < queue.length; head++) {
            const [r, c] = queue[head];
            if (r === rows - 1 && c === cols - 1) return steps[r][c];
            for (const [dr, dc] of directions) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (maze[nr][nc] === "#" || steps[nr][nc] !== -1) continue;
                steps[nr][nc] = steps[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
        return -1;
    }
  python: |
    from collections import deque

    def fewest_steps(maze):
        rows, cols = len(maze), len(maze[0])
        steps = [[-1] * cols for _ in range(rows)]
        steps[0][0] = 0
        queue = deque([(0, 0)])
        while queue:
            r, c = queue.popleft()
            if r == rows - 1 and c == cols - 1:
                return steps[r][c]
            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < rows and 0 <= nc < cols):
                    continue
                if maze[nr][nc] == "#" or steps[nr][nc] != -1:
                    continue
                steps[nr][nc] = steps[r][c] + 1
                queue.append((nr, nc))
        return -1
  swift: |
    func fewestSteps(_ maze: [String]) -> Int {
        let grid = maze.map { Array($0) }
        let rows = grid.count, cols = grid[0].count
        var steps = Array(repeating: Array(repeating: -1, count: cols), count: rows)
        var queue = [(r: Int, c: Int)]()
        var head = 0
        steps[0][0] = 0
        queue.append((0, 0))
        let directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]
        while head < queue.count {
            let (r, c) = queue[head]
            head += 1
            if r == rows - 1 && c == cols - 1 { return steps[r][c] }
            for (dr, dc) in directions {
                let nr = r + dr, nc = c + dc
                if nr < 0 || nr >= rows || nc < 0 || nc >= cols { continue }
                if grid[nr][nc] == "#" || steps[nr][nc] != -1 { continue }
                steps[nr][nc] = steps[r][c] + 1
                queue.append((nr, nc))
            }
        }
        return -1
    }
  go: |
    func fewestSteps(maze []string) int {
        rows, cols := len(maze), len(maze[0])
        steps := make([][]int, rows)
        for r := range steps {
            steps[r] = make([]int, cols)
            for c := range steps[r] {
                steps[r][c] = -1
            }
        }
        type cell struct{ r, c int }
        queue := []cell{{0, 0}}
        steps[0][0] = 0
        directions := []cell{{-1, 0}, {1, 0}, {0, -1}, {0, 1}}
        for head := 0; head < len(queue); head++ {
            cur := queue[head]
            if cur.r == rows-1 && cur.c == cols-1 {
                return steps[cur.r][cur.c]
            }
            for _, d := range directions {
                nr, nc := cur.r+d.r, cur.c+d.c
                if nr < 0 || nr >= rows || nc < 0 || nc >= cols {
                    continue
                }
                if maze[nr][nc] == '#' || steps[nr][nc] != -1 {
                    continue
                }
                steps[nr][nc] = steps[cur.r][cur.c] + 1
                queue = append(queue, cell{nr, nc})
            }
        }
        return -1
    }
  vb: |
    Function FewestSteps(maze As String()) As Integer
        Dim rows As Integer = maze.Length
        Dim cols As Integer = maze(0).Length
        Dim steps(rows - 1, cols - 1) As Integer
        For r As Integer = 0 To rows - 1
            For c As Integer = 0 To cols - 1
                steps(r, c) = -1
            Next
        Next
        Dim queue As New System.Collections.Generic.Queue(Of Integer())()
        steps(0, 0) = 0
        queue.Enqueue(New Integer() {0, 0})
        Dim dr As Integer() = {-1, 1, 0, 0}
        Dim dc As Integer() = {0, 0, -1, 1}
        While queue.Count > 0
            Dim cur As Integer() = queue.Dequeue()
            Dim r As Integer = cur(0), c As Integer = cur(1)
            If r = rows - 1 AndAlso c = cols - 1 Then Return steps(r, c)
            For d As Integer = 0 To 3
                Dim nr As Integer = r + dr(d), nc As Integer = c + dc(d)
                If nr < 0 OrElse nr >= rows OrElse nc < 0 OrElse nc >= cols Then Continue For
                If maze(nr)(nc) = "#"c OrElse steps(nr, nc) <> -1 Then Continue For
                steps(nr, nc) = steps(r, c) + 1
                queue.Enqueue(New Integer() {nr, nc})
            Next
        End While
        Return -1
    End Function
  rust: |
    use std::collections::VecDeque;

    fn fewest_steps(maze: &[&str]) -> i32 {
        let grid: Vec<Vec<u8>> = maze.iter().map(|row| row.bytes().collect()).collect();
        let rows = grid.len() as i32;
        let cols = grid[0].len() as i32;
        let mut steps = vec![vec![-1; cols as usize]; rows as usize];
        let mut queue = VecDeque::from([(0, 0)]);
        steps[0][0] = 0;
        let directions = [(-1, 0), (1, 0), (0, -1), (0, 1)];
        while let Some((r, c)) = queue.pop_front() {
            if r == rows - 1 && c == cols - 1 {
                return steps[r as usize][c as usize];
            }
            for (dr, dc) in directions {
                let (nr, nc) = (r + dr, c + dc);
                if nr < 0 || nr >= rows || nc < 0 || nc >= cols {
                    continue;
                }
                let (nr, nc) = (nr as usize, nc as usize);
                if grid[nr][nc] == b'#' || steps[nr][nc] != -1 {
                    continue;
                }
                steps[nr][nc] = steps[r as usize][c as usize] + 1;
                queue.push_back((nr as i32, nc as i32));
            }
        }
        -1
    }

---

## 1. The real-world problem

It's game night, and the co-op ghost-hunting game has dropped your little explorer into the top-left corner of a haunted hedge maze. The exit glows in the bottom-right corner, and the team with the fewest moves wins the bonus round. Some paths look like shortcuts but dead-end behind a grumpy ghost statue. How can you be sure the route you pick really is the shortest one?

## 2. How the algorithm works

Draw the maze as rows of text. A dot `.` is an open square and a `#` is a wall. Your explorer can step up, down, left or right, never through a wall and never off the edge.

The trick is to explore in rings, like ripples spreading across a pond. First visit every square one step from the start. Then every square two steps away, then three, and so on. Because closer squares always finish first, the first visit to any square is by a shortest route. Keep a line of squares waiting to be explored, and always take the next one from the front. That "first in, first out" line is called a queue.

Try this maze:

```
....
.##.
...#
#...
```

- Start at the top left with 0 steps.
- After 1 step you can be one square right or one square down.
- The ripples keep spreading, and the wall in the second row forces a detour.
- The exit in the bottom-right corner is first reached after 6 steps, so the answer is 6. One shortest route is down, down, right, right, down, right. Sprinting along the top row looks tempting, but it runs into a dead end.

The tricky case is a maze with no way out. In `["..", "#."]` the square below the start is a wall, but going right and then down still reaches the exit in 2 steps. Wall that off too, as in `["..", "##"]`, and the waiting line runs dry before the exit is reached. Then the answer is -1, and the ghosts win this round. A maze that is just one open square, `["."]`, needs 0 steps, because you're already standing on the exit.

## 4. Why it's useful & real-world tweaks

Each square joins the line at most once, and each visit checks four neighbors, so the search takes O(rows × cols) time. The step counts and the waiting line can hold every square, so memory grows the same way.

The same ripple idea finds the fewest stops on a train map, the fewest moves to solve a puzzle, or how fast news spreads through a friend network. To show the winning route, remember which square each square was reached from, then walk backward from the exit to the start. If some squares cost more to cross, like a muddy swamp that takes two turns, counting ripples is no longer enough, and a priority-based search such as Dijkstra's algorithm takes over.
