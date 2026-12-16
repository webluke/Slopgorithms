---
title: "Undo the Last Stroke"
algorithm: "Stack"
date: 2026-12-15
createdAt: "2026-12-16T00:44:29.732Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎨"
description: "Replay a drawing session and recover the last visible brushstroke."
code:
  csharp: |
    static int LastStroke(int[] events)
    {
        var strokes = new System.Collections.Generic.Stack<int>();
        foreach (int id in events)
        {
            if (id == 0) strokes.TryPop(out _);
            else strokes.Push(id);
        }
        return strokes.TryPeek(out int top) ? top : 0;
    }
  cpp: |
    #include <stack>
    #include <vector>

    int lastStroke(const std::vector<int>& events) {
        std::stack<int> strokes;
        for (int id : events) {
            if (id != 0) strokes.push(id);
            else if (!strokes.empty()) strokes.pop();
        }
        return strokes.empty() ? 0 : strokes.top();
    }
  java: |
    static int lastStroke(int[] events) {
        var strokes = new java.util.ArrayDeque<Integer>();
        for (int id : events) {
            if (id == 0) strokes.poll();
            else strokes.push(id);
        }
        return strokes.isEmpty() ? 0 : strokes.peek();
    }
  kotlin: |
    fun lastStroke(events: IntArray): Int {
        val strokes = ArrayDeque<Int>()
        for (id in events) {
            if (id == 0) strokes.removeLastOrNull()
            else strokes.addLast(id)
        }
        return strokes.lastOrNull() ?: 0
    }
  typescript: |
    function lastStroke(events: number[]): number {
        const strokes: number[] = [];
        for (const id of events) {
            if (id === 0) strokes.pop();
            else strokes.push(id);
        }
        return strokes.at(-1) ?? 0;
    }
  python: |
    def last_stroke(events):
        strokes = []
        for stroke in events:
            if stroke:
                strokes.append(stroke)
            elif strokes:
                strokes.pop()
        return strokes[-1] if strokes else 0
  swift: |
    func lastStroke(_ events: [Int]) -> Int {
        var strokes = [Int]()
        for id in events {
            if id == 0 { _ = strokes.popLast() }
            else { strokes.append(id) }
        }
        return strokes.last ?? 0
    }
  go: |
    func lastStroke(events []int) int {
        var strokes []int
        for _, id := range events {
            if id != 0 {
                strokes = append(strokes, id)
            } else if len(strokes) > 0 {
                strokes = strokes[:len(strokes)-1]
            }
        }
        if len(strokes) == 0 {
            return 0
        }
        return strokes[len(strokes)-1]
    }
  vb: |
    Function LastStroke(events As Integer()) As Integer
        Dim strokes As New System.Collections.Generic.Stack(Of Integer)()
        For Each id As Integer In events
            If id <> 0 Then
                strokes.Push(id)
            ElseIf strokes.Count > 0 Then
                strokes.Pop()
            End If
        Next
        Return If(strokes.Count = 0, 0, strokes.Peek())
    End Function
  rust: |
    fn last_stroke(events: &[i32]) -> i32 {
        let mut strokes = Vec::new();
        for &id in events {
            if id == 0 {
                strokes.pop();
            } else {
                strokes.push(id);
            }
        }
        strokes.pop().unwrap_or(0)
    }
---

## 1. The real-world problem

You draw a blue line, a pink star and an orange sun. Two taps on Undo should leave the blue line on top. How can the editor keep track without rescanning the entire drawing?

## 2. How the algorithm works

Use positive integers as stroke IDs and zero as Undo. Push each stroke onto a stack. On Undo, pop the newest stroke if one exists. The top holds the last surviving stroke. For `[4, 8, 2, 0, 0]`, removing 2 and then 8 leaves 4. Return zero for a blank canvas.

## 4. Why it's useful & real-world tweaks

Processing n events takes O(n) time and at most O(n) space. To add Redo, move undone strokes to a second stack. When the artist draws a new stroke, clear that stack because the edit history has branched.
