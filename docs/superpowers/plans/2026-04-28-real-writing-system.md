# Real Writing System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make STACK NOTES ready for real long-term writing by adding starter content, an article template, richer article navigation, optional table-of-contents support, and stronger content verification.

**Architecture:** Keep the site static-first with Astro content collections. Add small focused utilities for post sorting, post URL generation, table-of-contents extraction, and content checks so pages stay readable and reusable. Preserve the existing blue-white editorial visual system while making post pages more useful for technical reading.

**Tech Stack:** Astro 5, TypeScript, Markdown content collections, CSS custom properties, Node verification scripts.

---

## File Structure

- Modify: `src/content.config.ts`  
  Extends the post schema with optional writing-system fields: `updatedDate`, `series`, and `summaryLabel`.
- Create: `src/lib/posts.ts`  
  Centralizes post filtering, sorting, URL generation, neighboring post lookup, and category constants.
- Create: `src/lib/toc.ts`  
  Converts Astro Markdown headings into a small table-of-contents model for article pages.
- Modify: `src/pages/index.astro`  
  Uses shared post helpers instead of repeating sorting/filtering logic.
- Modify: `src/pages/archive.astro`  
  Uses shared post helpers and keeps archive behavior aligned with homepage/post routes.
- Modify: `src/pages/posts/[id].astro`  
  Computes previous/next posts and table-of-contents data before rendering `PostLayout`.
- Modify: `src/layouts/PostLayout.astro`  
  Renders optional table of contents, updated date, series metadata, and previous/next navigation.
- Modify: `src/styles/global.css`  
  Adds post-page prose refinements and responsive styles for the new reading utilities.
- Create: `docs/article-template.md`  
  Provides a copyable Markdown starter template and frontmatter guide for new posts.
- Modify: `src/content/posts/building-an-astro-tech-blog.md`  
  Replace sample-like content with a real introductory post for STACK NOTES.
- Modify: `src/content/posts/java-stream-debugging-notes.md`  
  Convert the existing sample into a near-real debugging-note style article.
- Create: `src/content/posts/ai-toolchain-field-notes.md`  
  Adds a third real starter article in the recommended `AI 工具` category.
- Modify: `scripts/check-site.mjs`  
  Makes smoke checks content-aware so checks do not depend on the old sample slugs forever.
- Modify: `package.json`  
  Keeps `npm run verify` as the single project verification command if script changes require no dependency additions.

---

### Task 1: Add Shared Post Helpers

**Files:**
- Create: `src/lib/posts.ts`
- Modify: `src/pages/index.astro`
- Modify: `src/pages/archive.astro`

- [ ] **Step 1: Create shared post helper module**

Create `src/lib/posts.ts`:

```ts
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
```

- [ ] **Step 2: Update homepage to use shared helpers**

Replace the frontmatter in `src/pages/index.astro` with:

```astro
---
import { getCollection } from "astro:content";

import ArticleCard from "../components/ArticleCard.astro";
import DigestCard from "../components/DigestCard.astro";
import FeaturedCard from "../components/FeaturedCard.astro";
import Footer from "../components/Footer.astro";
import Masthead from "../components/Masthead.astro";
import SectionDivider from "../components/SectionDivider.astro";
import BaseLayout from "../layouts/BaseLayout.astro";
import { getArticleCards, getFeaturedPost, isPublishedPost, sortPostsByDate } from "../lib/posts";

const posts = sortPostsByDate((await getCollection("posts")).filter(isPublishedPost));
const digests = (await getCollection("digests")).sort(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
);
const featured = getFeaturedPost(posts);
const articleCards = getArticleCards(posts, featured);
const issueDate = featured?.data.pubDate ?? posts[0]?.data.pubDate ?? new Date("2026-04-25");
---
```

- [ ] **Step 3: Update archive to use shared helpers**

Replace the import and post-loading section in `src/pages/archive.astro` with:

```astro
---
import { getCollection } from "astro:content";

import Footer from "../components/Footer.astro";
import SiteHeader from "../components/SiteHeader.astro";
import BaseLayout from "../layouts/BaseLayout.astro";
import { getPostUrl, isPublishedPost, sortPostsByDate } from "../lib/posts";

const posts = sortPostsByDate((await getCollection("posts")).filter(isPublishedPost));

const groupedPosts = posts.reduce(
  (groups, post) => {
    const year = String(post.data.pubDate.getFullYear());
    groups[year] ??= [];
    groups[year].push(post);
    return groups;
  },
  {} as Record<string, typeof posts>,
);
---
```

