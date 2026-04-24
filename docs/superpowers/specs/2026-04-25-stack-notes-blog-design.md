# STACK NOTES Blog Design

Date: 2026-04-25
Status: Approved for planning
Owner identity: tsunami

## Goal

Build a personal technical blog named **STACK NOTES**, signed **by tsunami**. The site should feel like a blue-and-white technical publication inspired by the user's DAYBREAK reference image, while remaining maintainable as a long-term personal blog.

The first version should prioritize reading and publishing technical notes. It should not become a daily-news product that requires constant filling. The homepage can have a strong editorial/publication look; inner pages should be quieter and optimized for reading.

## Design Direction

The chosen direction is **Editorial Blog Hybrid**:

- Homepage: poster-like technical journal, centered and visually distinctive.
- Inner pages: clean, readable blog pages that inherit the blue publication language without excessive density.
- Content: original technical articles plus a small homepage digest area for external links, short observations, and technical notes.

The homepage mockup direction is V2:

- No sidebar.
- Strong centered masthead.
- One featured article card.
- Section dividers with blue lines and small diamond marks.
- Card grids for original articles and Dev Digest items.
- Dense enough to feel like a publication, but not as operationally demanding as a daily issue.

## Pages

### Home `/`

The homepage is the main visual signature of the site.

Structure:

1. Top double blue rule.
2. Large centered masthead: `STACK NOTES`.
3. Subtitle/signature: `by tsunami`.
4. Short Chinese tagline: `编程、系统与工具链的技术笔记`.
5. Date or issue-like metadata.
6. Featured original article in a wide pale-blue card.
7. `ARTICLES` section with 2-3 column article cards.
8. `DEV DIGEST` section with compact digest cards grouped by technical category.
9. Footer navigation.

The homepage should use Chinese-first interface text, with English section labels where they strengthen the publication feeling.

### Post Detail `/posts/[slug]`

Article pages should preserve brand identity but prioritize comfortable reading.

Structure:

1. Compact site header with `STACK NOTES` and navigation.
2. Article title, summary, date, category, tags, and optional rating/recommendation score.
3. Markdown-rendered body with strong typography for Chinese technical writing.
4. Styled code blocks, blockquotes, lists, tables, and links.
5. Footer area with return links to home/archive and optional previous/next article.

The post detail page should avoid homepage-level visual density.

### Archive `/archive`

The archive page acts as a technical index.

Structure:

1. Page heading: `ARCHIVE / 文章归档`.
2. Article list grouped by time and/or category.
3. Each list item shows title, summary, date, category, and tags.
4. Visual style uses blue rules and card/list hybrids, but remains easy to scan.

Filtering can be static in the first version. No client-side search is required for MVP.

### About `/about`

The about page introduces tsunami and the purpose of STACK NOTES.

Content:

- Short introduction for tsunami.
- Writing scope: programming, systems, tools, project reviews, and technical learning notes.
- Placeholder links for GitHub/email/social profile if real links are not yet provided.
- A brief explanation that STACK NOTES is a personal technical notebook/publication.

## Content Model

Use Astro content collections.

### `posts`

Original articles written in Markdown or MDX.

Fields:

- `title`: article title.
- `description`: short summary.
- `pubDate`: publication date.
- `category`: primary category.
- `tags`: list of tags.
- `rating`: optional recommendation score, displayed like the reference image's star rating.
- `featured`: boolean for homepage lead article eligibility.
- `draft`: optional boolean to hide unfinished posts.

Initial sample content:

- 1-2 sample technical posts.
- Chinese-first titles and summaries.
- Topics can include Astro blog setup, Java notes, frontend tooling, or systems debugging.

### `digests`

Short digest cards shown on the homepage only in the first version.

Fields:

- `title`: digest title.
- `description`: short summary.
- `category`: digest category, such as `AI / ML`, `DEV TOOLS`, or `SYSTEMS`.
- `source`: optional source name.
- `url`: optional external URL.
- `pubDate`: date.
- `rating`: optional score.

Initial sample content:

- 3-6 digest cards.
- These can be fictional placeholders that demonstrate layout and are easy to replace.

## Visual System

### Color

Primary palette:

- Publication blue: high-saturation blue for rules, section titles, accents, and ratings.
- Deep navy: main headings and body emphasis.
- White: main background.
- Pale blue: featured cards and subtle surfaces.
- Soft blue-gray: metadata and secondary text.

The design should avoid purple/dark-mode defaults. The identity is blue-white editorial technology.

### Typography

The masthead should use a strong display or serif typeface to create a publication feel.

Body and card text should use a readable sans-serif stack suitable for Chinese technical content. Code should use a monospace face.

The implementation can start with web-safe/system fallbacks if external font loading is not desired, but typography should still be intentionally sized and weighted.

### Layout

Desktop:

- Centered page container.
- Fixed max width similar to a digital poster/publication page.
- Three-column card grids where space allows.
- Large masthead and strong section dividers.

Tablet:

- Two-column cards.
- Reduced masthead size.

Mobile:

- Single-column cards.
- Masthead remains prominent but not oversized.
- Spacing and line lengths optimized for reading.

### Components

Core components:

- `SiteHeader`: compact navigation for inner pages.
- `Masthead`: homepage publication title block.
- `SectionDivider`: blue horizontal lines, diamond marks, section label.
- `FeaturedCard`: wide lead article card.
- `ArticleCard`: original article preview card.
- `DigestCard`: compact technical digest card.
- `PostLayout`: article detail layout.
- `Footer`: navigation and identity line.

Each component should have clear props and avoid coupling to specific sample content.

## Technical Stack

Use Astro for the first version.

Reasons:

- Strong fit for static content blogs.
- Excellent Markdown/MDX workflow.
- Simple routing for posts and pages.
- Fast output and easy deployment.
- Enough design freedom for the publication-style homepage.

Implementation scope:

- Astro project scaffold.
- Content collections for `posts` and `digests`.
- Static pages for home, archive, about, and post detail.
- Global CSS or scoped Astro styles for the visual system.
- Basic SEO metadata.
- Responsive layout.

Out of scope for MVP:

- Admin backend.
- Comments.
- Search.
- Newsletter subscription.
- Automated external link fetching.
- Authentication.
- Dark mode.
- RSS unless it is trivial after the core site is stable.

## Repository Note

The current directory `/Users/macbook/gitRepos/my-blog` is empty, but `git rev-parse --show-toplevel` resolves to `/Users/macbook`. Before implementation, the project should be isolated as its own repository in `/Users/macbook/gitRepos/my-blog` or otherwise guarded so project commits do not accidentally interact with the user's home-directory Git repository.

Recommended implementation setup:

1. Initialize the Astro project inside `/Users/macbook/gitRepos/my-blog`.
2. Ensure `my-blog` has its own `.git` directory before project commits.
3. Ignore `.superpowers/` visual brainstorming artifacts.

## Verification Plan

The implementation is complete when:

- The Astro dev server starts successfully.
- `/`, `/archive`, `/about`, and at least one `/posts/[slug]` page render.
- Sample Markdown posts render with headings, code blocks, links, and metadata.
- Homepage displays the masthead, featured article, article cards, and digest cards.
- Layout works on desktop and mobile widths.
- There are no broken internal links in the MVP pages.

## Open Decisions

No blocking design decisions remain. Real profile links, exact sample topics, and final copy can be replaced during or after implementation without changing the architecture.
