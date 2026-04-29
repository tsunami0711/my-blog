# Public-Ready Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make STACK NOTES ready for public sharing with correct SEO metadata, RSS discovery, sitemap generation, deployment notes, and automated smoke checks.

**Architecture:** Keep public-site metadata in one small config module, let `BaseLayout` render page-level SEO tags, and use official Astro integrations for RSS and sitemap output. The smoke checker validates generated artifacts instead of relying on visual/manual inspection only.

**Tech Stack:** Astro 5, TypeScript, `@astrojs/rss`, `@astrojs/sitemap`, Node.js smoke checks.

---

## File Structure

- Create `src/site.config.ts`: central site title, description, author, locale, default image path, RSS path, and `getSiteUrl()`.
- Modify `astro.config.mjs`: read `SITE_URL`, set Astro `site`, and enable `@astrojs/sitemap`.
- Modify `src/layouts/BaseLayout.astro`: render canonical, Open Graph, Twitter card, RSS autodiscovery, robots, and theme color tags.
- Create `src/pages/rss.xml.ts`: build an RSS feed from non-draft posts.
- Modify `scripts/check-site.mjs`: assert SEO tags, RSS output, sitemap output, and internal links.
- Create `docs/deployment.md`: document local verification and Vercel/Cloudflare Pages deployment with `SITE_URL`.
- Modify `package.json` and `package-lock.json`: add official Astro RSS and sitemap packages.

---

### Task 1: Site Metadata And SEO Smoke Assertions

**Files:**
- Create: `src/site.config.ts`
- Modify: `scripts/check-site.mjs`

- [ ] **Step 1: Add failing smoke assertions for public metadata**

Update `scripts/check-site.mjs` so the homepage build must contain:

```js
const requiredHomeText = ["STACK NOTES", "ARTICLES", "DEV DIGEST", "by tsunami"];
const requiredHomeMarkup = [
  '<meta name="description" content="编程、系统与工具链的技术笔记">',
  '<link rel="canonical" href="https://stack-notes.example.com/">',
  '<meta property="og:site_name" content="STACK NOTES">',
  '<meta property="og:locale" content="zh_CN">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<link rel="alternate" type="application/rss+xml"',
];

for (const markup of requiredHomeMarkup) {
  if (!home.includes(markup)) {
    throw new Error(`Missing expected homepage markup: ${markup}`);
  }
}
```

- [ ] **Step 2: Run check to verify it fails before implementation**

Run: `node scripts/check-site.mjs`

Expected: FAIL because the current build has no canonical, Open Graph, Twitter card, or RSS autodiscovery tags.

- [ ] **Step 3: Add central site config**

Create `src/site.config.ts`:

```ts
export const siteConfig = {
  name: "STACK NOTES",
  author: "tsunami",
  description: "编程、系统与工具链的技术笔记",
  locale: "zh_CN",
  language: "zh-CN",
  url: "https://stack-notes.example.com",
  rssPath: "/rss.xml",
  themeColor: "#1164e8",
  socialImage: "/og-default.png",
} as const;

export function getSiteUrl(rawUrl = siteConfig.url) {
  return rawUrl.endsWith("/") ? rawUrl.slice(0, -1) : rawUrl;
}
```

- [ ] **Step 4: Commit Task 1 if green after later SEO implementation**

Commit after Task 2 passes because Task 1 intentionally adds failing assertions.

---

### Task 2: Layout SEO Metadata

**Files:**
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/pages/archive.astro`
- Modify: `src/pages/about.astro`
- Modify: `src/layouts/PostLayout.astro`

- [ ] **Step 1: Extend `BaseLayout` props and render SEO tags**

Update `BaseLayout.astro` to import `siteConfig`, compute canonical URL from `Astro.url`, and emit description, canonical, OG, Twitter, RSS, robots, and theme-color tags.

```astro
---
import "../styles/global.css";
import { siteConfig } from "../site.config";

interface Props {
  title?: string;
  description?: string;
  type?: "website" | "article";
  image?: string;
}

const {
  title = siteConfig.name,
  description = siteConfig.description,
  type = "website",
  image = siteConfig.socialImage,
} = Astro.props;