Inside the archive link markup, replace:

```astro
<a href={`/posts/${post.id}/`}>{post.data.title}</a>
```

with:

```astro
<a href={getPostUrl(post)}>{post.data.title}</a>
```

- [ ] **Step 4: Run verification**

Run:

```bash
npm run verify
```

Expected:

```text
Site smoke checks passed.
```

- [ ] **Step 5: Commit helper extraction**

Run:

```bash
git add src/lib/posts.ts src/pages/index.astro src/pages/archive.astro
git commit -m "refactor: centralize post helpers"
```

Expected: commit succeeds.

---

### Task 2: Extend Post Metadata For Real Writing

**Files:**
- Modify: `src/content.config.ts`
- Modify: `src/content/posts/building-an-astro-tech-blog.md`
- Modify: `src/content/posts/java-stream-debugging-notes.md`
- Create: `src/content/posts/ai-toolchain-field-notes.md`

- [ ] **Step 1: Extend post schema**

Replace the `posts` schema object in `src/content.config.ts` with:

```ts
const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string(),
    tags: z.array(z.string()).default([]),
    rating: z.number().min(0).max(10).optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    series: z.string().optional(),
    summaryLabel: z.string().default("NOTE"),
  }),
});
```

- [ ] **Step 2: Replace the Astro starter article with a real intro post**

Replace `src/content/posts/building-an-astro-tech-blog.md` with:

```md
---
title: "为什么我要做 STACK NOTES"
description: "这是一篇给这个博客立边界的开场笔记：我想写什么，不想写什么，以及为什么选择把它做成一个长期维护的技术刊物。"
pubDate: 2026-04-25
updatedDate: 2026-04-28
category: "编程笔记"
tags: ["Blog", "Astro", "Writing"]
rating: 9
featured: true
series: "STACK NOTES 建站记录"
summaryLabel: "START"
---

做博客很容易陷入两种极端：一种是把它做成作品集首页，只留下漂亮的入口；另一种是把它做成信息流，每天都要往里面填东西。

我想让 STACK NOTES 避开这两种状态。它首先是一个技术笔记本，其次才是一个展示页面。

## 我希望它解决的问题

我需要一个地方记录那些不适合塞进聊天记录、临时代码片段或项目 README 的东西：

- 一次调试是怎么走到结论的。
- 一个工具为什么值得继续用。
- 一个系统设计取舍后来证明是否正确。
- 一段学习材料真正改变了我的理解。

这些内容如果只存在脑子里，很快就会蒸发。如果只存在本地草稿里，又很难重新被发现。

## 为什么是静态博客

静态博客的好处不是“技术上更酷”，而是它足够轻。

我只需要创建一篇 Markdown，写 frontmatter，然后提交。没有后台，没有数据库，没有登录态，也没有一套为了管理内容而存在的额外系统。

```ts
const writingFlow = ["new markdown file", "write", "commit", "deploy"];
```

这个流程越短，我越可能真的长期写下去。

## 这个站点不追求什么

STACK NOTES 不会变成每日资讯站，也不会强行追热点。Digest 区域可以放短链接和观察，但它不应该变成压力源。

我更想保留的是一种节奏：遇到值得记录的问题，就把它整理成可以回看的文字。

## 下一步

接下来这个站点最重要的能力不是更多视觉效果，而是更好的写作体验：清晰的文章模板、舒服的文章页、可扫描的归档，以及稳定的发布检查。
```

- [ ] **Step 3: Replace the Java sample with a real debugging note**

Replace `src/content/posts/java-stream-debugging-notes.md` with:

```md
---
title: "Java Stream 调试笔记：先拆开，再优化"
description: "一次从链式调用里找出隐藏副作用的排查记录。Stream 很适合表达数据流，但调试时要愿意把它拆回普通步骤。"
pubDate: 2026-04-24
category: "调试记录"
tags: ["Java", "Debugging", "Stream"]
rating: 8.5
featured: false
summaryLabel: "DEBUG"
---

Stream 写起来很顺，但排查问题时经常会让调用链变成一条雾气很重的小路。

问题出现时，最容易做的事情是继续在链上加 `peek()`，希望日志能把真相照出来。这个办法偶尔有效，但如果链路里混着状态变化、空值兜底、异常吞掉或顺序假设，`peek()` 很快就会变成新的噪音。

## 先拆开

我现在更倾向于先把链式调用拆成几个命名明确的中间变量：

```java
List<Order> validOrders = orders.stream()
    .filter(Order::isValid)
    .toList();

