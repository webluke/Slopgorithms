# Daily Slopgorithms publishing instructions

Generate the next day’s Slopgorithms posts and one X draft for the featured article. Push the completed batch to GitHub on `master`. Social publishing requires separate approval. Do not run npm, install dependencies, build or deploy the site, or modify application code or configuration. Work from the repository root.

## Nightly schedule and target date

- Run at **04:30 UTC daily** (UTC cron `30 4 * * *`). This is 9:30 PM Mountain / 11:30 PM Eastern in winter and 10:30 PM Mountain / 12:30 AM Eastern in summer. For exactly midnight Eastern year-round, use `0 0 * * *` with the scheduler timezone set to `America/New_York` instead. Choose one schedule.
- Use the **UTC calendar date of the scheduled run** as the target date. At this hour UTC is already on the next Mountain calendar day. Do not add another day. Capture the date once and keep it for the entire batch and any retries.
- For example, the Tuesday, December 15, 2026 evening run in Denver is Wednesday, December 16 at 04:30 UTC. Generate Wednesday’s batch for `2026-12-16`.
- Use that target date for duplicate checks, weekday references, all five frontmatter dates, the image filename and path, coverage rows and commit message. Replace YYYY-MM-DD with the target date and SLUG with the actual slug.
- The site uses the UTC date at build time. Push the complete batch as soon as it is ready. The hosting workflow includes it in that deployment without waiting for Mountain midnight.

## Creation credits

- Record the actual UTC time when each post is first written, using the system clock and ISO 8601 with seconds, for example `2026-12-16T04:36:21.458Z`. Quote it in YAML. Preserve this timestamp on edits and retries. It may differ from the scheduled publication date.
- Set `generatedBy` to the tool or bot that wrote the post. For `model`, copy the exact model identifier supplied by the runtime or API response, including its version if exposed. If only a family or alias is available, use it as given. If unavailable, use `unknown`. Never guess a version or copy example credits. Keep credentials and private run IDs out of these public files.
- Record the image tool and model independently from the writing model. Use the time the final image was generated. Use `unknown` for an unavailable identifier and `N/A` only for a non-model renderer such as a drawing script.

## 1. Check what’s already here

- Start from an up-to-date checkout of `origin/master`. Check `git status -sb` and fast-forward with `git pull --ff-only origin master` on `master`. Leave unrelated changes alone. Do not push unrelated local commits.
- Read Markdown frontmatter across all dated folders in `src/content/posts/` and the history in `content/covered.md`. Read Published and Previously covered elsewhere, including dates, types, aliases and scenarios. If the file is missing, restore it from Git history so external topics are preserved.
- Count posts whose frontmatter date matches the target date. If all five posts, the PNG, its drawing script (for procedural art), both credit histories and the social draft are complete on GitHub, return the saved draft for review without another commit. If only the push is pending, verify the existing commit and retry the push. For a partial batch, fill only the missing slots. If a partial batch already has a post with `featured: true`, keep that feature and do not pick a different one. If only the draft is missing, use the existing feature and image. Preserve existing posts, artwork and edits to drafts.
- Prefer algorithms that are new to the archive. Always choose five different algorithms and fresh titles. Never reuse a title or pair the same algorithm with the same real-world problem, even after a long break.
- Combine each algorithm’s history across both tables and all aliases. Count UTC calendar days since the last appearance. Wait **180 days after the last appearance**, whether it was a feature, bonus or unknown entry. The exact 180th day is eligible. Check future rows too so the new post doesn't invalidate a scheduled one.
- Revisit a topic only when a different application teaches something worthwhile. After a commute story, try using Dijkstra’s algorithm to route packages through a warehouse. Explore a new representation, optimization or tradeoff. Changing character names or swapping one food for another doesn't count.
- Binary Search and Half-interval Search share a cooldown. Binary Search on Answer can stand on its own when the lesson teaches how to test candidate solutions for feasibility.
- Choose five different settings. If one story is about pizza, save the bakery story for another day. Draw from cooking, deliveries, games, home repairs, budgeting, school, music, travel and other everyday activities. The daily title, such as “The Pasta Protocols,” is picked after the feature is chosen in section 2.

## 2. Write five posts, then pick the feature

