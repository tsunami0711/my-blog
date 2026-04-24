# STACK NOTES Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first version of the `STACK NOTES` personal technical blog for tsunami.

**Architecture:** Use Astro as a static content site with two content collections: original `posts` and homepage-only `digests`. The homepage uses a poster-like editorial layout; inner pages reuse the visual system in a calmer reading-first form.

**Tech Stack:** Astro, TypeScript, Markdown content collections, CSS custom properties, static build verification through `astro build` and a small Node smoke-check script.

---

## File Structure

Create the following project structure inside `/Users/macbook/gitRepos/my-blog`:

- `package.json`: npm scripts and Astro dependencies.
- `astro.config.mjs`: Astro site configuration.
- `tsconfig.json`: strict TypeScript settings extending Astro defaults.
- `src/content.config.ts`: Astro content collections for `posts` and `digests`.
- `src/content/posts/*.md`: sample original articles.
- `src/content/digests/*.md`: sample digest cards.
- `src/layouts/BaseLayout.astro`: global HTML shell and metadata.
- `src/layouts/PostLayout.astro`: readable article layout for Markdown posts.
- `src/components/Masthead.astro`: homepage publication masthead.
- `src/components/SectionDivider.astro`: blue rule divider with diamond marks.
- `src/components/FeaturedCard.astro`: wide featured article card.
- `src/components/ArticleCard.astro`: original article preview card.
- `src/components/DigestCard.astro`: compact digest card.
- `src/components/SiteHeader.astro`: compact navigation for inner pages.
- `src/components/Footer.astro`: footer navigation and identity line.
- `src/pages/index.astro`: poster-like homepage.
- `src/pages/archive.astro`: article archive/index.
- `src/pages/about.astro`: about page for tsunami and STACK NOTES.
- `src/pages/posts/[id].astro`: dynamic article route. Content files stay flat, so `id` is always one URL segment.
- `src/styles/global.css`: visual system, responsive layout, Markdown styling.
- `scripts/check-site.mjs`: post-build smoke check for required output files and links.

Keep `.superpowers/` ignored in `.gitignore`.

---

### Task 1: Scaffold Astro Project Baseline

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `src/pages/index.astro`

- [ ] **Step 1: Create the minimal package and Astro config**

Create `package.json`:

```json
{
  "name": "stack-notes",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",
    "verify": "npm run build && node scripts/check-site.mjs"
  },
  "dependencies": {
    "@astrojs/check": "^0.9.4",
    "astro": "^5.7.5",
    "typescript": "^5.8.3"
  },
  "devDependencies": {}
}
```

Create `astro.config.mjs`:

```js
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.com",
});
```

Create `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": "."
  }
}
```

Create `src/env.d.ts`:

```ts
/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />
```

Create `src/pages/index.astro`:

```astro
---
---

<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>STACK NOTES</title>
  </head>
  <body>
    <main>
      <h1>STACK NOTES</h1>
      <p>by tsunami</p>
    </main>
  </body>
</html>
```

- [ ] **Step 2: Install dependencies**

Run:

```bash
npm install
```

Expected: `package-lock.json` is created and npm reports packages installed. If network access fails in the sandbox, rerun with escalated permissions.

- [ ] **Step 3: Verify the minimal site builds**

Run:

```bash
npm run build
```

Expected: Astro builds `dist/index.html` successfully.

- [ ] **Step 4: Commit the baseline**

Run:

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/env.d.ts src/pages/index.astro
git commit -m "chore: scaffold astro blog"
```

Expected: Commit succeeds on branch `codex/stack-notes-blog`.

---

### Task 2: Add Content Collections And Sample Content

**Files:**
- Create: `src/content.config.ts`
- Create: `src/content/posts/building-an-astro-tech-blog.md`
- Create: `src/content/posts/java-stream-debugging-notes.md`
- Create: `src/content/digests/ai-toolchain-observations.md`
- Create: `src/content/digests/terminal-productivity-tools.md`
- Create: `src/content/digests/database-index-review.md`

- [ ] **Step 1: Create the content collection schema**

Create `src/content.config.ts`:

```ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    rating: z.number().min(0).max(10).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const digests = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/digests" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    source: z.string().optional(),
    url: z.string().url().optional(),
    rating: z.number().min(0).max(10).optional(),
  }),
});