Map<String, List<Order>> ordersByUser = validOrders.stream()
    .collect(Collectors.groupingBy(Order::userId));
```

这一步看起来变啰嗦了，但它让每个阶段都可以单独打印、断点和验证。

## 再确认副作用

Stream 最怕的是中间步骤看起来像转换，实际却修改了外部状态。

```java
orders.stream()
    .map(order -> {
        auditLog.add(order.id());
        return normalize(order);
    })
    .toList();
```

这种代码不是不能写，但它会让调试成本变高。我的经验是：只要开始怀疑副作用，就先把副作用移到链路外。

## 最后再合回去

等问题定位清楚以后，再决定是否把代码合回 Stream。不是所有拆开的代码都需要重新链起来。有时候保留中间变量反而更适合长期维护。

这条笔记给自己的提醒是：调试阶段不要迷恋表达式的漂亮。先让问题变得可观察，再谈优雅。
```

- [ ] **Step 4: Add a third starter post**

Create `src/content/posts/ai-toolchain-field-notes.md`:

```md
---
title: "AI 工具链观察：让模型进入真实工作流"
description: "AI 编程助手最有价值的地方不是替你打字，而是把需求、计划、验证和复盘串进同一个工作流里。"
pubDate: 2026-04-23
category: "AI 工具"
tags: ["AI", "Workflow", "Tooling"]
rating: 8
featured: false
summaryLabel: "FIELD NOTE"
---

我越来越觉得，AI 编程助手的分水岭不在“能不能生成代码”，而在“能不能进入真实工作流”。

真实工作流里有很多不漂亮的东西：旧代码、半成品想法、测试失败、临时决策、设计反复，以及你几天后已经忘掉的上下文。

## 好工具应该减少上下文损耗

如果一个工具只能回答孤立问题，它当然有用，但很难成为工作流的一部分。更好的状态是：它能读项目结构，理解已有约束，知道什么时候该先写计划，什么时候该先验证现象。

```text
idea -> plan -> change -> verify -> review -> commit
```

这条链路越完整，AI 越像协作者，而不是自动补全的放大版。

## 人仍然要负责品味

模型可以很快给出实现，但它不天然知道什么是这个项目里“刚好”的复杂度。

所以我更喜欢把 AI 放在一个有边界的位置：它负责加速探索、补齐检查、承担机械性修改；我负责判断方向、取舍范围、决定什么时候停。

## 记录比记忆可靠

工具链真正改变我的地方，是它让我更愿意把过程写下来。计划、PRD、实现步骤和验证结果都可以成为项目的一部分。

这也是 STACK NOTES 想保留的东西：不只记录最后的结论，也记录结论是怎么长出来的。
```

- [ ] **Step 5: Run verification**

Run:

```bash
npm run verify
```

Expected:

```text
Site smoke checks passed.
```

- [ ] **Step 6: Commit writing content update**

Run:

```bash
git add src/content.config.ts src/content/posts/building-an-astro-tech-blog.md src/content/posts/java-stream-debugging-notes.md src/content/posts/ai-toolchain-field-notes.md
git commit -m "feat: add real starter writing content"
```

Expected: commit succeeds.

---

### Task 3: Add Article Table Of Contents And Post Navigation

**Files:**
- Create: `src/lib/toc.ts`
- Modify: `src/pages/posts/[id].astro`
- Modify: `src/layouts/PostLayout.astro`
- Modify: `src/styles/global.css`

- [ ] **Step 1: Add table-of-contents helper**

Create `src/lib/toc.ts`:

```ts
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
```

- [ ] **Step 2: Update post route to pass reading utilities**

Replace `src/pages/posts/[id].astro` with:

```astro
---
import { getCollection, render } from "astro:content";
import PostLayout from "../../layouts/PostLayout.astro";
import { getAdjacentPosts, isPublishedPost } from "../../lib/posts";
import { getVisibleTocItems } from "../../lib/toc";

export async function getStaticPaths() {
  const posts = (await getCollection("posts")).filter(isPublishedPost);
  return posts.map((post) => ({
    params: { id: post.id },
    props: { post, posts },
  }));
}

const { post, posts } = Astro.props;
const { Content, headings } = await render(post);
const { previousPost, nextPost } = getAdjacentPosts(posts, post.id);
const tocItems = getVisibleTocItems(headings);
---

<PostLayout post={post} previousPost={previousPost} nextPost={nextPost} tocItems={tocItems}>
  <Content />
</PostLayout>
```

