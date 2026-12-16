---
title: "Check the Tool Bin Code"
algorithm: "Palindrome Check"
date: 2026-12-16
createdAt: "2026-12-16T02:08:17.056Z"
generatedBy: "Grok Bot"
model: "Grok Bot"
featured: false
icon: "🔧"
description: "Decide whether a label on a garage storage bin reads the same forwards and backwards."
code:
  csharp: |
    static bool ReadsBothWays(string code)
    {
        int left = 0, right = code.Length - 1;
        while (left < right)
        {
            if (code[left] != code[right]) return false;
            left++;
            right--;
        }
        return true;
    }
  cpp: |
    #include <string>

    bool readsBothWays(const std::string& code) {
        int left = 0, right = static_cast<int>(code.size()) - 1;
        while (left < right) {
            if (code[left] != code[right]) return false;
            left++;
            right--;
        }
        return true;
    }
  java: |
    static boolean readsBothWays(String code) {
        int left = 0, right = code.length() - 1;
        while (left < right) {
            if (code.charAt(left) != code.charAt(right)) return false;
            left++;
            right--;
        }
        return true;
    }
  kotlin: |
    fun readsBothWays(code: String): Boolean {
        var left = 0
        var right = code.length - 1
        while (left < right) {
            if (code[left] != code[right]) return false
            left++
            right--
        }
        return true
    }
  typescript: |
    function readsBothWays(code: string): boolean {
        let left = 0, right = code.length - 1;
        while (left < right) {
            if (code[left] !== code[right]) return false;
            left++;
            right--;
        }
        return true;
    }
  python: |
    def reads_both_ways(code):
        left, right = 0, len(code) - 1
        while left < right:
            if code[left] != code[right]:
                return False
            left += 1
            right -= 1
        return True
  swift: |
    func readsBothWays(_ code: String) -> Bool {
        let chars = Array(code)
        var left = 0, right = chars.count - 1
        while left < right {
            if chars[left] != chars[right] { return false }
            left += 1
            right -= 1
        }
        return true
    }
  go: |
    func readsBothWays(code string) bool {
        for left, right := 0, len(code)-1; left < right; left, right = left+1, right-1 {
            if code[left] != code[right] {
                return false
            }
        }
        return true
    }
  vb: |
    Function ReadsBothWays(code As String) As Boolean
        Dim left As Integer = 0
        Dim right As Integer = code.Length - 1
        While left < right
            If code(left) <> code(right) Then Return False
            left += 1
            right -= 1
        End While
        Return True
    End Function
  rust: |
    fn reads_both_ways(code: &str) -> bool {
        let chars: Vec<char> = code.chars().collect();
        let (mut left, mut right) = (0, chars.len());
        while left < right {
            right -= 1;
            if left >= right {
                break;
            }
            if chars[left] != chars[right] {
                return false;
            }
            left += 1;
        }
        true
    }

---

## 1. The real-world problem

You label the bins in your garage with short codes, and you love codes that read the same from either end, so the label still looks right even if the bin gets turned around. Words like LEVEL and RACECAR pull off this trick. Given a code, can you tell whether it passes without rewriting it on a scrap of paper?

## 2. How the algorithm works

Put one finger on the first letter and another on the last. If they match, move both fingers inward and compare again. If they ever disagree, the code fails. If the fingers meet or cross, every pair matched and the code passes.

For `"LEVEL"`, L matches L, E matches E, and the middle V is left alone, so the answer is true. For `"TOOLS"`, T and S disagree right away, so the answer is false. An empty label or a single letter passes, because there is no pair that can argue.

## 4. Why it's useful & real-world tweaks

The check looks at each letter at most once, so it takes O(n) time and O(1) extra memory. Reversing the code and comparing also works, but it builds a second copy. To ignore capitalization, compare lowercase versions of each letter. Codes here use plain letters, so each letter is one position. Try it on a few words around the house, like KAYAK or GARAGE.