export const collections = { posts, digests };
```

- [ ] **Step 2: Create sample post content**

Create `src/content/posts/building-an-astro-tech-blog.md`:

```md
---
title: "从零搭建一个可长期维护的 Astro 技术博客"
description: "记录项目结构、内容集合、Markdown 写作流、归档页与部署方式。重点不是炫技，而是让博客真的能长期写下去。"
pubDate: 2026-04-25
category: "Astro"
tags: ["Astro", "Blog", "Frontend"]
rating: 9
featured: true
---

技术博客最容易失败的地方，不是页面不够漂亮，而是写作路径太重。

这个博客的目标很简单：打开编辑器，创建一篇 Markdown，写完以后能自然出现在首页、归档页和文章详情页里。

## 内容结构

Astro 的 content collections 适合这类场景。文章元信息放在 frontmatter，正文保持 Markdown 的可读性。

```ts
const post = {
  title: "从零搭建一个可长期维护的 Astro 技术博客",
  category: "Astro",
  featured: true,
};
```

## 可维护性

首页可以有强烈的刊物感，但文章页必须克制。读者点进文章以后，应该感受到的是清楚的标题、舒服的行宽、可靠的代码块，以及不会抢戏的导航。
```

Create `src/content/posts/java-stream-debugging-notes.md`:

```md
---
title: "Java Stream 调试笔记"
description: "一次从链式调用里找出隐藏副作用的排查记录。"
pubDate: 2026-04-24
category: "Java"
tags: ["Java", "Debugging"]
rating: 8.5
featured: false
---

Stream 写起来很顺，但排查问题时经常会让调用链变成一条雾气很重的小路。

## 先拆开，再优化

当链式调用里混入状态变化、外部服务调用或复杂过滤条件时，先把步骤拆出来，比继续添加日志更有效。

```java
List<String> names = users.stream()
    .filter(User::isActive)
    .map(User::getName)
    .toList();
```

调试不是为了否定 Stream，而是为了确认每一步的边界。
```

- [ ] **Step 3: Create sample digest content**

Create `src/content/digests/ai-toolchain-observations.md`:

```md
---
title: "代码生成工具链观察"
description: "上下文、评测和人机协作，比单次生成质量更关键。"
pubDate: 2026-04-25
category: "AI / ML"
source: "stack-notes"
rating: 8
---
```

Create `src/content/digests/terminal-productivity-tools.md`:

```md
---
title: "终端效率小工具"
description: "几个让日常开发少一点摩擦的小配置和命令别名。"
pubDate: 2026-04-24
category: "DEV TOOLS"
source: "stack-notes"
rating: 7.5
---
```

Create `src/content/digests/database-index-review.md`:

```md
---
title: "数据库索引复盘"
description: "一次慢查询优化中，真正有效的不是“加索引”这四个字。"
pubDate: 2026-04-23
category: "SYSTEMS"
source: "stack-notes"
rating: 8.5
---
```

- [ ] **Step 4: Verify collection schemas**

Run:

```bash
npm run build
```

Expected: Build succeeds and Astro accepts both `posts` and `digests` collections.

- [ ] **Step 5: Commit content collections**

Run:

```bash
git add src/content.config.ts src/content/posts src/content/digests
git commit -m "feat: add blog content collections"
```

Expected: Commit succeeds.

---

### Task 3: Build Layout Shell And Global Visual System

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/SiteHeader.astro`
- Create: `src/components/Footer.astro`
- Create: `src/styles/global.css`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Add global CSS variables and base styles**

Create `src/styles/global.css`:

