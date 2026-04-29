import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";

import { getPostUrl, isPublishedPost, sortPostsByDate } from "../lib/posts";
import { siteConfig } from "../site.config";

export async function GET(context: APIContext) {
  const posts = sortPostsByDate((await getCollection("posts")).filter(isPublishedPost));

  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site: context.site ?? siteConfig.url,
    customData: `<language>${siteConfig.language}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: getPostUrl(post),
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
