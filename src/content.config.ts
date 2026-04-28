import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    rating: z.number().min(0).max(10).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    series: z.string().optional(),
    summaryLabel: z.string().default("NOTE"),
  }),
});

const digests = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/digests" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    source: z.string().optional(),
    url: z.string().url().optional(),
    rating: z.number().min(0).max(10).optional(),
  }),
});

export const collections = { posts, digests };