```css
:root {
  --blue: #1164e8;
  --blue-deep: #082b8f;
  --navy: #061c57;
  --ink: #17284f;
  --muted: #6f85b3;
  --line: #cfe2ff;
  --surface: #edf6ff;
  --paper: #ffffff;
  --shadow: 0 10px 26px rgba(17, 100, 232, 0.13);
  --radius: 14px;
  color-scheme: light;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background:
    linear-gradient(180deg, rgba(237, 246, 255, 0.9), rgba(255, 255, 255, 0.92) 320px),
    var(--paper);
  color: var(--ink);
  font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

a:hover {
  color: var(--blue);
}

.page-shell {
  width: min(100% - 32px, 1120px);
  margin: 0 auto;
}

.journal-frame {
  margin: 18px auto 28px;
  padding: clamp(18px, 3vw, 34px);
  border-top: 7px double var(--blue);
  border-bottom: 7px double var(--blue);
  background: rgba(255, 255, 255, 0.94);
}

.content-page {
  width: min(100% - 32px, 860px);
  margin: 0 auto;
  padding: 28px 0 56px;
}

.meta {
  color: var(--muted);
  font-size: 0.88rem;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.prose {
  font-size: 1.05rem;
  line-height: 1.9;
}

.prose h2 {
  margin-top: 2.2em;
  color: var(--navy);
}

.prose pre {
  overflow-x: auto;
  padding: 18px;
  border-radius: 12px;
  background: #071a42;
  color: #e8f1ff;
}

.prose code {
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
}

.prose :not(pre) > code {
  padding: 0.12em 0.35em;
  border-radius: 6px;
  background: var(--surface);
  color: var(--blue-deep);
}

@media (max-width: 820px) {
  .card-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .page-shell,
  .content-page {
    width: min(100% - 22px, 1120px);
  }

  .journal-frame {
    margin-top: 10px;
    padding: 16px 12px;
  }

  .card-grid {
    grid-template-columns: 1fr;
  }
}
```

- [ ] **Step 2: Add shared base layout**

Create `src/layouts/BaseLayout.astro`:

```astro
---
import "../styles/global.css";

interface Props {
  title?: string;
  description?: string;
}

const {
  title = "STACK NOTES",
  description = "编程、系统与工具链的技术笔记",
} = Astro.props;
const pageTitle = title === "STACK NOTES" ? title : `${title} · STACK NOTES`;
---

<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
  </head>
  <body>
    <slot />
  </body>
</html>
```

- [ ] **Step 3: Add compact header and footer components**

Create `src/components/SiteHeader.astro`:

```astro
---
---

<header class="site-header">
  <a class="brand" href="/">STACK NOTES</a>
  <nav aria-label="主导航">
    <a href="/">首页</a>
    <a href="/archive/">文章归档</a>
    <a href="/about/">关于 tsunami</a>
  </nav>
</header>

<style>
  .site-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    width: min(100% - 32px, 1120px);
    margin: 18px auto 0;
    padding: 14px 0;
    border-bottom: 2px solid var(--blue);
    color: var(--blue-deep);
    font-weight: 900;
  }

  .brand {
    font-family: Georgia, "Times New Roman", serif;
    letter-spacing: 0.08em;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    font-size: 0.92rem;
  }

  @media (max-width: 560px) {
    .site-header {
      align-items: flex-start;
      flex-direction: column;
      width: min(100% - 22px, 1120px);
    }
  }
</style>
```

Create `src/components/Footer.astro`:

```astro
---
---

<footer class="site-footer">
  <div class="rule"></div>
  <p><a href="/">STACK NOTES</a> · by tsunami · 编程、系统与工具链的技术笔记</p>
</footer>

<style>
  .site-footer {
    width: min(100% - 32px, 1120px);
    margin: 32px auto 18px;
    text-align: center;
    color: var(--muted);
    font-size: 0.9rem;
    font-style: italic;
  }

  .rule {
    height: 6px;
    border-top: 3px solid var(--blue);
    border-bottom: 3px solid var(--blue);
    margin-bottom: 12px;
  }
</style>
```

- [ ] **Step 4: Update the homepage to use the base layout**

Replace `src/pages/index.astro` with:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
---

<BaseLayout>
  <main class="page-shell journal-frame">
    <h1>STACK NOTES</h1>
    <p>by tsunami · 编程、系统与工具链的技术笔记</p>
  </main>
