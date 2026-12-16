import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { archive, postUrl } from "../lib/archive";

export const GET: APIRoute = async ({ site }) => {
  const { posts } = await archive();
  return rss({
    site: site!,
    title: "Slopgorithms",
    description: "Daily algorithms in ten languages",
    items: posts.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.description,
      link: postUrl(id),
    })),
  });
};
