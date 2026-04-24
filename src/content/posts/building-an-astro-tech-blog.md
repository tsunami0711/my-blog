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