</BaseLayout>
```

- [ ] **Step 5: Verify shared layout builds**

Run:

```bash
npm run build
```

Expected: Build succeeds and `dist/index.html` includes the `STACK NOTES` title.

- [ ] **Step 6: Commit layout shell**

Run:

```bash
git add src/layouts/BaseLayout.astro src/components/SiteHeader.astro src/components/Footer.astro src/styles/global.css src/pages/index.astro
git commit -m "feat: add blog layout shell"
```

Expected: Commit succeeds.

---

### Task 4: Implement Homepage Editorial Components

**Files:**
- Create: `src/components/Masthead.astro`
- Create: `src/components/SectionDivider.astro`
- Create: `src/components/FeaturedCard.astro`
- Create: `src/components/ArticleCard.astro`
- Create: `src/components/DigestCard.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: Create masthead and section divider**

Create `src/components/Masthead.astro`:

```astro
---
const today = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());
---

<section class="masthead">
  <h1>STACK NOTES</h1>
  <p class="signature">by tsunami</p>
  <p class="meta">{today} · 编程、系统与工具链的技术笔记</p>
  <span class="diamond" aria-hidden="true"></span>
</section>

<style>
  .masthead {
    position: relative;
    padding: 6px 0 22px;
    border-bottom: 1px solid var(--line);
    text-align: center;
  }

  h1 {
    margin: 0;
    color: var(--blue-deep);
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(4rem, 11vw, 7.8rem);
    font-weight: 900;
    letter-spacing: 0.035em;
    line-height: 0.88;
  }

  .signature {
    margin: 12px 0 0;
    color: var(--blue);
    font-size: clamp(1rem, 2vw, 1.18rem);
    font-weight: 900;
    letter-spacing: 0.18em;
  }

  .meta {
    margin: 8px 0 0;
  }

  .diamond {
    position: absolute;
    left: 50%;
    bottom: -6px;
    width: 11px;
    height: 11px;
    background: var(--blue);
    transform: translateX(-50%) rotate(45deg);
  }
</style>
```

Create `src/components/SectionDivider.astro`:

```astro
---
interface Props {
  label: string;
}

const { label } = Astro.props;
---

<div class="section-divider" aria-label={label}>
  <span class="line"></span>
  <span class="diamond" aria-hidden="true"></span>
  <h2>{label}</h2>
  <span class="diamond" aria-hidden="true"></span>
  <span class="line"></span>
</div>

<style>
  .section-divider {
    display: flex;
    align-items: center;
    gap: 14px;
    margin: 34px 0 16px;
    color: var(--blue);
  }

  .line {
    height: 2px;
    flex: 1;
    background: var(--blue);
  }

  .diamond {
    width: 9px;
    height: 9px;
    background: var(--blue);
    transform: rotate(45deg);
  }

  h2 {
    margin: 0;
    font-size: clamp(1.35rem, 3vw, 1.8rem);
    font-weight: 900;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }
</style>
```

- [ ] **Step 2: Create card components**

Create `src/components/FeaturedCard.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";

interface Props {
  post: CollectionEntry<"posts">;
}

const { post } = Astro.props;
const href = `/posts/${post.id}/`;
---

<article class="featured">
  <p class="eyebrow">FEATURED · ARTICLE · {post.data.rating?.toFixed(1) ?? "8.0"}</p>
  <h2><a href={href}>{post.data.title}</a></h2>
  <p class="description">{post.data.description}</p>
  <p class="meta">原创文章 · {post.data.category} · {post.data.pubDate.toLocaleDateString("en", { month: "short", day: "numeric" })}</p>
</article>

<style>
  .featured {
    margin-top: 30px;
    padding: clamp(20px, 4vw, 32px) clamp(20px, 6vw, 52px);
    border: 1.5px solid #91c0ff;
    border-radius: var(--radius);
    background: var(--surface);
    box-shadow: var(--shadow);
    text-align: center;
  }

  .eyebrow {
    margin: 0;
    color: var(--blue);
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.18em;
  }

  h2 {
    margin: 14px auto 0;
    max-width: 760px;
    color: var(--navy);
    font-size: clamp(1.75rem, 4vw, 2.55rem);
    line-height: 1.18;
  }

  .description {
    max-width: 720px;
    margin: 16px auto 10px;
    color: #253d72;
    font-size: 1rem;
    line-height: 1.75;
  }
</style>
```

