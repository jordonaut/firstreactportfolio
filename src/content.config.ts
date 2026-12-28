import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Case studies: one .mdx file per project in src/content/projects/.
// The schema is the contract: if a file is missing a required field,
// the build stops and names the file and the field.
const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      // Hero fact strip (Figma "Case hero")
      role: z.string(),
      tools: z.string(),
      timeline: z.string().optional(),
      outcome: z.string().optional(),
      // The case in ten seconds, under the title
      short: z.object({ problem: z.string(), decision: z.string(), result: z.string() }).optional(),
      // Picture for shared links, 1200 x 630, in public/link-previews/
      preview: z.string().optional(),
      // Device shown in the mint hero band
      hero: z.object({
        device: z.enum(["desktop", "computer", "tablet", "mobile", "photo"]).default("desktop"),
        image: image().optional(),
        alt: z.string().default(""),
        // Optional note under the hero image, e.g. "Sample data."
        caption: z.string().optional(),
        position: z.string().default("top"),
      }),
      // Home page card. Leave out to keep a case off the home page.
      card: z
        .object({
          // Not shown now: the cards have no color (Dec 23, 2026).
          color: z.enum(["yellow", "sky", "pink"]),
          device: z.enum(["desktop", "computer", "tablet", "mobile", "photo"]),
          image: image().optional(),
          imagePosition: z.string().default("top"),
          eyebrow: z.string(),
          title: z.string(),
          // Plain job title for the card, if the full role is too long
          role: z.string().optional(),
          summary: z.string(),
          result: z.string().optional(),
          change: z.string().optional(),
          linkLabel: z.string().default("See the case study"),
        })
        .optional(),
      order: z.number().default(99),
      // Drafts show in `npm run dev` and stay off the live site.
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
