# Launch Checklist

Use this checklist before making STACK NOTES public.

## Content

- [ ] Replace the safe placeholder links in `src/pages/about.astro` with real GitHub, email, or social links.
- [ ] Review the About page copy and make sure it still sounds like tsunami.
- [ ] Publish at least three real posts, not only starter examples.
- [ ] Confirm one post has `featured: true`.
- [ ] Confirm draft posts use `draft: true`.

## Metadata

- [ ] Set `SITE_URL` to the real public origin in the deployment platform.
- [ ] Confirm homepage source includes the real canonical URL.
- [ ] Confirm article pages have article-specific titles and descriptions.
- [ ] Confirm `/rss.xml` lists only public posts.
- [ ] Confirm `/sitemap-index.xml` and `/sitemap-0.xml` use the real domain.

## Visual QA

- [ ] Check homepage on desktop width.
- [ ] Check homepage on mobile width.
- [ ] Check a long article with headings, code blocks, links, lists, and tables.
- [ ] Check archive page with multiple posts.
- [ ] Check About page contact links.

## Deployment

- [ ] Run `npm install`.
- [ ] Run `npm run verify`.
- [ ] Deploy with build command `npm run build`.
- [ ] Use `dist` as the output directory.
- [ ] Open `/`, `/archive/`, `/about/`, `/rss.xml`, and `/sitemap-index.xml` after deployment.

## Post-Launch

- [ ] Submit the sitemap URL to search tools after the domain is final.
- [ ] Add the RSS URL to personal profiles if you want subscribers.
- [ ] Write down the first deployment URL and date in project notes.
- [ ] Schedule a content review after the first 3-5 real posts.