Create `src/components/ArticleCard.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";

interface Props {
  post: CollectionEntry<"posts">;
}

const { post } = Astro.props;
---

<article class="card">
  <h3><a href={`/posts/${post.id}/`}>{post.data.title}</a></h3>
  <p>{post.data.description}</p>
  <div class="card-meta">
    <span>{post.data.category}</span>
    <span>{post.data.pubDate.toLocaleDateString("en", { month: "short", day: "numeric" })}</span>
    {post.data.rating !== undefined && <span>★ {post.data.rating.toFixed(1)}</span>}
  </div>
</article>

<style>
  .card {
    min-height: 148px;
    padding: 16px;
    border-left: 4px solid var(--blue);
    border-radius: 12px;
    background: var(--paper);
    box-shadow: var(--shadow);
  }

  h3 {
    margin: 0;
    color: var(--navy);
    font-size: 1.04rem;
    line-height: 1.35;
  }

  p {
    margin: 10px 0 14px;
    color: #344977;
    font-size: 0.9rem;
    line-height: 1.65;
  }

  .card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    color: var(--muted);
    font-size: 0.78rem;
    font-style: italic;
  }
</style>
```

Create `src/components/DigestCard.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";

interface Props {
  digest: CollectionEntry<"digests">;
}

const { digest } = Astro.props;
const content = (
  <>
    <p class="category">{digest.data.category}</p>
    <h3>{digest.data.title}</h3>
    <p class="description">{digest.data.description}</p>
    <div class="card-meta">
      {digest.data.source && <span>{digest.data.source}</span>}
      {digest.data.rating !== undefined && <span>★ {digest.data.rating.toFixed(1)}</span>}
    </div>
  </>
);
---

<article class="card">
  {digest.data.url ? <a href={digest.data.url} target="_blank" rel="noreferrer">{content}</a> : content}
</article>

<style>
  .card {
    min-height: 150px;
    padding: 16px;
    border-left: 4px solid var(--blue);
    border-radius: 12px;
    background: var(--paper);
    box-shadow: var(--shadow);
  }

  a {
    display: block;
  }

  .category {
    margin: 0;
    color: var(--blue);
    font-size: 0.78rem;
    font-weight: 900;
    letter-spacing: 0.1em;
  }

  h3 {
    margin: 8px 0 0;
    color: var(--navy);
    font-size: 1.02rem;
    line-height: 1.35;
  }

  .description {
    margin: 10px 0 14px;
    color: #344977;
    font-size: 0.9rem;
    line-height: 1.65;
  }

  .card-meta {
    display: flex;
    gap: 8px;
    color: var(--muted);
    font-size: 0.78rem;
    font-style: italic;
  }
</style>
```

- [ ] **Step 3: Compose the homepage**

Replace `src/pages/index.astro` with:

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import ArticleCard from "../components/ArticleCard.astro";
import DigestCard from "../components/DigestCard.astro";
import FeaturedCard from "../components/FeaturedCard.astro";
import Footer from "../components/Footer.astro";
import Masthead from "../components/Masthead.astro";
import SectionDivider from "../components/SectionDivider.astro";

const posts = (await getCollection("posts"))
  .filter((post) => !post.data.draft)
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

const digests = (await getCollection("digests"))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

const featured = posts.find((post) => post.data.featured) ?? posts[0];
const articleCards = posts.filter((post) => post.id !== featured.id).slice(0, 6);
---

<BaseLayout>
  <main class="page-shell journal-frame">
    <Masthead />
    {featured && <FeaturedCard post={featured} />}

    <SectionDivider label="ARTICLES" />
    <div class="card-grid">
      {articleCards.map((post) => <ArticleCard post={post} />)}
    </div>

    <SectionDivider label="DEV DIGEST" />
    <div class="card-grid">
      {digests.slice(0, 6).map((digest) => <DigestCard digest={digest} />)}
    </div>
  </main>
  <Footer />
