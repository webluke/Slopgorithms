---
title: "Make Room for Volume Two"
algorithm: "Insertion Sort"
date: 2026-12-17
createdAt: "2026-12-17T04:33:25.186Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "📚"
description: "Count the sideways shuffles it takes to put a cart of comics in order while keeping duplicate copies in line."
code:
  csharp: |
    static int Moves(int[] books) {
        int shifts = 0;
        int i = 1;
        while (i < books.Length) {
            int incoming = books[i];
            int gap = i;
            while (gap > 0 && books[gap - 1] > incoming) {
                books[gap] = books[gap - 1];
                shifts += 1;
                gap -= 1;
            }
            books[gap] = incoming;
            i += 1;
        }
        return shifts;
    }
  cpp: |
    #include <vector>

    int moves(std::vector<int>& books) {
        int shifts = 0;
        int i = 1;
        while (i < static_cast<int>(books.size())) {
            int incoming = books[i];
            int gap = i;
            while (gap > 0 && books[gap - 1] > incoming) {
                books[gap] = books[gap - 1];
                shifts += 1;
                gap -= 1;
            }
            books[gap] = incoming;
            i += 1;
        }
        return shifts;
    }
  java: |
    static int moves(int[] books) {
        int shifts = 0;
        int i = 1;
        while (i < books.length) {
            int incoming = books[i];
            int gap = i;
            while (gap > 0 && books[gap - 1] > incoming) {
                books[gap] = books[gap - 1];
                shifts += 1;
                gap -= 1;
            }
            books[gap] = incoming;
            i += 1;
        }
        return shifts;
    }
  kotlin: |
    fun moves(input: IntArray): Int {
        val books = input
        var shifts = 0
        var i = 1
        while (i < books.size) {
            val incoming = books[i]
            var gap = i
            while (gap > 0 && books[gap - 1] > incoming) {
                books[gap] = books[gap - 1]
                shifts += 1
                gap -= 1
            }
            books[gap] = incoming
            i += 1
        }
        return shifts
    }
  typescript: |
    function moves(books: number[]): number {
        let shifts = 0;
        let i = 1;
        while (i < books.length) {
            const incoming = books[i];
            let gap = i;
            while (gap > 0 && books[gap - 1] > incoming) {
                books[gap] = books[gap - 1];
                shifts += 1;
                gap -= 1;
            }
            books[gap] = incoming;
            i += 1;
        }
        return shifts;
    }
  python: |
    def moves(books):
        shifts = 0
        i = 1
        while i < len(books):
            incoming = books[i]
            gap = i
            while gap > 0 and books[gap - 1] > incoming:
                books[gap] = books[gap - 1]
                shifts += 1
                gap -= 1
            books[gap] = incoming
            i += 1
        return shifts
  swift: |
    func moves(_ input: [Int]) -> Int {
        var books = input
        var shifts = 0
        var i = 1
        while i < books.count {
            let incoming = books[i]
            var gap = i
            while gap > 0 && books[gap - 1] > incoming {
                books[gap] = books[gap - 1]
                shifts += 1
                gap -= 1
            }
            books[gap] = incoming
            i += 1
        }
        return shifts
    }
  go: |
    func moves(books []int) int {
        shifts := 0
        i := 1
        for i < len(books) {
            incoming := books[i]
            gap := i
            for gap > 0 && books[gap - 1] > incoming {
                books[gap] = books[gap - 1]
                shifts += 1
                gap -= 1
            }
            books[gap] = incoming
            i += 1
        }
        return shifts
    }
  vb: |
    Function Moves(books As Integer()) As Integer
        Dim shifts As Integer = 0
        Dim i As Integer = 1
        While i < books.Length
            Dim incoming As Integer = books(i)
            Dim gap As Integer = i
            While gap > 0 AndAlso books(gap - 1) > incoming
                books(gap) = books(gap - 1)
                shifts += 1
                gap -= 1
            End While
            books(gap) = incoming
            i += 1
        End While
        Return shifts
    End Function
  rust: |
    fn moves(books: &mut [i32]) -> i32 {
        let mut shifts = 0;
        let mut i = 1;
        while i < books.len() {
            let incoming = books[i];
            let mut gap = i;
            while gap > 0 && books[gap - 1] > incoming {
                books[gap] = books[gap - 1];
                shifts += 1;
                gap -= 1;
            }
            books[gap] = incoming;
            i += 1;
        }
        return shifts;
    }
---

## 1. The real-world problem

The library's new comic display has a shelf exactly five books wide. The delivery cart holds volumes 4, 2, 5, 2 and 1, in that order. You have to unload from the front because the back wheel is wedged against a radiator. Every book you slide along the rough wooden shelf makes a noise that carries clear across the reading room.

You want to keep the display in order as you go. That way a kid can grab the next volume even if you get called over to negotiate a printer jam halfway through. When two copies have the same number, the one that arrived first should stay on the left. It has the nicer cover.

How many times will you need to slide a shelved book one position to the right? Putting the new book in its spot is free. The librarian is counting squeaks.

## 2. How the algorithm works

Think about picking up a hand of playing cards one card at a time. Your thumb peels back the high cards until you spot a gap for the new one. Everything to the left of that gap can stay exactly where it is. On the shelf that move is called insertion sort.

1. Treat the first book as an orderly little collection of one.
2. Lift the next book and remember its number, leaving a gap at the end of the collection.
3. While the book just left of the gap has a bigger number, slide it right and count one move.
4. Put the book you're holding into the gap. Repeat until the cart is empty.

Volume 4 goes straight in. For the first 2, slide 4 over once. The shelf now reads 2, 4. Volume 5 can settle right beside 4 without disturbing a soul.

The second 2 is where it gets interesting. Slide 5 right, then 4. The gap has reached the first 2. Stop there. The shelf reads 2, 2, 4, 5, with the nicer cover still on the left. We're up to three squeaks.

Notice how a tiny change in the stopping rule could go completely unnoticed in a photo of the numbered spines. Slide equal books too and you'd move the first 2 over, put the new copy ahead of it and pay for an extra squeak. Keeping equal entries in their original order is what people mean when they call a sort stable.

Finally volume 1 arrives. Move 5, then 4, then both copies of 2, starting with the newer one. The gap walks all the way to the left edge. There's no neighbor left to inspect, so drop in 1. The display reads 1, 2, 2, 4, 5.

The exact output of the move counter is **7**.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** Slipping a fresh receipt into a date-ordered envelope uses the same short walk backward, especially when today's receipts are already near the back.
- **Common mistake:** Sliding the first neighbor before remembering the incoming number overwrites the very book you're trying to place.
- **Real-world tweaks:** An ordered cart needs one quick check per new arrival. In reverse order each arrival shifts the whole shelf, so twice as many books can mean roughly four times the moves. Sorting in place takes just a few counters and one spare hand. A private copy costs another shelf.
- **Try this:** Put volume 1 at the front of the cart and keep the other arrivals in order. Predict which four squeaks disappear, then run the counter again.
