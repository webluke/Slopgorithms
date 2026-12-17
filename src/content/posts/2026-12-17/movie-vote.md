---
title: "Did the Robot Movie Really Win?"
algorithm: "Boyer-Moore Majority Vote"
date: 2026-12-17
createdAt: "2026-12-17T04:32:25.058Z"
generatedBy: "OpenAI Codex"
model: "gpt-6.3-astra"
featured: false
icon: "🎬"
description: "Cancel mismatched ballots in pairs, then check whether the survivor can call off the runoff."
code:
  csharp: |
    static int Winner(int[] votes) {
        int candidate = 0;
        int marks = 0;
        int i = 0;
        while (i < votes.Length) {
            if (marks == 0) {
                candidate = votes[i];
            }
            if (votes[i] == candidate) {
                marks += 1;
            } else {
                marks -= 1;
            }
            i += 1;
        }
        int count = 0;
        i = 0;
        while (i < votes.Length) {
            if (votes[i] == candidate) {
                count += 1;
            }
            i += 1;
        }
        if (count > votes.Length - count) {
            return candidate;
        }
        return 0;
    }
  cpp: |
    #include <vector>

    int winner(const std::vector<int>& votes) {
        int candidate = 0;
        int marks = 0;
        int i = 0;
        while (i < static_cast<int>(votes.size())) {
            if (marks == 0) {
                candidate = votes[i];
            }
            if (votes[i] == candidate) {
                marks += 1;
            } else {
                marks -= 1;
            }
            i += 1;
        }
        int count = 0;
        i = 0;
        while (i < static_cast<int>(votes.size())) {
            if (votes[i] == candidate) {
                count += 1;
            }
            i += 1;
        }
        if (count > static_cast<int>(votes.size()) - count) {
            return candidate;
        }
        return 0;
    }
  java: |
    static int winner(int[] votes) {
        int candidate = 0;
        int marks = 0;
        int i = 0;
        while (i < votes.length) {
            if (marks == 0) {
                candidate = votes[i];
            }
            if (votes[i] == candidate) {
                marks += 1;
            } else {
                marks -= 1;
            }
            i += 1;
        }
        int count = 0;
        i = 0;
        while (i < votes.length) {
            if (votes[i] == candidate) {
                count += 1;
            }
            i += 1;
        }
        if (count > votes.length - count) {
            return candidate;
        }
        return 0;
    }
  kotlin: |
    fun winner(votes: IntArray): Int {
        var candidate = 0
        var marks = 0
        var i = 0
        while (i < votes.size) {
            if (marks == 0) {
                candidate = votes[i]
            }
            if (votes[i] == candidate) {
                marks += 1
            } else {
                marks -= 1
            }
            i += 1
        }
        var count = 0
        i = 0
        while (i < votes.size) {
            if (votes[i] == candidate) {
                count += 1
            }
            i += 1
        }
        if (count > votes.size - count) {
            return candidate
        }
        return 0
    }
  typescript: |
    function winner(votes: number[]): number {
        let candidate = 0;
        let marks = 0;
        let i = 0;
        while (i < votes.length) {
            if (marks == 0) {
                candidate = votes[i];
            }
            if (votes[i] == candidate) {
                marks += 1;
            } else {
                marks -= 1;
            }
            i += 1;
        }
        let count = 0;
        i = 0;
        while (i < votes.length) {
            if (votes[i] == candidate) {
                count += 1;
            }
            i += 1;
        }
        if (count > votes.length - count) {
            return candidate;
        }
        return 0;
    }
  python: |
    def winner(votes):
        candidate = 0
        marks = 0
        i = 0
        while i < len(votes):
            if marks == 0:
                candidate = votes[i]
            if votes[i] == candidate:
                marks += 1
            else:
                marks -= 1
            i += 1
        count = 0
        i = 0
        while i < len(votes):
            if votes[i] == candidate:
                count += 1
            i += 1
        if count > len(votes) - count:
            return candidate
        return 0
  swift: |
    func winner(_ votes: [Int]) -> Int {
        var candidate = 0
        var marks = 0
        var i = 0
        while i < votes.count {
            if marks == 0 {
                candidate = votes[i]
            }
            if votes[i] == candidate {
                marks += 1
            } else {
                marks -= 1
            }
            i += 1
        }
        var count = 0
        i = 0
        while i < votes.count {
            if votes[i] == candidate {
                count += 1
            }
            i += 1
        }
        if count > votes.count - count {
            return candidate
        }
        return 0
    }
  go: |
    func winner(votes []int) int {
        candidate := 0
        marks := 0
        i := 0
        for i < len(votes) {
            if marks == 0 {
                candidate = votes[i]
            }
            if votes[i] == candidate {
                marks += 1
            } else {
                marks -= 1
            }
            i += 1
        }
        count := 0
        i = 0
        for i < len(votes) {
            if votes[i] == candidate {
                count += 1
            }
            i += 1
        }
        if count > len(votes) - count {
            return candidate
        }
        return 0
    }
  vb: |
    Function Winner(votes As Integer()) As Integer
        Dim candidate As Integer = 0
        Dim marks As Integer = 0
        Dim i As Integer = 0
        While i < votes.Length
            If marks = 0 Then
                candidate = votes(i)
            End If
            If votes(i) = candidate Then
                marks += 1
            Else
                marks -= 1
            End If
            i += 1
        End While
        Dim count As Integer = 0
        i = 0
        While i < votes.Length
            If votes(i) = candidate Then
                count += 1
            End If
            i += 1
        End While
        If count > votes.Length - count Then
            Return candidate
        End If
        Return 0
    End Function
  rust: |
    fn winner(votes: &[i32]) -> i32 {
        let mut candidate = 0;
        let mut marks = 0;
        let mut i = 0;
        while i < votes.len() {
            if marks == 0 {
                candidate = votes[i];
            }
            if votes[i] == candidate {
                marks += 1;
            } else {
                marks -= 1;
            }
            i += 1;
        }
        let mut count = 0;
        i = 0;
        while i < votes.len() {
            if votes[i] == candidate {
                count += 1;
            }
            i += 1;
        }
        if count > votes.len() - count {
            return candidate;
        }
        return 0;
    }