Write all five posts to the same standard first, without deciding which one will be featured. The four posts that aren't featured get no image or X link, but they should be the same quality as the feature.

Create the target folder and save each post as `src/content/posts/YYYY-MM-DD/SLUG.md`. The folder name must exactly match the UTC frontmatter date. Use a lowercase hyphenated slug without a date prefix. Slugs must be unique within the day and may repeat across dates. Title and scenario rules still apply. The site generates `/posts/YYYY-MM-DD/` automatically. Do not add an archive file.

Keep the tone warm, readable and lighthearted. Write like a developer explaining something interesting to a friend over coffee. Use everyday language and occasional dry humor, but put plain, clear explanation ahead of quirky scene-setting. Skip textbook introductions, forced nerd jokes, jargon and corporate language. Get readers curious about the problem before naming the technique.

- Open with a specific situation, a decision and a reason the outcome matters. Let the title describe the problem. Put the standard algorithm name in its own field. Read all five titles together and vary their openings and rhythm. Avoid repeating formulas like “Find the…” across the batch.
- In every post, give a concrete input, walk through the steps and show the exact expected output. Explain each step in plain words before using technical terms. Show what happens in at least one tricky case. In worked examples and round-by-round traces, write numbers as digits, such as 5, 11 and 21, not spelled-out words, and show list inputs in brackets, such as [2, 3, 0, 0, 1]. Explain costs in terms of how much work or memory grows as the input gets bigger. Only in the cost explanation, do not use Big-O notation, formulas or math symbols. Describe cost in everyday terms, such as “doubling the floors barely changes the work.”
- Aim for roughly 350–550 words per post, or as long as the explanation needs, up to about 600 words, for the feature and each bonus alike, excluding code and frontmatter. Do not pad simple algorithms with extra props or detours. Write the same three Markdown sections for every post. End with a practical change the reader could try. Give every post, feature and bonus alike, the full tricky-case walkthrough.
- Write a short description that makes sense on a card or in an RSS reader. Avoid repeating the title.
- C# is required. Aim for all ten languages on every post. The other nine are encouraged but optional. Omit any implementation you cannot write correctly. Supported keys in display order are `csharp`, `cpp`, `java`, `kotlin`, `typescript`, `python`, `swift`, `go`, `vb`, `rust`. Use `vb` for Visual Basic .NET. Omit unavailable keys. Keep inputs, outputs and edge cases consistent. Test the worked example and a boundary case for each implementation where tools are available.
- Use YAML literal blocks for code, indented with spaces. Replace all sample values below. Keep the three Markdown headings exactly as shown, including the straight apostrophe in `it's`. Each published lesson has four sections because Astro inserts **3. The code** from frontmatter and adds the full day’s links automatically.

### Voice and structure

- Keep one story per post. Let the opening scenario carry the explanation. If you use an analogy, take it from that same scenario, such as ripples spreading in a pond when the story is about a pond. If the scenario already makes the idea clear, skip a separate analogy. Do not stack an unrelated second analogy on top of the opening scene, and do not switch vocabularies mid-trace.
- In section 2, first state in one plain sentence what the algorithm keeps track of and why it works, naming each key quantity in plain words.
- Then state the rule as a short numbered list of 4–6 plain steps. Trace the concrete input through those steps round by round, and end with the exact output.
- Use the same plain name for each key quantity throughout the steps and the trace. Do not rotate props, such as calling the same value fingers, then strips, then marks, then tags.
- A “notice this” moment is optional. When the worked example has a key insight, point it out, such as a route skipping the obvious 4-minute road because going 2 + 1 via Main St is faster. It can be the tricky case or sit next to it. Do not force a surprise.
- Check clarity before finishing. A reader should be able to redo the trace on paper. If a sentence requires decoding a story or metaphor to see what value changed, rewrite it plainly.
- Write section 4 as three or four bullets, each opening with a short bold lead-in:
  - **Where you've seen it:** where the reader has already met this algorithm in real life.
  - **Common mistake:** the classic mistake people make with it.
  - **Real-world tweaks:** how real products tweak or extend it.
  - **Try this:** the practical change the reader could try. This is always the last bullet, and each post ends on it.
