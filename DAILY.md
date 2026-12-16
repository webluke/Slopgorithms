# Daily Slopgorithms publishing instructions

Generate the next day’s Slopgorithms posts and push the completed batch to GitHub on `master`. Do not run npm, install dependencies, build or deploy the site, or modify application code or configuration. Work from the repository root.

## Nightly schedule and target date

- Run at **04:30 UTC daily** (UTC cron `30 4 * * *`). This is 9:30 PM Mountain / 11:30 PM Eastern in winter and 10:30 PM Mountain / 12:30 AM Eastern in summer. For exactly midnight Eastern year-round, use `0 0 * * *` with the scheduler timezone set to `America/New_York` instead. Choose one schedule.
- Use the **UTC calendar date of the scheduled run** as the target date. At this hour UTC is already on the next Mountain calendar day. Do not add another day. Capture the date once and keep it for the entire batch and any retries.
- For example, the Tuesday, December 15, 2026 evening run in Denver is Wednesday, December 16 at 04:30 UTC. Generate Wednesday’s batch for `2026-12-16`.
- Use that target date for duplicate checks, weekday references, all five frontmatter dates, the image filename and path, coverage rows and commit message. Replace YYYY-MM-DD with the target date and SLUG with the actual slug.
- The site uses the UTC date at build time. Push the complete batch as soon as it is ready. The hosting workflow includes it in that deployment without waiting for Mountain midnight.

## 1. Check what’s already here

- Start from an up-to-date checkout of `origin/master`. Check `git status -sb` and fast-forward with `git pull --ff-only origin master` on `master`. Leave unrelated changes alone. Do not push unrelated local commits.
- Read all Markdown frontmatter in `src/content/posts/` and the history in `content/covered.md`. Read both the published and retired tables, including aliases. If the file is missing, restore it from Git history so external topics are preserved.
- Count posts whose frontmatter date matches the target date. If the day is complete and recorded on GitHub, stop without another commit. If only the push is pending, verify the existing commit and retry the push. If it’s partial, preserve existing work and fill only the missing slots. If files are already present but unrecorded, finish the coverage table. Never overwrite an existing post or image.
- Pick five distinct titles and algorithm names that have never been used, including earlier posts and retired entries. Check common aliases too. Calling binary search “half-interval search” still counts as a repeat. A related technique can earn its own post if the reader learns a different decision or method. For example, Binary Search on Answer should teach how to test candidate solutions for feasibility.
- Choose five different settings. If one story is about pizza, save the bakery story for another day. Draw from cooking, deliveries, games, home repairs, budgeting, school, music, travel and other everyday activities. Pick a short, playful daily title such as “The Pasta Protocols” that fits the day’s stories.

## 2. Write one feature and four bonuses

Save each post as `src/content/posts/SLUG.md`. Use a unique, lowercase, hyphenated slug without a date prefix. The filename becomes the URL. Keep the tone fun and lighthearted. Write like a developer explaining something interesting to a friend over coffee. Use everyday language and occasional dry humor. Skip textbook introductions, forced nerd jokes, jargon and corporate language. Get readers curious about the problem before naming the technique.

- Open with a specific situation, a decision and a reason the outcome matters. Let the title describe the problem. Put the standard algorithm name in its own field. Read all five titles together and vary their openings and rhythm. Avoid repeating formulas like “Find the…” across the batch.
- In every post, give a concrete input, walk through the steps and show the exact expected output. Explain each step in plain words before using technical terms. Show what happens in at least one tricky case. Explain costs in terms of how much work or memory grows as the input gets bigger.
- Aim for 300–500 words for the feature and 150–250 words per bonus, excluding code and frontmatter. Write the same three Markdown sections for every post. End with a practical change the reader could try.
- Write a short description that makes sense on a card or in an RSS reader. Avoid repeating the title.
- C# is required. Aim for all seven languages on every post. The other six are encouraged but optional. Omit any implementation you cannot write correctly. Supported keys in display order are `csharp`, `cpp`, `java`, `kotlin`, `typescript`, `python`, `swift`. Omit unavailable keys. Keep inputs, outputs and edge cases consistent. Test the worked example and a boundary case for each implementation where tools are available.
- Use YAML literal blocks for code, indented with spaces. Replace all sample values below. Keep the three Markdown headings exactly as shown, including the straight apostrophe in `it's`. Each published lesson has four sections because Astro inserts **3. The code** from frontmatter and adds the full day’s links automatically.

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

Check recent feature images and vary the setting, subject, camera angle and composition while keeping the pixel-art style consistent. Write a short prompt based on the featured story. Replace the bracketed scene with a concrete subject, action and setting.

> Draw [the real-world scene] as an original, detailed 1980s pixel-art illustration. Use a wide 12:5 cinematic composition, deep navy shadows, vivid neon accents and clear silhouettes. Center the action with room around the edges. Keep the upper-left corner quiet for the Featured badge. No text, numbers, lettering, logos, borders or watermarks.

- Generate the image and inspect it. If necessary, crop around the subject and resize without stretching. Use nearest-neighbor scaling for crisp pixel art. Export a **1440 × 600 px PNG**. Aim for under 300 KB where quality allows.
- Save it as `public/images/YYYY-MM-DD-SLUG.png`, matching the feature’s filename stem. The frontmatter path starts with `/images/`. Keep the prompt out of the post. If image generation fails, report the missing asset and leave the day uncommitted.

## 4. Record the day and push

Append each new post to the **Published** table in `content/covered.md`, above the **Retired** heading. Copy the exact date, title and algorithm from frontmatter. Keep historical entries and skip rows already present. Leave the header in place.

```md
| Date | Title | Algorithm | Aliases |
| --- | --- | --- | --- |
| YYYY-MM-DD | Story title | Standard algorithm name | Other name, Another name |
| YYYY-MM-DD | Another story | Another algorithm | |
```

List established equivalent names in the final cell, separated by commas. Leave it blank when there are none. Avoid vertical bars in all cells. Skip spelling variants that differ only by punctuation, spacing or case. Never list related techniques as synonyms. Check all proposed names and aliases against each other and both tables. The Retired table reserves topics covered outside this repo, including the pasta story. Leave it intact.

Review the five posts and the image. Stage only the day’s five Markdown files, its PNG and `content/covered.md` by exact path. Review `git diff --cached --stat` and `git diff --cached --check`. Keep unrelated changes out of the commit. If the day is incomplete, report what is missing and stop before committing.

Commit with the exact message `Add algorithms for YYYY-MM-DD` using the target date. Run `git push origin master`. If the push is rejected, report the error and preserve the commit. Never force-push.

The hosting build handles validation. Report the daily title, five post titles, any untested code, commit hash and push result.
