import rss from "@astrojs/rss";
import { getPosts } from "../lib/content";

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: "Jordan K. Green · Writing",
    description: "Writing by Jordan K. Green on design, research, and data.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
    })),
  });
}
