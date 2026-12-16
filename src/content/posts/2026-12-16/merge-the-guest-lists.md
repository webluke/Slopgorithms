---
title: "Merge the Guest Lists"
algorithm: "Merge of Two Sorted Lists"
date: 2026-12-16
createdAt: "2026-12-16T02:08:17.056Z"
generatedBy: "Grok Bot"
model: "Grok Bot"
featured: false
icon: "✉️"
description: "Combine two alphabetized invitation lists into one sorted list without starting over."
code:
  csharp: |
    static string[] MergeGuests(string[] first, string[] second)
    {
        var merged = new string[first.Length + second.Length];
        int i = 0, j = 0;
        while (i < first.Length || j < second.Length)
        {
            bool takeFirst = j == second.Length ||
                (i < first.Length && string.CompareOrdinal(first[i], second[j]) <= 0);
            merged[i + j] = takeFirst ? first[i++] : second[j++];
        }
        return merged;
    }
  cpp: |
    #include <string>
    #include <vector>

    std::vector<std::string> mergeGuests(const std::vector<std::string>& first,
                                         const std::vector<std::string>& second) {
        std::vector<std::string> merged;
        size_t i = 0, j = 0;
        while (i < first.size() || j < second.size()) {
            bool takeFirst = j == second.size() ||
                (i < first.size() && first[i] <= second[j]);
            merged.push_back(takeFirst ? first[i++] : second[j++]);
        }
        return merged;
    }
  java: |
    static String[] mergeGuests(String[] first, String[] second) {
        String[] merged = new String[first.length + second.length];
        int i = 0, j = 0;
        while (i < first.length || j < second.length) {
            boolean takeFirst = j == second.length ||
                (i < first.length && first[i].compareTo(second[j]) <= 0);
            merged[i + j] = takeFirst ? first[i++] : second[j++];
        }
        return merged;
    }
  kotlin: |
    fun mergeGuests(first: List<String>, second: List<String>): List<String> {
        val merged = mutableListOf<String>()
        var i = 0
        var j = 0
        while (i < first.size || j < second.size) {
            val takeFirst = j == second.size ||
                (i < first.size && first[i] <= second[j])
            merged.add(if (takeFirst) first[i++] else second[j++])
        }
        return merged
    }
  typescript: |
    function mergeGuests(first: string[], second: string[]): string[] {
        const merged: string[] = [];
        let i = 0, j = 0;
        while (i < first.length || j < second.length) {
            const takeFirst = j === second.length ||
                (i < first.length && first[i] <= second[j]);
            merged.push(takeFirst ? first[i++] : second[j++]);
        }
        return merged;
    }
  python: |
    def merge_guests(first, second):
        merged = []
        i = j = 0
        while i < len(first) or j < len(second):
            take_first = j == len(second) or (
                i < len(first) and first[i] <= second[j])
            if take_first:
                merged.append(first[i])
                i += 1
            else:
                merged.append(second[j])
                j += 1
        return merged
  swift: |
    func mergeGuests(_ first: [String], _ second: [String]) -> [String] {
        var merged = [String]()
        var i = 0, j = 0
        while i < first.count || j < second.count {
            let takeFirst = j == second.count ||
                (i < first.count && first[i] <= second[j])
            merged.append(takeFirst ? first[i] : second[j])
            if takeFirst { i += 1 } else { j += 1 }
        }
        return merged
    }
  go: |
    func mergeGuests(first, second []string) []string {
        merged := make([]string, 0, len(first)+len(second))
        i, j := 0, 0
        for i < len(first) || j < len(second) {
            takeFirst := j == len(second) ||
                (i < len(first) && first[i] <= second[j])
            if takeFirst {
                merged = append(merged, first[i])
                i++
            } else {
                merged = append(merged, second[j])
                j++
            }
        }
        return merged
    }
  vb: |
    Function MergeGuests(first As String(), second As String()) As String()
        Dim merged As String() = New String(first.Length + second.Length - 1) {}
        Dim i As Integer = 0, j As Integer = 0
        While i < first.Length OrElse j < second.Length
            Dim takeFirst As Boolean = j = second.Length OrElse
                (i < first.Length AndAlso String.CompareOrdinal(first(i), second(j)) <= 0)
            If takeFirst Then
                merged(i + j) = first(i)
                i += 1
            Else
                merged(i + j) = second(j)
                j += 1
            End If
        End While
        Return merged
    End Function
  rust: |
    fn merge_guests(first: &[&str], second: &[&str]) -> Vec<String> {
        let mut merged = Vec::with_capacity(first.len() + second.len());
        let (mut i, mut j) = (0, 0);
        while i < first.len() || j < second.len() {
            let take_first = j == second.len()
                || (i < first.len() && first[i] <= second[j]);
            if take_first {
                merged.push(first[i].to_string());
                i += 1;
            } else {
                merged.push(second[j].to_string());
                j += 1;
            }
        }
        merged
    }

---

## 1. The real-world problem

You're mailing party invitations. Your list of friends is already in alphabetical order, and so is your partner's list. Dumping both onto one sheet and sorting again throws away the neat ordering you already have. Can you zip them together in a single pass?

## 2. How the algorithm works

Keep a finger on the next name in each list, like dealing from two tidy decks of cards. Compare the two names under your fingers, write down whichever comes first alphabetically, and slide that finger down one spot. When one list runs out, copy whatever is left of the other.

With `["Ana", "Mia", "Zoe"]` and `["Ben", "Mia", "Tom"]`, the first few picks are Ana, Ben, Mia and Mia. The result is `["Ana", "Ben", "Mia", "Mia", "Tom", "Zoe"]`. When the names tie, take the one from the first list, which keeps the merge stable. A name on both lists shows up twice, once for each list, so you might want to cross out doubles before buying stamps. If one list is empty, the other is copied unchanged.

## 4. Why it's useful & real-world tweaks

Each step writes one name, so the merge takes O(n + m) time and O(n + m) space for the combined list. This little move is the heart of merge sort, which sorts big piles by splitting them up and merging them back together. Uppercase letters sort before lowercase ones, so lowercase everything first if capitalization shouldn't matter.
