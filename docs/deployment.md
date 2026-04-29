# Deployment Guide

STACK NOTES builds to static HTML in `dist/`.

## Local Verification

Run these commands before publishing:

```bash
npm install
npm run verify
```

`npm run verify` runs Astro type checking, builds the static site, and checks key generated pages, RSS, sitemap, SEO tags, and internal links.

## Required Environment Variable

Set `SITE_URL` to the final public origin:

```bash
SITE_URL=https://your-domain.com
```

This value is used for canonical URLs, RSS item links, and sitemap URLs. If it is not set, local builds use `https://stack-notes.example.com` as a safe placeholder.

## Vercel

- Framework preset: `Astro`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `SITE_URL=https://your-domain.com`

After adding a custom domain in Vercel, update `SITE_URL` to the same origin and redeploy.

## Cloudflare Pages

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `SITE_URL=https://your-domain.com`

After connecting a custom domain in Cloudflare Pages, update `SITE_URL` to the same origin and redeploy.

## Post-Deploy Checks

- Open `/` and confirm the homepage loads.
- Open `/archive/` and confirm article links work.
- Open `/rss.xml` and confirm the feed contains published posts.
- Open `/sitemap-index.xml` and confirm it links to `sitemap-0.xml`.
- View page source and confirm canonical URLs use the real domain.
