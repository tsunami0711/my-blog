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