- [ ] **Step 3: Update PostLayout props and markup**

Replace `src/layouts/PostLayout.astro` with:

```astro
---
import type { CollectionEntry } from "astro:content";

import Footer from "../components/Footer.astro";
import SiteHeader from "../components/SiteHeader.astro";
import { getPostUrl } from "../lib/posts";
import type { TocItem } from "../lib/toc";
import BaseLayout from "./BaseLayout.astro";

interface Props {
  post: CollectionEntry<"posts">;
  previousPost?: CollectionEntry<"posts">;
  nextPost?: CollectionEntry<"posts">;
  tocItems?: TocItem[];
}

const { post, previousPost, nextPost, tocItems = [] } = Astro.props;
const date = post.data.pubDate.toLocaleDateString("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});
const updatedDate = post.data.updatedDate?.toLocaleDateString("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
});
---

<BaseLayout title={post.data.title} description={post.data.description}>
  <SiteHeader />
  <main class="content-page">
    <article class="post">
      <header class="post-header">
        <p class="meta">{post.data.summaryLabel} · {post.data.category} · {date}</p>
        <h1>{post.data.title}</h1>
        <p class="description">{post.data.description}</p>
        {
          post.data.series && (
            <p class="series">
              系列：<span>{post.data.series}</span>
            </p>
          )
        }
        {
          updatedDate && (
            <p class="updated">
              更新于 <time datetime={post.data.updatedDate?.toISOString()}>{updatedDate}</time>
            </p>
          )
        }
        {
          post.data.tags.length > 0 && (
            <ul class="tags" aria-label="文章标签">
              {post.data.tags.map((tag) => (
                <li>{tag}</li>
              ))}
            </ul>
          )
        }
        {post.data.rating !== undefined && <p class="rating">推荐度 {post.data.rating.toFixed(1)} / 10</p>}
      </header>

      {
        tocItems.length > 0 && (
          <nav class="toc" aria-label="文章目录">
            <p>目录</p>
            <ol>
              {tocItems.map((item) => (
                <li class:list={[`depth-${item.depth}`]}>
                  <a href={`#${item.slug}`}>{item.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )
      }

      <div class="prose">
        <slot />
      </div>

      <nav class="post-nav" aria-label="文章前后导航">
        {
          previousPost ? (
            <a href={getPostUrl(previousPost)} rel="prev">
              <span>上一篇</span>
              {previousPost.data.title}
            </a>
          ) : (
            <span class="empty">已经是最早的一篇</span>
          )
        }
        {
          nextPost ? (
            <a href={getPostUrl(nextPost)} rel="next">
              <span>下一篇</span>
              {nextPost.data.title}
            </a>
          ) : (
            <span class="empty">已经是最新的一篇</span>
          )
        }
      </nav>

      <a class="back-link" href="/archive/">返回文章归档</a>
    </article>
  </main>
  <Footer />
</BaseLayout>

