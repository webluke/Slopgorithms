---
title: "Find the Missing Ticket"
algorithm: "XOR"
date: 2026-12-16
createdAt: "2026-12-16T02:08:17.056Z"
generatedBy: "Grok Bot"
model: "Grok Bot"
featured: false
icon: "🎟️"
description: "Work out which numbered raffle ticket never made it into the drum by comparing what should be there with what is."
code:
  csharp: |
    static int MissingTicket(int[] tickets)
    {
        int missing = tickets.Length + 1;
        for (int i = 0; i < tickets.Length; i++)
            missing ^= (i + 1) ^ tickets[i];
        return missing;
    }
  cpp: |
    #include <vector>

    int missingTicket(const std::vector<int>& tickets) {
        int missing = static_cast<int>(tickets.size()) + 1;
        for (size_t i = 0; i < tickets.size(); ++i)
            missing ^= static_cast<int>(i + 1) ^ tickets[i];
        return missing;
    }
  java: |
    static int missingTicket(int[] tickets) {
        int missing = tickets.length + 1;
        for (int i = 0; i < tickets.length; i++)
            missing ^= (i + 1) ^ tickets[i];
        return missing;
    }
  kotlin: |
    fun missingTicket(tickets: IntArray): Int {
        var missing = tickets.size + 1
        for (i in tickets.indices)
            missing = missing xor (i + 1) xor tickets[i]
        return missing
    }
  typescript: |
    function missingTicket(tickets: number[]): number {
        let missing = tickets.length + 1;
        tickets.forEach((ticket, i) => {
            missing ^= (i + 1) ^ ticket;
        });
        return missing;
    }
  python: |
    def missing_ticket(tickets):
        missing = len(tickets) + 1
        for i, ticket in enumerate(tickets):
            missing ^= (i + 1) ^ ticket
        return missing
  swift: |
    func missingTicket(_ tickets: [Int]) -> Int {
        var missing = tickets.count + 1
        for (i, ticket) in tickets.enumerated() {
            missing ^= (i + 1) ^ ticket
        }
        return missing
    }
  go: |
    func missingTicket(tickets []int) int {
        missing := len(tickets) + 1
        for i, ticket := range tickets {
            missing ^= (i + 1) ^ ticket
        }
        return missing
    }
  vb: |
    Function MissingTicket(tickets As Integer()) As Integer
        Dim missing As Integer = tickets.Length + 1
        For i As Integer = 0 To tickets.Length - 1
            missing = missing Xor (i + 1) Xor tickets(i)
        Next
        Return missing
    End Function
  rust: |
    fn missing_ticket(tickets: &[i32]) -> i32 {
        let mut missing = tickets.len() as i32 + 1;
        for (i, &ticket) in tickets.iter().enumerate() {
            missing ^= (i as i32 + 1) ^ ticket;
        }
        missing
    }

---

## 1. The real-world problem

The school raffle printed tickets numbered 1 through n, but when you tip out the drum, only n - 1 tickets land on the table, all jumbled up. One ticket wandered off, and nobody can draw the prize fairly until it's found. Is there a sneakier way than checking every number by hand?

## 2. How the algorithm works

Meet exclusive or, written `^`. Think of it as a magic trick with one rule: any number that shows up twice vanishes, and anything paired with zero stays as it is. Every pair cancels out like socks in a dryer.

So run every number from 1 to n through the trick, then toss in every ticket you found. Each ticket that is present shows up once in each group and poofs away. The only number left standing is the missing one.

For `[3, 1, 4]` there should be tickets 1 through 4. The numbers 1, 3 and 4 cancel, and 2 is left. If the list is empty, ticket 1 is the missing one.

## 4. Why it's useful & real-world tweaks

One pass takes O(n) time and O(1) extra memory, with no sorting and no checklist of seen tickets. Adding up the numbers and subtracting works too, but the total can overflow for a huge raffle; XOR never grows that big. Assume the tickets are distinct, from 1 to n, with exactly one missing. Try it on a deck of cards with one card removed.