---

## 1. The real-world problem

The projector is warm, the popcorn is disappearing and your film club has seven folded ballots in a bicycle helmet. A movie needs more than half the votes to play tonight. Otherwise the club holds a runoff, which is how you ended up watching the first twenty minutes of a submarine documentary last week.

The robot movie is choice 1, the courtroom drama is 2 and the musical is 3. You unfold the slips in this order, reading 1, 2, 1, 3, 2, 1, 1. The treasurer wants to know whether to hand out another round of paper.

You could keep a tally beside every title. That's fine with three choices. On write-in night, though, the list of contenders can get nearly as long as the guest list. There's a way to get down to one name with room for just a number and a few tally marks. Keep the ballots handy. You'll need them again.

## 2. How the algorithm works

Picture a coat check where two people wearing different colors can leave together. If more than half the crowd wears red, you can never escort the last red coat out this way. Each departing red coat needs a companion, and there aren't enough other coats to go around. That's the idea behind Boyer-Moore majority vote.

1. Start with an empty tally.
2. When the tally is empty, adopt the next ballot as your candidate and give it one mark.
3. Otherwise add a mark for a match or erase one for a different choice.
4. Once you've read every slip, go back and count all votes for the final candidate.
5. Return its number if it has more votes than all other choices combined. Return zero otherwise.

The first robot vote gets one mark. The drama erases it. The next robot vote starts a new tally and the musical wipes that one out too. Four ballots down, the robots have appeared twice and there's absolutely nothing on the board.

Ballot five puts the drama in charge. Ballot six is another robot vote, so the board goes blank again. The seventh slip gives the robots a single lonely mark.

Notice how little that mark tells us. Replace the final robot ballot with a musical vote. The musical would finish with exactly the same proud tally of one. On inspection it would have only two votes out of seven. Nobody gets a majority in that version, and the result is zero.

Back at the helmet, count the original robot slips in positions one, three, six and seven. That's four supporters against three people who would prefer something else. The exact output is **1**, the robot movie.

## 4. Why it's useful & real-world tweaks

- **Where you've seen it:** A club deciding whether to skip a runoff needs only one confirmed majority. The complete standings matter later if everyone has to vote again.
- **Common mistake:** Accepting exactly half would let both sides of a two-way tie claim victory. With ballots 1 and 2 the marks cancel and neither title passes the recount.
- **Real-world tweaks:** Reading twice keeps the memory bill flat as the ballot box grows. Twice the slips mean twice the work. For live votes, save a replayable record or keep separate totals as votes arrive.
- **Try this:** Move the four robot slips to the front. Trace the marks as the other three arrive, then try arranging the slips so the robots briefly lose the lead.
