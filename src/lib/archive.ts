import { getCollection } from "astro:content";

import { iso, weekStart, weekRange } from "./calendar";
export { iso, format } from "./calendar";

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
  const weeks = posts.length
    ? weekRange(weekStart(posts[posts.length - 1].data.date), weekStart(posts[0].data.date))
    : [weekStart(new Date())];
  return { posts, weeks, byDay };
}
