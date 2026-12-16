# Daily Slopgorithms publishing instructions

Generate today’s Slopgorithms posts and commit the completed day locally. Work from the repository root. Use the calendar date in America/Denver throughout the run. Replace YYYY-MM-DD and SLUG in all examples with the actual values.

## 1. Check what’s already here

- Run `git status --short`. Leave unrelated changes alone. On a fresh checkout, install dependencies with `npm ci` using Node 24.
- Read all Markdown frontmatter in `src/content/posts/` and the history in `content/covered.md`. If the history is missing, scan the posts anyway. The append command below creates it from the collection.
- Count today’s posts by their frontmatter date. If the day is complete and recorded, skip it. If it’s partial, preserve existing work and fill only the missing slots. If files are already present but unrecorded, finish validation and coverage. Never overwrite an existing post or image.
- Pick five distinct titles and algorithm names that have never been used, including earlier posts and retired entries. Check common aliases too. Calling binary search “half-interval search” still counts as a repeat.
- Vary the situations across cooking, deliveries, games, home repairs, budgeting, school, music, travel and other everyday activities. Pick a short, playful daily title such as “The Pasta Protocols” that fits the day’s stories.

## 2. Write one feature and four bonuses

Save each post as `src/content/posts/SLUG.md`. Use a unique, lowercase, hyphenated slug without a date prefix. The filename becomes the URL. Write in friendly, everyday language for a curious reader who is learning to code.

- Open with a specific situation, a decision and a reason the outcome matters. Let the title describe the problem. Put the standard algorithm name in its own field.
- Walk through a small input with the expected answer. Explain each step in plain words before using technical terms. Show what happens in at least one tricky case. Explain costs in terms of how much work or memory grows as the input gets bigger.
- Give the feature room for a good story and a worked example. Keep bonuses shorter while covering the same four sections. End with a practical change the reader could try.
- Write a short description that makes sense on a card or in an RSS reader. Avoid repeating the title.
- Always include clean, working C#. Add C++, Java, Kotlin, TypeScript, Python and Swift when you can write them cleanly. Supported keys in display order are `csharp`, `cpp`, `java`, `kotlin`, `typescript`, `python`, `swift`. Omit unavailable keys. Keep inputs, outputs and edge cases consistent. Test the worked example and a boundary case for each implementation where tools are available.
- Use YAML literal blocks for code, indented with spaces. Replace all sample values below. Keep the three Markdown headings exactly as shown. Astro inserts **3. The code** from frontmatter and adds the full day’s links automatically.

### Feature template

```md
---
title: "Story title"
algorithm: "Standard algorithm name"
date: YYYY-MM-DD
featured: true
image: "/images/YYYY-MM-DD-SLUG.png"
description: "One sentence about the problem and payoff."
dailyTitle: "The Pasta Protocols"
code:
  csharp: |
    // Replace with working C#.
---

## 1. The real-world problem

Introduce the situation.

## 2. How the algorithm works

Walk through the example.

## 4. Why it's useful & real-world tweaks

Explain the tradeoffs and a useful variation.
```

### Bonus changes

Use the same headings and code structure. Set `featured: false`, remove both `image` and `dailyTitle`, and add one relevant emoji such as `icon: "🍕"`. Only the feature gets artwork.

## 3. Generate the feature image

Write a short prompt based on the featured story. Replace the bracketed scene with a concrete subject, action and setting.

> Draw [the real-world scene] as an original, detailed 1980s pixel-art illustration. Use a wide 12:5 cinematic composition, deep navy shadows, vivid neon accents and clear silhouettes. Center the action with room around the edges. Keep the upper-left corner quiet for the Featured badge. No text, numbers, lettering, logos, borders or watermarks.

- Generate the image and inspect it. If necessary, crop around the subject and resize without stretching. Use nearest-neighbor scaling for crisp pixel art. Export a **1440 × 600 px PNG**. Aim for under 300 KB where quality allows.
- Save it as `public/images/YYYY-MM-DD-SLUG.png`, matching the feature’s filename stem. The frontmatter path starts with `/images/`. Keep the prompt out of the post. If image generation fails, report the missing asset and leave the day uncommitted.

## 4. Check and commit

Run the following from the repository root. Stop on errors, fix the cause and rerun the checks.

```sh
npm run check
npm run build
npm run daily -- YYYY-MM-DD --append
npm run daily -- YYYY-MM-DD
```

The append command checks the batch before adding missing rows to `content/covered.md`. Reruns skip matching rows. The final command verifies coverage without writing. Review the generated day, code examples, daily title and illustration.

Stage only this day’s five Markdown files, the feature PNG and `content/covered.md` using their exact paths. Inspect `git diff --cached --stat` and `git diff --cached --check`. Leave unrelated staged work untouched. Commit only the intended files with the exact message `Add algorithms for YYYY-MM-DD`. Do not push or deploy unless separately instructed.

Report the daily title, five post titles, checks run, any untested code and the commit hash. If the day was already complete, report that and stop without an empty commit.
