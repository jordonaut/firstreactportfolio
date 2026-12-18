// Helpers for reading content collections in one place.
import { getCollection } from "astro:content";

// Drafts appear while you run `npm run dev`, never in `npm run build`.
const visible = (data: { draft: boolean }) => import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const all = await getCollection("projects", ({ data }) => visible(data));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getPosts() {
  const all = await getCollection("blog", ({ data }) => visible(data));
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
