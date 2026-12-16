import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { archive } from "../lib/archive";

export const GET: APIRoute = async ({ site }) => {
  const { posts } = await archive();
  return rss({
    site: site!,
    title: "Slopgorithms",
    description: "Daily algorithms in seven languages",
    items: posts.map(({ id, data }) => ({
      title: data.title,
      pubDate: data.date,
      description: data.description,
      link: "/posts/" + id + "/",
    })),
  });
};
