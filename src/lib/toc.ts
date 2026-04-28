import type { MarkdownHeading } from "astro";

export interface TocItem {
  depth: number;
  slug: string;
  text: string;
}

export function getVisibleTocItems(headings: MarkdownHeading[]) {
  return headings
    .filter((heading) => heading.depth === 2 || heading.depth === 3)
    .map((heading) => ({
      depth: heading.depth,
      slug: heading.slug,
      text: heading.text,
    }));
}