- Keep the prose language-neutral, since a post can have up to ten language implementations. Do not name language- or library-specific APIs in the article text, such as `Random.Shared.Shuffle` or `PriorityQueue`. Put those tips in code comments instead.
- Do not add sign-offs or filler flourishes. No closing jokes, “happy coding,” bedtime lines, or hype words like “gold,” “magic” or “game-changer.”

Voice examples, for tone only. Do not copy their wording or scenario. The target example shows a warm, concrete opening. It is not a request for extra props or a second story.

Target tone:

> Your washing machine is beeping, and the laundry room clock says 7:42. You have three baskets and one free dryer, and your neighbor has been “almost done” for twenty minutes. So who goes next? Picking whoever showed up first sounds fair until someone arrives with a single pillowcase and holds up a family of four. A better rule looks at how long each load actually takes, and it turns out that small change makes everyone wait less on average.

Avoid these:

> In computing, task scheduling is the process by which resources are allocated to a set of tasks according to predefined criteria. This article examines the theoretical foundations of scheduling policies and their efficiency characteristics.
>
> Get ready to sort your laundry like a pro! This load-bearing algorithm is pure magic and a total game-changer for your wash day.

### Pick the feature

- Once all five posts are written, reread them together and choose the coolest one as the feature. Prefer the post with the strongest hook and the most relatable situation, the clearest explanation of the key insight, a scene that will make a striking pixel-art illustration, and broad appeal for an X post.
- Give the chosen post the feature frontmatter: `featured: true`, plus `image` and `dailyTitle`. Give the other four the bonus frontmatter: `featured: false`, no `image` or `dailyTitle`, and one `icon` emoji. See the templates below.
- After choosing the feature, pick a short, playful daily title that fits the day’s stories, including the feature.
- If a partial batch already has a featured post, keep it. Write any missing posts to the same standard and do not pick a new feature.

### Feature template

```md
---
title: "Story title"
algorithm: "Standard algorithm name"
date: YYYY-MM-DD
createdAt: "YYYY-MM-DDTHH:mm:ss.sssZ"
generatedBy: "ACTUAL_GENERATOR"
model: "REPORTED_MODEL_ID"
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

Use this frontmatter for the four posts not chosen as the feature. Use the same headings and code structure. Set `featured: false`, remove both `image` and `dailyTitle`, and add one relevant emoji such as `icon: "🍕"`. Only the feature gets artwork.

## 3. Generate the feature image

Choose between native image generation and original procedural pixel art using Python and Pillow. Pick the method that best suits the featured story. Review recent artwork, `scripts/landscape.py` and `public/images/2026-12-15-shortest-route-home.png` for palette, shading and pixel scale. Vary the setting, subject, camera angle and composition.

### Native image generation

Write a short prompt based on the featured story. Replace the bracketed scene with a concrete subject, action and setting.

> Draw [the real-world scene] as an original, detailed 1980s pixel-art illustration. Use a wide 12:5 cinematic composition, deep navy shadows, vivid neon accents and clear silhouettes. Center the action with room around the edges. Keep the upper-left corner quiet for the Featured badge. No text, numbers, lettering, logos, borders or watermarks.

### Python and Pillow

- Create `scripts/art/` if needed. Save the day's original drawing script as `scripts/art/YYYY-MM-DD-SLUG.py` using the publication date and the featured article's slug. Leave `scripts/landscape.py` and earlier artwork intact. The reference script writes to the original December 15 PNG, so do not run it to generate a new image.
- Follow the same visual brief above. For crisp pixels, try drawing at 360 × 150 and scaling up 4× with nearest-neighbor sampling. Use a fixed seed for any randomness so the illustration can be reproduced.
- Run `python scripts/art/YYYY-MM-DD-SLUG.py` from the repository root. The script must write `public/images/YYYY-MM-DD-SLUG.png` directly. Commit both files so the hosting build never needs to run Python.

### Final checks for either method

- Inspect the finished image. If necessary, crop around the subject and resize without stretching. Use nearest-neighbor scaling for crisp pixel art. Export a **1440 × 600 px PNG**. Aim for under 300 KB where quality allows.
- Save it as `public/images/YYYY-MM-DD-SLUG.png`, matching the feature’s filename stem. The frontmatter path starts with `/images/`. Keep the prompt out of the post. If image generation fails, report the missing asset and leave the day uncommitted.

## 4. Draft one post for X

Read the target day’s `featured: true` article and inspect its illustration. Save one draft in `content/social/YYYY-MM-DD.md` using the target date. Create the folder as needed. Keep drafts outside the Astro post collection.

- Write in the Slopgorithms voice. Open with a surprising detail, a relatable question or a tiny puzzle from the story. Give readers one useful insight and name the algorithm. Use the article’s actual numbers and facts.
- Keep it conversational. Vary the opening across days. Skip generic announcements, language counts and hype. Use at most two relevant hashtags and an emoji only if it adds something.
- Keep the complete post within X’s 280-character limit, including the link, line breaks and hashtags. Aim for fewer than 220 characters before the link. Use the featured article’s filename stem for SLUG in both the URL and `utm_content`.
- Use the format below. Only the text under **Post** goes into the X composer. Copy the feature’s image path with `public` prepended. Describe the actual illustration in one short sentence for the attachment’s alt text.

```md
## Post