const pageTitle = title === siteConfig.name ? title : `${title} · ${siteConfig.name}`;
const canonicalUrl = new URL(Astro.url.pathname, Astro.site ?? siteConfig.url);
const imageUrl = new URL(image, Astro.site ?? siteConfig.url);
const rssUrl = new URL(siteConfig.rssPath, Astro.site ?? siteConfig.url);
---
```

Required head tags:

```astro
<meta name="description" content={description} />
<meta name="author" content={siteConfig.author} />
<meta name="robots" content="index, follow" />
<meta name="theme-color" content={siteConfig.themeColor} />
<link rel="canonical" href={canonicalUrl} />
<link rel="alternate" type="application/rss+xml" title={`${siteConfig.name} RSS`} href={rssUrl} />
<meta property="og:title" content={pageTitle} />
<meta property="og:description" content={description} />
<meta property="og:type" content={type} />
<meta property="og:url" content={canonicalUrl} />
<meta property="og:site_name" content={siteConfig.name} />
<meta property="og:locale" content={siteConfig.locale} />
<meta property="og:image" content={imageUrl} />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={pageTitle} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={imageUrl} />
```

- [ ] **Step 2: Pass article type from post pages**

Update `PostLayout.astro` so its `BaseLayout` call includes `type="article"` and keeps the existing post title/description.

- [ ] **Step 3: Run verification for metadata**

Run: `npm run build && node scripts/check-site.mjs`

Expected: still FAIL until RSS/sitemap files exist, but SEO-specific assertions should no longer fail.

- [ ] **Step 4: Commit SEO implementation**

```bash
git add src/site.config.ts src/layouts/BaseLayout.astro src/layouts/PostLayout.astro scripts/check-site.mjs
git commit -m "feat: add public SEO metadata"
```

---

### Task 3: RSS And Sitemap

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `astro.config.mjs`
- Create: `src/pages/rss.xml.ts`
- Modify: `scripts/check-site.mjs`

- [ ] **Step 1: Install official integrations**

Run: `npm install @astrojs/rss @astrojs/sitemap`

Expected: `package.json` and `package-lock.json` include both dependencies.

- [ ] **Step 2: Configure sitemap and deploy URL**

Update `astro.config.mjs`:

```js
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://stack-notes.example.com";

export default defineConfig({
  site,
  integrations: [sitemap()],
});
```

- [ ] **Step 3: Create RSS endpoint**

Create `src/pages/rss.xml.ts`:

```ts
import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

import { isPublishedPost, sortPostsByDate, getPostUrl } from "../lib/posts";
import { siteConfig } from "../site.config";

export async function GET(context) {
  const posts = sortPostsByDate((await getCollection("posts")).filter(isPublishedPost));

  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site: context.site,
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
```

- [ ] **Step 4: Add RSS and sitemap smoke checks**

Update `scripts/check-site.mjs` to require:

```js
const requiredStaticFiles = [
  "dist/index.html",
  "dist/archive/index.html",
  "dist/about/index.html",
  "dist/rss.xml",
  "dist/sitemap-index.xml",
  "dist/sitemap-0.xml",
];
```

Also assert `dist/rss.xml` includes `STACK NOTES`, `为什么我要做 STACK NOTES`, and `/posts/building-an-astro-tech-blog/`. Assert `dist/sitemap-0.xml` includes `https://stack-notes.example.com/` and at least one `/posts/` URL.

- [ ] **Step 5: Run verification**

Run: `npm run verify`

Expected: PASS with Astro check, build, and smoke checks all successful.

- [ ] **Step 6: Commit RSS and sitemap**

```bash
git add package.json package-lock.json astro.config.mjs src/pages/rss.xml.ts scripts/check-site.mjs
git commit -m "feat: add rss and sitemap output"
```

---

### Task 4: Deployment Documentation

**Files:**
- Create: `docs/deployment.md`

- [ ] **Step 1: Create deployment guide**

Create `docs/deployment.md` with:

```md
# Deployment Guide

STACK NOTES builds to static HTML in `dist/`.

## Local verification

Run:

```bash
npm install
npm run verify
```

## Required environment variable

Set `SITE_URL` to the final public origin, for example:

```bash
SITE_URL=https://your-domain.com
```

This value is used for canonical URLs, RSS item links, and sitemap URLs.

## Vercel

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `SITE_URL=https://your-domain.com`

## Cloudflare Pages

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `SITE_URL=https://your-domain.com`

## Post-deploy checks

- Open `/`
- Open `/archive/`
- Open `/rss.xml`
- Open `/sitemap-index.xml`
- Confirm page source uses the real domain in canonical URLs.
```

- [ ] **Step 2: Run final verification**

Run: `npm run verify`

Expected: PASS.

- [ ] **Step 3: Commit deployment docs**

```bash
git add docs/deployment.md docs/superpowers/plans/2026-04-29-public-ready-site.md
git commit -m "docs: add public launch plan"
```

---

## Self-Review

- Spec coverage: SEO, RSS, sitemap, deployment preparation, and verification are covered.
- Placeholder scan: No TBD/TODO placeholders remain.
- Type consistency: `siteConfig`, `getPostUrl`, `isPublishedPost`, and `sortPostsByDate` are reused consistently with existing project helpers.
