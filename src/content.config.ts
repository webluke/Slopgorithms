import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { keys } from "./lib/languages";

const posts = defineCollection({
  loader: glob({
    pattern: "*/*.md",
    base: "./src/content/posts",
    generateId: ({ entry }) => entry.replaceAll("\\", "/").slice(0, -3),
  }),
  schema: z
    .object({
      title: z.string().trim().min(1),
      algorithm: z.string().trim().min(1),
      date: z.coerce.date(),
      createdAt: z.iso.datetime(),
      generatedBy: z.string().trim().min(1),
      model: z.string().trim().min(1),
      description: z.string().trim().min(1),
      dailyTitle: z.string().trim().min(1).optional(),
      featured: z.boolean(),
      icon: z.string().min(1).optional(),
      image: z.string().startsWith("/").optional(),
      code: z
        .partialRecord(z.enum(keys), z.string().trim().min(1))
        .refine(
          (code) => Object.keys(code).length > 0,
          "Include at least one implementation",
        ),
    })
    .refine(
      (p) => p.featured
        ? p.image && p.dailyTitle && !p.icon
        : p.icon && !p.image && !p.dailyTitle,
      "Features need image and dailyTitle. Bonuses need only an icon.",
    ),
});
export const collections = { posts };
