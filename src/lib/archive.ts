import { getCollection } from "astro:content";

export const iso = (date: Date) => date.toISOString().slice(0, 10);
export const add = (date: Date, days: number) =>
  new Date(+date + days * 86400000);
export const monday = (date: Date) =>
  iso(add(date, -((date.getUTCDay() + 6) % 7)));
export const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
export const url = (week: string) => "/week/" + week + "/";

export const dayUrl = (day: string) => `/posts/${day}/`;
export const postUrl = (id: string) => `/posts/${id}/`;

export async function archive() {
  const today = iso(new Date());
  const posts = (
    await getCollection("posts", ({ data }) => iso(data.date) <= today)
  ).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));
  const byDay = new Map<string, typeof posts>();
  for (const post of posts) {
    const day = iso(post.data.date);
    const entries = byDay.get(day) ?? [];
    if (post.data.featured) entries.unshift(post);
    else entries.push(post);
    byDay.set(day, entries);
  }
  const weeks = [...new Set(posts.map((p) => monday(p.data.date)))];
  return { posts, weeks, byDay };
}