</BaseLayout>
```

- [ ] **Step 4: Verify homepage build**

Run:

```bash
npm run build
```

Expected: Build succeeds and generated homepage contains `STACK NOTES`, `ARTICLES`, and `DEV DIGEST`.

- [ ] **Step 5: Commit homepage components**

Run:

```bash
git add src/components/Masthead.astro src/components/SectionDivider.astro src/components/FeaturedCard.astro src/components/ArticleCard.astro src/components/DigestCard.astro src/pages/index.astro
git commit -m "feat: build editorial homepage"
```

Expected: Commit succeeds.

---

### Task 5: Implement Post Detail Pages

**Files:**
- Create: `src/layouts/PostLayout.astro`
- Create: `src/pages/posts/[id].astro`

- [ ] **Step 1: Create post layout**

Create `src/layouts/PostLayout.astro`:

```astro
---
import type { CollectionEntry } from "astro:content";
import BaseLayout from "./BaseLayout.astro";
import Footer from "../components/Footer.astro";
import SiteHeader from "../components/SiteHeader.astro";

interface Props {
  post: CollectionEntry<"posts">;
}

const { post } = Astro.props;
---

<BaseLayout title={post.data.title} description={post.data.description}>
  <SiteHeader />
  <main class="content-page">
    <article>
      <header class="post-hero">
        <p class="eyebrow">{post.data.category} · {post.data.pubDate.toLocaleDateString("zh-CN")}</p>
        <h1>{post.data.title}</h1>
        <p class="description">{post.data.description}</p>
        <div class="tag-row">
          {post.data.tags.map((tag) => <span>{tag}</span>)}
          {post.data.rating !== undefined && <span>★ {post.data.rating.toFixed(1)}</span>}
        </div>
      </header>
      <div class="prose">
        <slot />
      </div>
    </article>
    <p class="back-link"><a href="/archive/">← 返回文章归档</a></p>
  </main>
  <Footer />
</BaseLayout>

<style>
  .post-hero {
    padding: 24px 0 22px;
    border-bottom: 2px solid var(--blue);
  }

  .eyebrow {
    margin: 0;
    color: var(--blue);
    font-weight: 900;
    letter-spacing: 0.08em;
  }

  h1 {
    margin: 14px 0 0;
    color: var(--navy);
    font-size: clamp(2rem, 6vw, 3.6rem);
    line-height: 1.12;
  }

  .description {
    margin: 16px 0 0;
    color: #344977;
    font-size: 1.1rem;
    line-height: 1.75;
  }

  .tag-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 18px;
  }

  .tag-row span {
    padding: 5px 10px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: var(--surface);
    color: var(--blue-deep);
    font-size: 0.85rem;
    font-weight: 800;
  }

  .back-link {
    margin-top: 36px;
    color: var(--blue);
    font-weight: 900;
  }
</style>
```

- [ ] **Step 2: Create dynamic post route**

Create `src/pages/posts/[id].astro`:

```astro
---
import { getCollection, render } from "astro:content";
import PostLayout from "../../layouts/PostLayout.astro";