<style>
  .post {
    padding: clamp(22px, 4vw, 42px);
    border: 1px solid var(--line);
    border-radius: calc(var(--radius) + 8px);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: var(--shadow);
  }

  .post-header {
    padding-bottom: 26px;
    border-bottom: 3px double var(--blue);
  }

  .meta {
    margin: 0;
    color: var(--blue);
    font-weight: 900;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h1 {
    margin: 14px 0 0;
    color: var(--navy);
    font-size: clamp(2.1rem, 7vw, 4.5rem);
    line-height: 1.02;
    letter-spacing: -0.06em;
    text-wrap: balance;
  }

  .description {
    max-width: 680px;
    margin: 18px 0 0;
    font-size: clamp(1.05rem, 2vw, 1.22rem);
    line-height: 1.8;
  }

  .series,
  .updated {
    margin: 14px 0 0;
    color: #344977;
    font-size: 0.94rem;
    font-weight: 800;
  }

  .series span {
    color: var(--blue-deep);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    margin: 20px 0 0;
    list-style: none;
  }

  .tags li,
  .rating {
    padding: 6px 10px;
    border: 1px solid rgba(17, 100, 232, 0.28);
    border-radius: 999px;
    background: var(--surface);
    color: var(--blue-deep);
    font-size: 0.84rem;
    font-weight: 900;
  }

  .rating {
    display: inline-block;
    margin: 16px 0 0;
  }

  .toc {
    margin-top: 28px;
    padding: 18px;
    border: 1px solid rgba(17, 100, 232, 0.2);
    border-radius: 18px;
    background: var(--surface);
  }

  .toc p {
    margin: 0 0 10px;
    color: var(--blue);
    font-size: 0.88rem;
    font-weight: 900;
    letter-spacing: 0.12em;
  }

  .toc ol {
    display: grid;
    gap: 8px;
    padding: 0;
    margin: 0;
    list-style: none;
  }

  .toc li.depth-3 {
    padding-left: 18px;
  }

  .toc a {
    font-weight: 800;
    text-decoration-thickness: 1px;
  }

  .prose {
    margin-top: 30px;
  }

  .post-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 38px;
    padding-top: 24px;
    border-top: 2px solid var(--line);
  }

  .post-nav a,
  .post-nav .empty {
    min-height: 96px;
    padding: 16px;
    border: 1px solid rgba(17, 100, 232, 0.22);
    border-radius: 16px;
    background: var(--surface);
    font-weight: 900;
    line-height: 1.45;
  }

  .post-nav span {
    display: block;
    margin-bottom: 8px;
    color: var(--muted);
    font-size: 0.8rem;
    letter-spacing: 0.1em;
  }

  .post-nav .empty {
    color: var(--muted);
  }

  .back-link {
    display: inline-flex;
    margin-top: 34px;
    font-weight: 900;
  }

  @media (max-width: 560px) {
    .post {
      padding: 18px 14px;
    }

    .post-nav {
      grid-template-columns: 1fr;
    }
  }
</style>
```

- [ ] **Step 4: Add global prose refinements**

Append this section to `src/styles/global.css`:

```css
.prose h2,
.prose h3 {
  scroll-margin-top: 24px;
}

.prose h2 {
  padding-top: 8px;
}

.prose table {
  width: 100%;
  border-collapse: collapse;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 12px;
}

.prose th,
.prose td {
  padding: 12px;
  border-bottom: 1px solid var(--line);
  text-align: left;
}

.prose th {
  background: var(--surface);
  color: var(--blue-deep);
}
```

- [ ] **Step 5: Run verification**

Run:

```bash
npm run verify
```

Expected:

```text
Site smoke checks passed.
```

- [ ] **Step 6: Commit article reading utilities**

Run:

```bash
git add src/lib/toc.ts src/pages/posts/\\[id\\].astro src/layouts/PostLayout.astro src/styles/global.css
git commit -m "feat: improve article reading flow"
```

Expected: commit succeeds.

---

### Task 4: Add Article Template Documentation

**Files:**
- Create: `docs/article-template.md`

- [ ] **Step 1: Create the article template guide**

Create `docs/article-template.md`:

````md
# STACK NOTES Article Template

Use this template when creating a new post in `src/content/posts`.

File naming convention:

```text
src/content/posts/kebab-case-post-title.md
```

Frontmatter fields:

- `title`: required article title.
- `description`: required short summary shown on cards and metadata.
- `pubDate`: required publication date in `YYYY-MM-DD`.
- `updatedDate`: optional update date in `YYYY-MM-DD`.
- `category`: required primary category.
- `tags`: optional topic tags.
- `rating`: optional personal usefulness score from 0 to 10.
- `featured`: optional homepage feature flag.
- `draft`: optional flag for hiding unfinished posts.
- `series`: optional series name.
- `summaryLabel`: optional short label shown before metadata, defaults to `NOTE`.

Recommended categories:

- `编程笔记`
- `AI 工具`
- `系统设计`
- `调试记录`
- `读书与思考`

Copyable template:

```md
---
title: "文章标题"
description: "用一到两句话说明这篇文章解决什么问题，或者记录了什么判断。"
pubDate: 2026-04-28
category: "编程笔记"
tags: ["TagOne", "TagTwo"]
rating: 8
featured: false
draft: true
summaryLabel: "NOTE"
---

开头先写这篇文章的背景。尽量说明问题从哪里来，为什么值得记录。

## 观察

写事实、现象、代码片段或上下文。

## 分析

解释你如何理解这个问题，以及中间排除了哪些可能。

## 结论

