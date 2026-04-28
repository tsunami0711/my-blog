# STACK NOTES Personal Blog PRD

Date: 2026-04-28
Status: Draft v1
Owner: tsunami
Product: STACK NOTES

## 1. Product Summary

STACK NOTES is a Chinese-first personal technical blog for tsunami. It combines the visual character of a blue-and-white technical publication with the maintainability of a static Markdown blog.

The site should help tsunami publish durable technical notes, project writeups, tool observations, and learning records without turning the blog into a high-maintenance daily news product.

## 2. Background

The first MVP already establishes the core site:

- Astro static site project.
- Editorial-style homepage.
- Post detail pages.
- Archive page.
- About page.
- Content collections for `posts` and `digests`.
- Build and smoke-check verification.

The next product focus is to turn the visual MVP into a usable long-term writing system. The priority is not adding more decoration. The priority is making publishing, reading, organizing, and later deploying the blog feel reliable.

## 3. Goals

### 3.1 Primary Goals

- Make it easy for tsunami to write and publish original technical articles in Markdown.
- Make the homepage feel like a distinctive personal technical publication, not a generic blog template.
- Make article pages comfortable for long-form Chinese technical reading.
- Provide a clear archive so old posts remain discoverable.
- Prepare the project for public deployment with SEO, RSS, sitemap, and stable metadata.

### 3.2 Secondary Goals

- Support short technical digest cards for links, observations, or lightweight notes.
- Keep the system simple enough to maintain without a CMS.
- Make future visual iteration possible without changing content structure.
- Keep verification automated so regressions are easy to catch.

## 4. Non-Goals

The following are intentionally out of scope for the near-term product:

- User accounts or authentication.
- Comment system.
- Admin dashboard or CMS.
- Automated external news fetching.
- Newsletter system.
- Full-text search.
- Multi-author publishing.
- Dark mode.
- Real-time analytics dashboard.

These can be revisited after the blog is deployed and has real content.

## 5. Target Users

### 5.1 Primary User: tsunami

tsunami needs a low-friction place to publish technical thinking, including programming notes, toolchain experiments, debugging records, project retrospectives, and learning summaries.

Success for tsunami means:

- Writing a new article requires only creating or editing a Markdown file.
- The article automatically appears in the right places after build.
- The site feels personal and recognizable.
- The project remains understandable after weeks or months away.

### 5.2 Secondary User: Technical Reader

Readers may be engineers, learners, collaborators, or future employers who visit the site to understand tsunami's technical taste and problem-solving style.

Success for readers means:

- They can quickly understand what the blog is about.
- They can scan recent posts from the homepage.
- They can browse older posts from the archive.
- They can read long technical posts comfortably on desktop and mobile.

## 6. Positioning

STACK NOTES should feel like:

- A personal technical notebook.
- A compact editorial publication.
- A curated record of engineering decisions and observations.

It should not feel like:

- A generic portfolio landing page.
- A daily AI news clone.
- A heavy documentation portal.
- A social media feed.

The tone is technical, clear, compact, and slightly editorial.

## 7. Core User Stories

### 7.1 Writing And Publishing

- As tsunami, I want to create a Markdown file with frontmatter so I can publish an article without touching page code.
- As tsunami, I want draft posts to stay hidden so unfinished writing does not appear publicly.
- As tsunami, I want article metadata to be consistent so homepage, archive, and post pages all display reliable information.
- As tsunami, I want code blocks, headings, tables, lists, links, and blockquotes to render well so technical writing remains readable.

### 7.2 Reading

- As a reader, I want the homepage to show the blog identity clearly so I immediately understand whose site this is.
- As a reader, I want to see a featured article so I know where to start.
- As a reader, I want article cards with summaries, tags, dates, and categories so I can choose what to read.
- As a reader, I want post pages with comfortable typography so I can read longer technical content without visual fatigue.

### 7.3 Browsing And Discovery

- As a reader, I want an archive page so I can browse all articles chronologically.
- As a reader, I want category and tag metadata so I can understand the topic of each article before opening it.
- As tsunami, I want RSS and sitemap support so the blog is easier to subscribe to and index after deployment.

## 8. Functional Requirements

### 8.1 Content Model

Posts must support:

- `title`: required article title.
- `description`: required short summary.
- `pubDate`: required publication date.
- `category`: required primary category.
- `tags`: optional list of topic tags.
- `rating`: optional 0-10 recommendation score.
- `featured`: optional boolean for homepage lead article selection.
- `draft`: optional boolean to hide unpublished content.

Digests must support:

- `title`: required digest title.
- `description`: required short summary.
- `pubDate`: required date.
- `category`: required digest category.
- `source`: optional source label.
- `url`: optional external URL.
- `rating`: optional 0-10 recommendation score.

### 8.2 Homepage

The homepage must:

- Show the `STACK NOTES` masthead and `by tsunami` identity.
- Preserve the blue-white technical publication style.
- Show one featured original article when available.
- Show recent original articles.
- Show digest cards only when digest content exists.
- Avoid empty visual sections.
- Work on desktop, tablet, and mobile.

### 8.3 Article Detail Page

