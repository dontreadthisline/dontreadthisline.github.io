# aha room

Astro 静态博客。思想博物馆用六件实时生成的 WebGL 作品引导读者进入各领域，笔记、作品和关于页使用展馆配色，文章、代码和批注沿用暖黑配色。

## 维护入口

- 站点名称与导航见 `src/data/nav.ts`。
- 领域和书架见 `src/data/fields.ts`。新增条目自动生成路由和导航。展品按 key 配置，详见 [主题维护](docs/architecture.md)。
- 作品索引见 `src/data/works.ts`，关于页见 `src/pages/about.astro`。

## 两类内容，别混

- **作品**：`src/pages/works/<slug>/index.astro` 手写页面，不走模板。同时在
  `src/data/works.ts` 登记索引信息。
- **笔记**：往 `src/content/notes/` 丢 Markdown，frontmatter：

```yaml
---
title: 标题
date: 2026-11-21
status: 写着呢        # 写着呢 | 读完了 | 弃坑
layout: math         # math = 数学推导型（疏朗、公式优先）；code = 代码讲解型（紧凑、代码优先）
tags: [tag1, tag2]
summary: 一句话摘要
marginalia: 回头看时给自己的批注，会出现在文末（可选）
---
```

数学公式用 `$...$` / `$$...$$`（KaTeX），代码块自动 shiki 高亮。

### aha / stuck：文中批注

顿悟时刻和卡点记录，markdown 正文里直接写 HTML：

```html
<div class="aha">新状态永远只通过 ε 边参与游戏。</div>
<div class="stuck">布局组件起名 base，和 HTML 标签撞名，骨架整个消失。</div>
```

aha 和 stuck 分别用来标明顿悟和卡点。

## 常用命令

```bash
npm run dev       # 本地开发 http://localhost:4321
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建产物
```

## 部署

推送到 `main` 分支，GitHub Actions 自动构建并发布到
<https://dontreadthisline.github.io>（workflow 在 `.github/workflows/deploy.yml`）。

## 待办

- [ ] RSS（@astrojs/rss）
- [ ] sitemap
