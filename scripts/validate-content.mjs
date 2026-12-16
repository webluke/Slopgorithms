import { readFile, readdir, stat } from "node:fs/promises";
import { parse } from "yaml";
import sharp from "sharp";
import { readCoverage, readImages } from "./coverage.mjs";

const folder = "src/content/posts";
const ledger = "content/covered.md";
function check(ok, message) {
  if (!ok) throw new Error(message);
}

const headings = [
  "## 1. The real-world problem",
  "## 2. How the algorithm works",
  "## 4. Why it's useful & real-world tweaks",
];

async function main() {
  const { matchPost } = readCoverage(await readFile(ledger, "utf8"));
  const matchImage = readImages(await readFile("content/images.md", "utf8"));
  const days = new Map();
  const files = new Set();

  for (const file of (await readdir(folder, { recursive: true })).sort()) {
    if (!file.endsWith(".md")) continue;
    const text = (await readFile(folder + "/" + file, "utf8")).replaceAll("\r\n", "\n");
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
    check(match, `${file}: missing YAML frontmatter`);
    let post;
    try {
      post = parse(match[1]);
    } catch (error) {
      throw new Error(`${file}: ${error.message}`);
    }
    check(post && typeof post === "object", `${file}: empty frontmatter`);
    const parts = file.split(/[\\/]/);
    check(parts.length === 2 && parts[0] === post.date,
      `${file}: expected YYYY-MM-DD/slug.md with folder date matching ${post.date}`);
    const row = matchPost(post, file);
    check(!files.has(row), `${file}: duplicate post`);
    files.add(row);
    const date = post.date;

    const slug = parts[1].slice(0, -3);
    check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug), `${file}: use a kebab-case slug`);
    check(post.code?.csharp?.trim(), `${file}: missing C#`);
    const sections = match[2].replaceAll("’", "'").split(/(?=^## )/m).filter(s => s.trim());
    check(sections.length === 3 && sections.every((section, i) =>
      section.startsWith(headings[i] + "\n") && section.slice(headings[i].length).trim()),
      `${file}: use the three nonempty headings in DAILY.md. Section 3 is automatic.`);
    if (post.featured === true) {
      const image = `/images/${date}-${slug}.png`;
      check(post.image === image && post.dailyTitle?.trim() && !("icon" in post),
        `${file}: expected dailyTitle and image ${image}, no icon`);
      const path = "public" + image;
      matchImage(date, image);
      const info = await sharp(path).metadata();
      check(info.format === "png" && info.width === 1440 && info.height === 600,
        `${image}: expected a 1440 × 600 PNG`);
      if ((await stat(path)).size > 300 * 1024) console.warn(`${image}: consider compressing below 300 KB`);
    } else {
      check(post.featured === false && post.icon?.trim() && !("image" in post) && !("dailyTitle" in post),
        `${file}: bonuses need featured: false and an icon, no image or dailyTitle`);
    }
    const counts = days.get(date) ?? { features: 0, bonuses: 0 };
    if (post.featured) counts.features++;
    else counts.bonuses++;
    days.set(date, counts);
  }

  check(days.size > 0, `No posts found in ${folder}`);
  for (const [date, { features, bonuses }] of days) {
    check(features === 1 && bonuses === 4,
      `${date}: expected one feature and four bonuses, found ${features} featured and ${bonuses} bonus posts.`);
  }
  console.log(`Validated ${files.size} posts across ${days.size} publication date(s).`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
