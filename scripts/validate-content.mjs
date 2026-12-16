import { readFile, readdir, stat } from "node:fs/promises";
import { parse } from "yaml";
import sharp from "sharp";

const folder = "src/content/posts";
const ledger = "content/covered.md";
function check(ok, message) {
  if (!ok) throw new Error(message);
}

const normalize = (value) =>
  value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}+#]/gu, "");

const headings = [
  "## 1. The real-world problem",
  "## 2. How the algorithm works",
  "## 4. Why it's useful & real-world tweaks",
];

async function main() {
  const history = await readFile(ledger, "utf8");
  const days = new Map();
  const titles = new Map();
  const algorithms = new Map();
  const recorded = new Set();
  const files = new Set();

  function register(day, title, algorithm, source) {
    check(typeof day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
      !isNaN(Date.parse(day)) && new Date(day).toISOString().startsWith(day),
      `${source}: expected a valid YYYY-MM-DD date, got ${day}`);
    const row = `| ${day} | ${title} | ${algorithm} |`;
    for (const [label, value, index] of [
      ["title", title, titles], ["algorithm", algorithm, algorithms],
    ]) {
      check(typeof value === "string" && normalize(value) && !/[|\r\n]/.test(value),
        `${source}: invalid ${label}`);
      const key = normalize(value);
      const previous = index.get(key);
      check(!previous || previous === row, `${source}: repeated ${label} in ${previous}`);
      index.set(key, row);
    }
    return row;
  }

  for (const line of history.split(/\r?\n/)) {
    if (!line.startsWith("|") || line.startsWith("| Date ") || line.startsWith("| ---")) continue;
    const cells = line.split("|").map((cell) => cell.trim());
    check(cells.length === 5, `Malformed entry in ${ledger}: ${line}`);
    const row = register(cells[1], cells[2], cells[3], ledger);
    check(!recorded.has(row), `Duplicate coverage row: ${row}`);
    recorded.add(row);
  }

  for (const file of (await readdir(folder)).sort()) {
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
    const row = register(post.date, post.title, post.algorithm, file);
    check(!files.has(row), `${file}: duplicate post`);
    files.add(row);
    check(recorded.has(row), `${file}: missing entry in ${ledger}: ${row}`);
    const date = post.date;

    const slug = file.slice(0, -3);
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
