# workbench — 个人博客

一个程序员的作品架与流水账。Astro 手搭，无前端框架；主题化的视觉层 + 首页星夜粒子（唯一 JS）。

## 结构

```
src/
├── themes/               # 主题层：形状即风格，换主题=换物种
│   ├── current.ts        # 当前主题转发层（SVG 资产，换主题改这一行）
│   ├── current.css       # 当前主题转发层（CSS 三件套，换主题改这三行）
│   ├── terminal/         # ★当前主题（终端会话·gruvbox 质感）六件套：
│   ├── journal/          # 个人学报（暖白纸·学术深红·斜体旁注）
│   └── sketch/           # 手绘墨蓝手账（本站初始主题）
│       ├── tokens.css     #   色板/字体/圆角（想换气质先改这里）
│       ├── elements.css   #   全局元素：导航/徽章/便签/卡片/各组件视觉
│       ├── prose.css      #   正文排版（.prose / .prose-plain）
│       ├── emblems.ts     #   领域徽记 SVG 资产（terminal = 像素点阵）
│       ├── icons.ts       #   导航图标/装饰笔画/徽图 SVG 资产
│       └── favicon.svg    #   站点图标（Base.astro 动态引入）
├── layouts/
│   ├── base.astro        # 刊头骨架 + 主题引入（换主题改 current 两文件 + favicon）
│   └── note.astro        # 笔记正文骨架（排版在主题 prose.css）
├── components/           # 语义组件：只管结构布局，视觉在主题
│   └── StarNight.astro   # 首页星夜粒子（颜色读主题 token，跨主题变色）
├── data/                 # works / fields / ahas / nav（内容扩展改这里）
├── pages/
│   ├── index.astro       # 首页：最新作品 + 最近笔记
│   ├── about.astro       # 自介 + now 页
│   ├── [field].astro     # 领域落地页（数据驱动自动生成）
│   ├── works/            # 作品索引（卡片可外链，如 tinyautograd 的项目页）
│   │   └── <slug>/       # 需要站内作品页时，每个作品手写一个目录
│   └── notes/            # 笔记索引 + [slug] 详情
└── content/
    └── notes/            # 笔记 Markdown
```

主题与内容的分层详见 `docs/architecture.md`（页面-模块分解 + 主题契约 + 施工记录）。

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
marginalia: 回头看时给自己的批注，会以手写便签出现在文末（可选）
---
```

数学公式用 `$...$` / `$$...$$`（KaTeX），代码块自动 shiki 高亮。

### aha / stuck：文中手写便签

顿悟时刻和卡点记录，markdown 正文里直接写 HTML：

```html
<div class="aha">新状态永远只通过 ε 边参与游戏。</div>
<div class="stuck">布局组件起名 base，和 HTML 标签撞名，骨架整个消失。</div>
```

aha 渲染成米黄手写便签，stuck 渲染成暖赭色卡点标注 —— 这两类内容是 LLM
给不了的增量：只写下你真实的顿悟和真实的卡点。

## 常用命令

```bash
npm run dev       # 本地开发 http://localhost:4321
npm run build     # 构建到 dist/
npm run preview   # 本地预览构建产物
```

## 部署

推送到 `main` 分支，GitHub Actions 自动构建并发布到
<https://dontreadthisline.github.io>（workflow 在 `.github/workflows/deploy.yml`）。

## 还没换的占位
- `src/layouts/base.astro` 的 `SITE_NAME`（导航手写体 logo）
- `src/pages/about.astro` 的占位文字与邮箱
- `src/data/works.ts` 与示例笔记（换成你自己的）

## 待办

### 主题物种（三套已就绪：terminal ★当前 / journal / sketch）

新主题按物种标准做：中心隐喻贯穿色板/字体/版式/徽记形状，
套用六件套目录 + current 转发层，shiki 深色主题基建已就绪。

- [ ] **赛博朋克**（cyber）：霓虹洋红/青双色 + 深黑；故障色差标题（text-shadow 红青错位）、
      切角卡片（clip-path）、发光边框、扫描线强化；aha/stuck = 霓虹标签
- [ ] **梵高油画**（vangogh）：厚涂笔触纹理（SVG turbulence + 交叉影线）、画框卡片、
      颜料色板（钴蓝/铭黄/橙）；星夜粒子换 token 即成原色星夜
- [ ] **米开朗基罗手稿**（folio）：羊皮纸做旧（暗角 + 污渍 radial）、耦墨线描、
      罗马数字编号（I. II. III.）、镜像注记、尺规装饰；徽记换机械制图风

### 站点

- [ ] RSS（@astrojs/rss）
- [ ] sitemap
