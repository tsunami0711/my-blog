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
