import type { CollectionEntry } from "astro:content";

export type PostEntry = CollectionEntry<"posts">;

export const starterCategories = [
  "编程笔记",
  "AI 工具",
  "系统设计",
  "调试记录",
  "读书与思考",
] as const;

export function isPublishedPost(post: PostEntry) {
  return !post.data.draft;
}

export function sortPostsByDate(posts: PostEntry[]) {
  return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getPostUrl(post: PostEntry) {
  return `/posts/${post.id}/`;
}

export function getFeaturedPost(posts: PostEntry[]) {
  return posts.find((post) => post.data.featured) ?? posts[0];
}

export function getArticleCards(posts: PostEntry[], featured?: PostEntry) {
  return featured ? posts.filter((post) => post.id !== featured.id) : posts;
}

export function getAdjacentPosts(posts: PostEntry[], currentId: string) {
  const orderedPosts = sortPostsByDate(posts);
  const currentIndex = orderedPosts.findIndex((post) => post.id === currentId);

  return {
    previousPost: currentIndex >= 0 ? orderedPosts[currentIndex + 1] : undefined,
    nextPost: currentIndex > 0 ? orderedPosts[currentIndex - 1] : undefined,
  };
}
