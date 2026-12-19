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
- Prefer algorithms that are new to the archive. Choose useful, real-world systems and engineering algorithms: distributed systems, caching, networking, storage engines, rate limiting, routing, search and indexing, scheduling, compression, spatial and graphics structures, probabilistic data structures, consensus, diffing and similar areas. Good examples include consistent hashing, Bloom filters, token bucket and leaky bucket, LRU and LFU caches, A*, quadtrees, B-trees, Merkle trees, Myers diff, Raft, gossip protocols, HyperLogLog and reservoir sampling. Steer away from generic coding-interview or LeetCode array puzzles, such as Jump Game, Best Time to Buy and Sell Stock, Max Consecutive Ones or Two Sum, unless the post frames them around a genuinely useful real-world mechanism. Always choose five different algorithms and fresh titles. Never reuse a title or pair the same algorithm with the same real-world problem, even after a long break.
- Combine each algorithm’s history across both tables and all aliases. Count UTC calendar days since the last appearance. Wait **180 days after the last appearance**, whether it was a feature, bonus or unknown entry. The exact 180th day is eligible. Check future rows too so the new post doesn't invalidate a scheduled one.
- Revisit a topic only when a different application teaches something worthwhile. After a post on routing delivery vans with Dijkstra’s algorithm, try using it to plan network paths between data centers. Explore a new representation, optimization or tradeoff. Renaming a service or swapping one cache product for another doesn't count.
- Binary Search and Half-interval Search share a cooldown. Binary Search on Answer can stand on its own when the lesson teaches how to test candidate solutions for feasibility.
- Choose five different settings. If one post is about cache eviction, save the CDN cache story for another day. Draw from different engineering areas, such as caching, networking, storage, APIs, search, scheduling, graphics and distributed systems. Don't use cozy or whimsical everyday stories, such as lily pads, turnips or laundry rooms, as the setting. The daily title, a short phrase that fits the day’s engineering problems, is picked after the feature is chosen in section 2.

## 2. Write five posts, then pick the feature

Write all five posts to the same standard first, without deciding which one will be featured. The four posts that aren't featured get no image or X link, but they should be the same quality as the feature.

Create the target folder and save each post as `src/content/posts/YYYY-MM-DD/SLUG.md`. The folder name must exactly match the UTC frontmatter date. Use a lowercase hyphenated slug without a date prefix. Slugs must be unique within the day and may repeat across dates. Title and scenario rules still apply. The site generates `/posts/YYYY-MM-DD/` automatically. Do not add an archive file.

Write for working developers. Keep the tone direct, practical and friendly, like an experienced engineer explaining something useful to a colleague. Occasional dry humor is fine. Assume the reader knows everyday engineering concepts such as hashes, caches, arrays, queues, trees, disk versus RAM and network hops. Don't talk down or avoid normal developer vocabulary. Skip textbook math, formal proofs, whimsical story wrappers, forced jokes and corporate language. Name the algorithm plainly up front instead of hiding it behind a mystery hook.

- Open with a concrete, real engineering problem a working developer actually runs into, such as a cache-miss storm when a node dies, 50 million URLs blowing up RAM, bursty API traffic or skipping unnecessary disk reads. Say why the outcome matters. Don't open with a whimsical everyday story. Let the title describe the problem. Put the standard algorithm name in its own field. Read all five titles together and vary their openings and rhythm. Avoid repeating formulas like “Find the…” across the batch.
- In every post, give a concrete input, walk through the steps and show the exact expected output. Explain each step in plain, non-mathematical English. Normal developer vocabulary is fine. Show what happens in at least one tricky case. In worked examples and round-by-round traces, write numbers as digits, such as 5, 11 and 21, not spelled-out words, and show list inputs in brackets, such as [2, 3, 0, 0, 1]. Explain costs in terms of how much work or memory grows as the input gets bigger. Describe cost in plain engineering terms, such as “one pass over the list” or “a handful of hash lookups instead of a disk read.” Never use Big-O notation, formal proofs, Greek letters or textbook math formulas anywhere in the prose.
- Aim for roughly 300–500 words per post, or as long as the explanation needs, up to about 600 words, for the feature and each bonus alike, excluding code and frontmatter. Do not pad simple algorithms with extra examples or detours. Write the same three Markdown sections for every post. End with a practical change the reader could try. Give every post, feature and bonus alike, the full tricky-case walkthrough.
- Write a short description that makes sense on a card or in an RSS reader. Avoid repeating the title.
- C# is required. Aim for all ten languages on every post. The other nine are encouraged but optional. Omit any implementation you cannot write correctly. Supported keys in display order are `csharp`, `cpp`, `java`, `kotlin`, `typescript`, `python`, `swift`, `go`, `vb`, `rust`. Use `vb` for Visual Basic .NET. Omit unavailable keys. Keep inputs, outputs and edge cases consistent. Test the worked example and a boundary case for each implementation where tools are available.
- Use YAML literal blocks for code, indented with spaces. Replace all sample values below. Keep the three Markdown headings exactly as shown, including the straight apostrophe in `it's`. Each published lesson has four sections because Astro inserts **3. The code** from frontmatter and adds the full day’s links automatically.

