import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Case studies: one .mdx file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      hero: image(),
      heroAlt: z.string(),
      heroCaption: z.string().optional(),
      role: z.string(),
      tools: z.string(),
      // Order: type of design, industry, org name, tools by importance
      tags: z.array(z.string()).default([]),
      order: z.number().default(99),
      draft: z.boolean().default(false),
    }),
});

// Blog: .md or .mdx files in src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, blog };