写最终判断、后续行动，或者给未来自己的提醒。
```

Publishing checklist:

- Confirm `draft: false` or remove `draft` when ready to publish.
- Keep exactly one `featured: true` post unless intentionally changing homepage lead article.
- Run `npm run verify` before committing.
````

- [ ] **Step 2: Run documentation sanity check**

Run:

```bash
rg "文章标题|draft: true|Publishing checklist" docs/article-template.md
```

Expected: the command prints the template title placeholder, draft flag, and publishing checklist line from the template document.

- [ ] **Step 3: Commit article template**

Run:

```bash
git add docs/article-template.md
git commit -m "docs: add article writing template"
```

Expected: commit succeeds.

---

### Task 5: Make Smoke Checks Content-Aware

**Files:**
- Modify: `scripts/check-site.mjs`

- [ ] **Step 1: Replace the smoke check script**

Replace `scripts/check-site.mjs` with:

```js
import { access, readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const requiredStaticFiles = [
  "dist/index.html",
  "dist/archive/index.html",
  "dist/about/index.html",
];

for (const file of requiredStaticFiles) {
  await access(file);
}

const postDirectories = await readdir("dist/posts");
const postHtmlFiles = postDirectories.map((directory) => `dist/posts/${directory}/index.html`);

if (postHtmlFiles.length < 3) {
  throw new Error(`Expected at least 3 generated posts, found ${postHtmlFiles.length}.`);
}

for (const file of postHtmlFiles) {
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

if (!archive.includes("为什么我要做 STACK NOTES")) {
  throw new Error("Archive page is missing the starter intro post.");
}

const htmlFiles = [...requiredStaticFiles, ...postHtmlFiles];
const localUrlPattern = /\b(?:href|src)="([^"]+)"/g;

function isIgnoredUrl(url) {
  return (
    url.startsWith("#") ||
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("mailto:") ||
    url.startsWith("tel:") ||
    url.startsWith("data:")
  );
}

function urlToDistPath(url, sourceFile) {
  const cleanUrl = url.split("#")[0].split("?")[0];

  if (cleanUrl === "" || cleanUrl === "/") {
    return "dist/index.html";
  }

  if (cleanUrl.startsWith("/")) {
    return cleanUrl.endsWith("/")
      ? join("dist", cleanUrl, "index.html")
      : join("dist", cleanUrl);
  }

  return cleanUrl.endsWith("/")
    ? join(dirname(sourceFile), cleanUrl, "index.html")
    : join(dirname(sourceFile), cleanUrl);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const matches = html.matchAll(localUrlPattern);

  for (const match of matches) {
    const url = match[1];

    if (isIgnoredUrl(url)) {
      continue;
    }

    const target = urlToDistPath(url, file);

    try {
      await access(target);
    } catch {
      throw new Error(`Broken internal link in ${file}: ${url} -> ${target}`);
    }
  }
}

console.log("Site smoke checks passed.");
```

- [ ] **Step 2: Run verification**

Run:

```bash
npm run verify
```

Expected:

```text
Site smoke checks passed.
```

- [ ] **Step 3: Commit smoke-check improvement**

Run:

```bash
git add scripts/check-site.mjs
git commit -m "test: make smoke checks content aware"
```

Expected: commit succeeds.

---

### Task 6: Final Milestone Verification

**Files:**
- Read: `docs/product-requirements.md`
- Read: `docs/article-template.md`
- Read: `src/content/posts/*.md`
- Read: `src/pages/posts/[id].astro`
- Read: `src/layouts/PostLayout.astro`

- [ ] **Step 1: Verify there are at least three published posts**

Run:

```bash
rg "^draft: true" src/content/posts
```

Expected: no output. If a draft appears, confirm it is intentional before finishing the milestone.

- [ ] **Step 2: Verify no old sample framing remains**

Run:

```bash
rg "示例|sample|placeholder|fictional|占位" src/content docs/article-template.md
```

Expected: no output from `src/content`. Mentions inside `docs/article-template.md` are acceptable only if they explain template placeholders.

- [ ] **Step 3: Run full verification**

Run:

```bash
npm run verify
```

Expected:

```text
Site smoke checks passed.
```

- [ ] **Step 4: Inspect git history**

Run:

```bash
git log --oneline -6
```

Expected: recent commits include:

```text
test: make smoke checks content aware
docs: add article writing template
feat: improve article reading flow
feat: add real starter writing content
refactor: centralize post helpers
```

- [ ] **Step 5: Summarize milestone completion**

Final response should state:

```text
Milestone 1 is complete: STACK NOTES now has real starter content, a reusable writing template, richer article metadata, table-of-contents support, previous/next article navigation, and content-aware verification.
```

If any verification command fails, do not claim completion. Use `superpowers:systematic-debugging` before making fixes.