export async function getStaticPaths() {
  const posts = await getCollection("posts", ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}

const { post } = Astro.props;
const { Content } = await render(post);
---

<PostLayout post={post}>
  <Content />
</PostLayout>
```

- [ ] **Step 3: Verify post routes**

Run:

```bash
npm run build
```

Expected: Build succeeds and `dist/posts/building-an-astro-tech-blog/index.html` exists.

- [ ] **Step 4: Commit post pages**

Run:

```bash
git add src/layouts/PostLayout.astro src/pages/posts
git commit -m "feat: add post detail pages"
```

Expected: Commit succeeds.

---

### Task 6: Implement Archive And About Pages

**Files:**
- Create: `src/pages/archive.astro`
- Create: `src/pages/about.astro`

- [ ] **Step 1: Create archive page**

Create `src/pages/archive.astro`:

```astro
---
import { getCollection } from "astro:content";
import BaseLayout from "../layouts/BaseLayout.astro";
import Footer from "../components/Footer.astro";
import SiteHeader from "../components/SiteHeader.astro";

const posts = (await getCollection("posts"))
  .filter((post) => !post.data.draft)
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
---

<BaseLayout title="文章归档" description="STACK NOTES 的原创技术文章归档">
  <SiteHeader />
  <main class="content-page archive">
    <header class="archive-hero">
      <p class="eyebrow">ARCHIVE</p>
      <h1>文章归档</h1>
      <p>按时间整理 tsunami 的编程、系统与工具链技术笔记。</p>
    </header>
    <section class="archive-list">
      {posts.map((post) => (
        <article>
          <time datetime={post.data.pubDate.toISOString()}>{post.data.pubDate.toLocaleDateString("zh-CN")}</time>
          <div>
            <h2><a href={`/posts/${post.id}/`}>{post.data.title}</a></h2>
            <p>{post.data.description}</p>
            <span>{post.data.category}</span>
          </div>
        </article>
      ))}
    </section>
  </main>
  <Footer />
</BaseLayout>

<style>
  .archive-hero {
    padding-bottom: 20px;
    border-bottom: 2px solid var(--blue);
  }

  .eyebrow {
    margin: 0;
    color: var(--blue);
    font-weight: 900;
    letter-spacing: 0.14em;
  }

  h1 {
    margin: 10px 0;
    color: var(--navy);
    font-size: clamp(2.4rem, 7vw, 4.4rem);
    line-height: 1;
  }

  .archive-hero p {
    color: #344977;
    line-height: 1.7;
  }

  .archive-list {
    display: grid;
    gap: 16px;
    margin-top: 24px;
  }

  article {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 18px;
    padding: 18px;
    border-left: 4px solid var(--blue);
    border-radius: 12px;
    background: var(--paper);
    box-shadow: var(--shadow);
  }

  time,
  span {
    color: var(--muted);
    font-size: 0.86rem;
    font-style: italic;
  }

  h2 {
    margin: 0;
    color: var(--navy);
  }

  article p {
    margin: 8px 0 10px;
    color: #344977;
    line-height: 1.65;
  }

  @media (max-width: 560px) {
    article {
      grid-template-columns: 1fr;
    }
  }
</style>
```

- [ ] **Step 2: Create about page**

Create `src/pages/about.astro`:

```astro
---
import BaseLayout from "../layouts/BaseLayout.astro";
import Footer from "../components/Footer.astro";
import SiteHeader from "../components/SiteHeader.astro";
---

<BaseLayout title="关于 tsunami" description="关于 tsunami 和 STACK NOTES">
  <SiteHeader />
  <main class="content-page about">
    <header>
      <p class="eyebrow">ABOUT</p>
      <h1>关于 tsunami</h1>
      <p class="lead">STACK NOTES 是 tsunami 的个人技术笔记刊物，记录编程、系统、工具链、项目复盘和持续学习。</p>
    </header>

    <section>
      <h2>写什么</h2>
      <p>这里会放原创技术文章，也会在首页保留少量 Dev Digest，用来收集近期值得记录的工具、问题和观察。</p>
    </section>

    <section>
      <h2>为什么是 STACK NOTES</h2>
      <p>名字强调堆叠起来的知识、工程经验和调试现场。它不是一份必须每日更新的日报，而是一份可以长期维护的个人技术索引。</p>
    </section>

    <section>
      <h2>链接</h2>
      <p>后续可以在这里放 GitHub、邮箱或社交主页。首版先保留为简洁的个人介绍。</p>
    </section>
  </main>
  <Footer />
</BaseLayout>

<style>
  header {
    padding-bottom: 20px;
    border-bottom: 2px solid var(--blue);
  }

  .eyebrow {
    margin: 0;
    color: var(--blue);
    font-weight: 900;
    letter-spacing: 0.14em;
  }

  h1 {
    margin: 10px 0;
    color: var(--navy);
    font-size: clamp(2.4rem, 7vw, 4.4rem);
    line-height: 1;
  }

  .lead {
    color: #344977;
    font-size: 1.1rem;
    line-height: 1.8;
  }

  section {
    margin-top: 28px;
    padding: 20px;
    border-left: 4px solid var(--blue);
    border-radius: 12px;
    background: var(--paper);
    box-shadow: var(--shadow);
  }

  h2 {
    margin: 0 0 10px;
    color: var(--navy);
  }

  section p {
    margin: 0;
    color: #344977;
    line-height: 1.8;
  }
</style>
```

- [ ] **Step 3: Verify static pages**

Run:

```bash
npm run build
```

Expected: Build succeeds and `dist/archive/index.html` plus `dist/about/index.html` exist.

- [ ] **Step 4: Commit static pages**

Run:

```bash
git add src/pages/archive.astro src/pages/about.astro
git commit -m "feat: add archive and about pages"
```

Expected: Commit succeeds.

---

### Task 7: Add Build Smoke Checks

**Files:**
- Create: `scripts/check-site.mjs`
- Modify: `package.json`

- [ ] **Step 1: Create smoke-check script**

Create `scripts/check-site.mjs`:

```js
import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "dist/index.html",
  "dist/archive/index.html",
  "dist/about/index.html",
  "dist/posts/building-an-astro-tech-blog/index.html",
  "dist/posts/java-stream-debugging-notes/index.html",
];