HOOK AND TAKEAWAY

https://slopgorithms.com/posts/YYYY-MM-DD/SLUG/?utm_source=x&utm_medium=social&utm_campaign=daily_algorithm&utm_content=SLUG

## Attachment

Image: public/images/YYYY-MM-DD-SLUG.png
Alt text: DESCRIPTION
```

## 5. Record the day and push

Append new rows to **Published** in `content/covered.md`, above **Previously covered elsewhere**. Keep all historical entries and skip existing rows. Copy the exact date, title, algorithm, createdAt, generatedBy and model from frontmatter. Use `feature` for `featured: true` and `bonus` for `featured: false`. Type and Scenario belong only in the table.

```md
| Date | Title | Algorithm | Aliases | Type | Scenario | Created UTC | Generator | Model |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | Story title | Standard algorithm name | Other name, Another name | feature | warehouse-routing | POST_TIMESTAMP | GENERATOR | MODEL |
| YYYY-MM-DD | Another story | Another algorithm | | bonus | school-bus-capacity | POST_TIMESTAMP | GENERATOR | MODEL |
```

- Use a short lowercase hyphenated scenario label for the actual problem. Check prior labels and stories. Never rename a repeated scenario to bypass validation.
- List equivalent names separated by commas. Leave the cell empty if there are none. Reuse the established algorithm name where possible. The build connects aliases across the entire history, so avoid listing distinct techniques as aliases. Avoid vertical bars in all cells.
- Leave the external history intact. The site automatically links published examples of the same algorithm.

Append one row to `content/images.md` for the feature. Use the publication date and exact image path from the post. Replace every placeholder with the actual credit. Preserve previous days and skip duplicate rows.

For procedural art, record `Python/Pillow` as Generator and `N/A` as Model. For native generation, record the actual image tool and its reported model ID, or `unknown` if unavailable. Using Pillow only to crop or resize an AI-generated image does not change its generator.

```md
| Date | Image | Created UTC | Generator | Model |
| --- | --- | --- | --- | --- |
| YYYY-MM-DD | /images/YYYY-MM-DD-SLUG.png | IMAGE_TIMESTAMP | IMAGE_TOOL | IMAGE_MODEL |
```

Review the five posts, image and social draft. Stage the day’s five article files, its PNG, `content/covered.md`, `content/images.md` and `content/social/YYYY-MM-DD.md` by exact path. For procedural art, also stage `scripts/art/YYYY-MM-DD-SLUG.py`. Review `git diff --cached --stat` and `git diff --cached --check`. Keep unrelated changes out of the commit. If the day is incomplete, report what is missing and stop before committing.

Commit with the exact message `Add algorithms for YYYY-MM-DD` using the target date. Run `git push origin master`. If the push is rejected, report the error and preserve the commit. Never force-push.

The hosting build handles validation. Report the daily title, five post titles, any untested code, commit hash and push result. Show the saved X copy, image and alt text separately for review. Check that the article URL loads the intended feature before recommending it for posting. If deployment is pending or you cannot verify the link, flag that in the report. Never schedule or send a post to X without explicit approval for that draft.
