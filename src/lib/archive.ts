import { getCollection } from "astro:content";

export const iso = (date: Date) => date.toISOString().slice(0, 10);
export const add = (date: Date, days: number) =>
  new Date(+date + days * 86400000);
export const monday = (date: Date) =>
  iso(add(date, -((date.getUTCDay() + 6) % 7)));
export const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
export const url = (week: string) => "/week/" + week + "/";

export async function archive() {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Denver",
  }).format(new Date());
  const posts = (
    await getCollection("posts", ({ data }) => iso(data.date) <= today)
  ).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
  const featured = new Set<string>();
  for (const post of posts) {
    if (!post.data.featured) continue;
    const day = iso(post.data.date);
    if (featured.has(day)) throw new Error("Duplicate feature for " + day);
    featured.add(day);
  }
  const weeks = [...new Set(posts.map((p) => monday(p.data.date)))];
  return { posts, weeks };
}