Article pages must:

- Render Markdown content from the `posts` collection.
- Show title, description, date, category, tags, and optional rating.
- Provide readable Chinese-first typography.
- Style technical Markdown elements such as code blocks, inline code, tables, links, lists, and blockquotes.
- Include navigation back to homepage and archive.
- Avoid homepage-level visual density.

### 8.4 Archive Page

The archive page must:

- List all non-draft posts.
- Present posts in reverse chronological order.
- Show enough metadata to scan posts without opening each one.
- Keep layout simple and reliable on mobile.

### 8.5 About Page

The about page must:

- Introduce tsunami.
- Explain the purpose of STACK NOTES.
- Describe the main writing areas.
- Provide placeholder or real profile links.

### 8.6 SEO And Distribution

The site should support:

- Site title and description metadata.
- Per-page title and description.
- Open Graph metadata for shared links.
- Canonical URL support after deployment URL is known.
- RSS feed for posts.
- Sitemap generation.
- Robots-friendly static output.

### 8.7 Verification

The project must provide a single verification command that checks:

- Type and content schema validity.
- Static build success.
- Required pages are generated.
- Internal links in generated HTML do not point to missing local pages.

## 9. Non-Functional Requirements

### 9.1 Maintainability

- Content should live in Markdown files.
- Site behavior should remain understandable without a backend.
- Components should stay focused and reusable.
- Visual style should be centralized enough to adjust without page-by-page rewrites.

### 9.2 Performance

- The site should remain static-first.
- Initial page load should not depend on client-side JavaScript.
- Images and external fonts should be introduced carefully to avoid slowing the site.

### 9.3 Accessibility

- Links must remain visually recognizable.
- Keyboard focus states must be visible.
- Color contrast should be sufficient for text and controls.
- Headings should follow a logical document hierarchy.

### 9.4 Responsiveness

- Desktop should use the full editorial layout.
- Tablet should reduce card density gracefully.
- Mobile should become single-column and preserve readable line length.

## 10. Content Strategy

### 10.1 Initial Real Categories

Recommended initial categories:

- `编程笔记`
- `AI 工具`
- `系统设计`
- `调试记录`
- `读书与思考`

These can be changed later, but starting with a small set avoids a scattered archive.

### 10.2 Recommended First Real Posts

The first real content batch should include 3-5 posts:

- A post explaining why STACK NOTES exists.
- A technical note from a recent debugging or learning experience.
- A toolchain or AI workflow observation.
- A project retrospective.
- A reading note or concept explanation.

### 10.3 Digest Usage

Digests should be used sparingly. They are best for:

- Useful links.
- Short tool observations.
- Reading notes that are not worth a full article yet.
- Small technical discoveries.

Digests should not become a daily publishing obligation.

## 11. Milestones

### Milestone 0: MVP Foundation

Status: Complete.

Includes:

- Astro project setup.
- Core visual system.
- Homepage, posts, archive, about.
- Sample content collections.
- Static verification command.

### Milestone 1: Real Writing System

Goal: Make the blog ready for actual writing.

Requirements:

- Replace sample content with real or near-real starter content.
- Add an article starter template.
- Improve post page writing affordances such as table of contents, previous/next links, and clearer metadata.
- Confirm categories and tags.

### Milestone 2: Public-Ready Site

Goal: Prepare the blog for deployment and sharing.

Requirements:

- Add RSS feed.
- Add sitemap.
- Finalize site URL in config.
- Improve SEO and Open Graph metadata.
- Add deployment instructions.

### Milestone 3: Refinement After Real Content

Goal: Tune the design based on real usage.

Requirements:

- Review homepage density with real posts.
- Adjust card spacing and typography if needed.
- Improve archive browsing if content volume grows.
- Consider search only if archive size makes it necessary.

## 12. Success Metrics

The product is successful when:

- tsunami can publish a new article in under 10 minutes, excluding writing time.
- The site builds and verifies with one command.
- The homepage clearly communicates the blog identity within a few seconds.
- Article pages remain comfortable to read on mobile and desktop.
- RSS and sitemap work after deployment.
- The project can be resumed later without needing to rediscover the architecture.

## 13. Acceptance Criteria

Before considering the next phase complete:

- At least 3 real or near-real posts exist.
- Sample placeholder content is removed or clearly marked as placeholder.
- A documented article template exists.
- Homepage, archive, about, and post pages render successfully.
- `npm run verify` passes.
- RSS feed is generated.
- Sitemap is generated.
- Deployment instructions are documented.

## 14. Open Decisions

The following decisions can be made later:

- Final public domain or deployment URL.
- Whether digests remain homepage-only or get their own archive.
- Whether to add client-side search after the archive grows.
- Whether to use custom web fonts or keep system fonts.
- Whether ratings should represent personal recommendation, difficulty, or usefulness.

## 15. Recommended Next Task

The next implementation task should be Milestone 1: Real Writing System.

Recommended scope:

- Define final starter categories.
- Add an article template document.
- Add previous/next post navigation.
- Add optional table of contents support.
- Replace sample content with first real content placeholders written in tsunami's voice.