for (const file of requiredFiles) {
  await access(file);
}

const home = await readFile("dist/index.html", "utf8");
const requiredHomeText = ["STACK NOTES", "ARTICLES", "DEV DIGEST", "by tsunami"];

for (const text of requiredHomeText) {
  if (!home.includes(text)) {
    throw new Error(`Missing expected homepage text: ${text}`);
  }
}

const archive = await readFile("dist/archive/index.html", "utf8");

if (!archive.includes("文章归档")) {
  throw new Error("Archive page is missing its Chinese heading.");
}

console.log("Site smoke checks passed.");
```

- [ ] **Step 2: Confirm `verify` script exists**

Open `package.json` and ensure scripts include:

```json
"verify": "npm run build && node scripts/check-site.mjs"
```

- [ ] **Step 3: Run verification**

Run:

```bash
npm run verify
```

Expected: Astro build succeeds, then terminal prints `Site smoke checks passed.`

- [ ] **Step 4: Commit smoke checks**

Run:

```bash
git add scripts/check-site.mjs package.json
git commit -m "test: add static site smoke checks"
```

Expected: Commit succeeds.

---

### Task 8: Final Responsive And Visual QA

**Files:**
- Modify: `src/styles/global.css` if responsive issues are found.
- Modify: component styles only if the browser reveals spacing or overflow issues.

- [ ] **Step 1: Run full verification**

Run:

```bash
npm run check
npm run verify
```

Expected: `astro check` passes, `astro build` passes, and smoke checks pass.

- [ ] **Step 2: Start local dev server**

Run:

```bash
npm run dev
```

Expected: Astro prints a local URL such as `http://localhost:4321/`.

- [ ] **Step 3: Inspect pages in the in-app browser**

Open:

```text
http://localhost:4321/
http://localhost:4321/archive/
http://localhost:4321/about/
http://localhost:4321/posts/building-an-astro-tech-blog/
```

Expected:

- Homepage visually resembles the approved V2 mockup.
- Article page is calmer and readable.
- Archive page scans cleanly.
- About page uses the same blue editorial system.

- [ ] **Step 4: Check mobile behavior**

Use browser responsive sizing or narrow the viewport.

Expected:

- Homepage cards become one column on narrow screens.
- Masthead remains prominent without horizontal overflow.
- Article body has comfortable line length.

- [ ] **Step 5: Commit any QA adjustments**

If visual QA required edits, run:

```bash
git add src/styles/global.css src/components src/pages
git commit -m "polish: refine responsive blog layout"
```

Expected: Commit succeeds if changes were made. If no changes were needed, skip this commit.

---

## Self-Review

Spec coverage:

- Homepage masthead, featured card, articles, and Dev Digest are covered in Tasks 4 and 8.
- Article detail pages are covered in Task 5.
- Archive and about pages are covered in Task 6.
- Content collections and sample content are covered in Task 2.
- Visual system and responsive behavior are covered in Tasks 3 and 8.
- Verification is covered in Tasks 1, 2, 3, 4, 5, 6, 7, and 8.

Type consistency:

- `posts` and `digests` collection names match all component imports and `getCollection` calls.
- `rating`, `category`, `pubDate`, `featured`, `draft`, and `tags` fields match the content schema and component usage.
- Dynamic post URLs consistently use `/posts/${post.id}/`.

Scope:

- Search, comments, newsletter, backend, authentication, dark mode, and automated external fetching remain outside this MVP.
