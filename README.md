# Slopgorithms

A static Astro site for daily algorithm lessons. Astro Content Collections validate the Markdown at build time. Shiki highlights each implementation with Tokyo Night. Fonts, illustrations and code are served locally.

## Local development

Use Node.js 24 LTS and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` for Astro and TypeScript diagnostics, `npm run build` to generate the site, and `npm run preview` to serve the production build.

### Writing prose in Astro

Keep each sentence with inline links or code on one source line in `.astro` files. Use ordinary spaces around inline elements and break lines between sentences. Check the rendered text after formatting to catch missing spaces.

## Cloudflare Pages

- Build command: npm run build
- Output directory: dist
- Production branch: `master`
- Root directory: repository root
- Environment variable: `NODE_VERSION=24`
- The production origin defaults to `https://slopgorithms.com`. Set `SITE_URL` only to override it.

The site is fully static. The production origin supplies canonical URLs, social images and RSS links. Update the GitHub link in `src/layouts/Base.astro` if the public repository has a different URL.

## Publishing a day

Give your publishing bot [DAILY.md](DAILY.md) as its instructions. [Coverage history](content/covered.md) tracks previously used titles and algorithms outside the published collection.

Add five Markdown files to `src/content/posts/YYYY-MM-DD/`. Match the folder to the frontmatter date. Use a short kebab-case filename unique within that day. Copy `shortest-route-home.md` for a feature and `busiest-pizza-hour.md` for a bonus. Give them the same date. Set `dailyTitle` on the feature only. Save its 1440 × 600 PNG as `public/images/YYYY-MM-DD-slug.png` and reference it as `/images/YYYY-MM-DD-slug.png`. Give each bonus one emoji.

The bot adds five matching rows to the Published table in `content/covered.md` and one to [image history](content/images.md), saves the daily X draft in `content/social/YYYY-MM-DD.md`, commits the nine files and pushes to `master`. Each draft includes a tracked article URL, image path and alt text for manual approval. It needs no Node.js installation. Cloudflare Workers Builds runs the configured build on push.

### Generation credits

Record each post’s original UTC creation timestamp, generator and model ID in frontmatter and copy them to the Published table. The date controls publication separately. Record each image’s own timestamp and generator in the image history. Use the reported identifier as supplied, `unknown` when unavailable, or `N/A` for a procedural image renderer. The build checks that records match. It cannot authenticate the generator or verify the code examples.

### Returning algorithms

Prefer new topics. Wait 90 UTC calendar days after a bonus or 180 after a feature before reusing an algorithm. The boundary day is eligible. Every appearance resets the clock. Titles and algorithm/scenario pairs remain unique permanently. A scenario is a stable label for a specific problem, such as `fastest-commute`. Editorial review catches similar stories with different labels.

Both coverage tables use Date, Title, Algorithm, Aliases, Type, Scenario, Created UTC, Generator and Model. External entries can leave the last three cells empty. Type must match the post (`feature` or `bonus`). External stories can omit an unknown title and use `unknown` for a 90-day cooldown. They do not generate pages. Comma-separated aliases connect entries across both tables, even through other aliases. The site links related published examples automatically. Run `node --test scripts/coverage.test.mjs` to test eligibility rules.

The build checks every date represented in the posts, including scheduled days. It checks coverage, duplicates, the daily mix, section headings, C# blocks and featured images before running Astro diagnostics and generating the site. It never writes to the coverage file. Days with no posts require no entries. Developers can run `npm run validate` for the content checks alone.

```md
---
title: "Find the largest order"
algorithm: "Linear Scan"
date: 2026-12-15
createdAt: "2026-12-15T04:35:01.123Z"
generatedBy: "Example bot"
model: "unknown"
featured: false
icon: "🍕"
description: "Find the largest order in a nonempty batch."
code:
  csharp: |
    static int Largest(int[] orders) => System.Linq.Enumerable.Max(orders);
  python: |
    def largest(orders):
        return max(orders)
---

## 1. The real-world problem

Describe the input and the result.

## 2. How the algorithm works

Walk through a small example.

## 4. Why it's useful & real-world tweaks

Discuss complexity, tradeoffs and edge cases.
```

Section 3 is generated before the heading starting with `4.`. Include C# in every daily post. Use `vb` for Visual Basic .NET. The selector uses `csharp`, `cpp`, `java`, `kotlin`, `typescript`, `python`, `swift`, `go`, `vb`, `rust` in that order and selects the first available language.

Daily titles link to `/posts/YYYY-MM-DD/`, with the same five cards and links to the previous and next published days. Articles live at `/posts/YYYY-MM-DD/slug/`. A slug can be reused on another day. Each article links back to the day and lists all five posts, featured first.

The build includes posts dated on or before the current UTC date. The bot's 04:30 UTC batch goes live when its deployment completes, around midnight Eastern. Posts committed ahead of their UTC date need a build on or after that date. The homepage shows the latest published Sunday–Saturday week, newest day first. Older weeks use `/week/YYYY-MM-DD/` with the Sunday date. Arrows step by seven days, including empty weeks. Click the date range to select a week or Today to return home. The bottom row links to published daily dashboards. The Today badge uses the UTC date when the page loads. RSS is at `/rss.xml`.

The original pixel illustration is checked in. To regenerate it, run `python scripts/landscape.py` with Pillow installed. Python is optional for site development and deployment.