### Voice and structure

- Keep one problem per post. Let the opening engineering problem carry the explanation. If you use an analogy, keep it close to that same system, such as a library card catalog for a database index. If the problem already makes the idea clear, skip a separate analogy. Do not stack an unrelated second analogy or a whimsical story on top of the opening problem, and do not switch vocabularies mid-trace.
- In section 2, first state in one plain sentence what the algorithm keeps track of and why it works, naming each key quantity in plain words.
- Then state the rule as a short numbered list of 4–6 plain steps. Trace the concrete input through those steps round by round, and end with the exact output.
- Use the same plain name for each key quantity throughout the steps and the trace. Do not rename it from step to step.
- A “notice this” moment is optional. When the worked example has a key insight, point it out, such as consistent hashing moving only the keys on one neighbor when a node is added, instead of reshuffling almost everything. It can be the tricky case or sit next to it. Do not force a surprise.
- Check clarity before finishing. A reader should be able to redo the trace on paper. If a sentence requires decoding a story or metaphor to see what value changed, rewrite it plainly.
- Write section 4 as three or four bullets, each opening with a short bold lead-in:
  - **Where you've seen it:** real systems that use it, such as Redis, RocksDB, Chrome, Linux or CDNs.
  - **Common mistake:** the classic mistake or production gotcha developers hit with it.
  - **Real-world tweaks:** how real production systems tweak or extend it.
  - **Try this:** the practical change a developer could try in their own system. This is always the last bullet, and each post ends on it.
- Keep the prose language-neutral, since a post can have up to ten language implementations. Do not name language- or library-specific APIs in the article text, such as `Random.Shared.Shuffle` or `PriorityQueue`. Put those tips in code comments instead.
- Do not add sign-offs or filler flourishes. No closing jokes, “happy coding” or hype words like “gold,” “magic” or “game-changer.”

Voice examples, for tone only. Do not copy their wording or scenario. The target example opens with a real engineering problem and names the algorithm plainly.

Target tone:

> You run a cache on 8 nodes, and one of them dies. With plain modulo hashing, almost every key lands on a different node, so nearly the whole cache misses at once and the database takes the hit. Consistent hashing avoids that. It places both nodes and keys on a ring, and each key belongs to the next node clockwise. When a node leaves, only its own keys move to the next node, and everything else stays put.

Avoid this:

> In distributed hashing, keys are mapped to nodes via a hash function h: K → [0, 2^m), and the load balance is analyzed as a function of virtual node count. This section formalizes the assignment rule and its expected reassignment cost.

### Pick the feature

- Once all five posts are written, reread them together and choose the coolest one as the feature. Prefer the post about the most useful and interesting engineering problem, with the clearest explanation and the key insight, a scene that will make a striking pixel-art illustration, and broad appeal for an X post.
- Give the chosen post the feature frontmatter: `featured: true`, plus `image` and `dailyTitle`. Give the other four the bonus frontmatter: `featured: false`, no `image` or `dailyTitle`, and one `icon` emoji. See the templates below.
- After choosing the feature, pick a short daily title that fits the day’s engineering problems, including the feature.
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

- Write in the Slopgorithms developer voice. Open with the concrete engineering problem being solved, such as why a naive approach breaks or which bottleneck or failure mode the technique fixes. Name the algorithm clearly and give readers one useful insight. Use the article’s actual numbers and facts.
- Keep it punchy, practical and developer-friendly. Vary the opening across days. Skip generic announcements, language counts, story puzzles and hype. Use at most two relevant hashtags and an emoji only if it adds something.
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
