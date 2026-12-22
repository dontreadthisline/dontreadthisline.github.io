# 思想博物馆

首页和各领域由 Astro 静态构建。首页通过 URL 片段选择展品，例如 [物理](/#physics)。进入展厅使用独立路径 /physics/。笔记索引、作品、关于页共用展馆配色与双栏排版，文章正文沿用暖黑配色，代码块使用 Shiki 深色高亮。

## 维护入口

### 数学专题发布

四本 Quarto 书的独立仓库和共用主题位于本地 `topics/`，生成页面位于 `public/math-books/`。博客 Git 忽略这两个目录。GitHub Pages 每次构建都会从博客仓库的 Release 下载已发布的网页，校验 SHA-256 后解压到 `public/`。新检出博客时，若没有本地预览，书架会直接打开线上专题。

更新专题时，在有源码的机器上执行 `node topics/build.mjs`，检查 `/math/` 的书架和正文导航。用 `COPYFILE_DISABLE=1 tar -czf /tmp/math-books.tar.gz -C public math-books` 打包，再用 `shasum -a 256 /tmp/math-books.tar.gz` 计算校验值。将附件上传至新的 Release，更新 `.github/workflows/deploy.yml` 的 `BOOKS_TAG` 和 `BOOKS_SHA256` 后推送。保留旧版本附件便于回退。Release 附件只包含网页，写作源文件需另行备份。

### 博客主题

- src/themes/museum/elements.css 中的 --center、--field 和 --edge-color 控制全站暖黑背景。
- src/layouts/Collection.astro 组合内页标题和内容。studies.ts 定义书页、环架和螺壳的粒子生成器，布局由 collection.css 维护。

- src/data/fields.ts 是领域、简介、书架的来源。src/themes/museum/catalog.ts 补充展品序号和英文名称。
- src/pages/index.astro 与 src/pages/[field].astro 共用展品目录、渲染器和 gallery.css。正文排版在 elements.css 和 prose.css。
- gallery.ts 负责展品选择、片段链接、键盘和滚轮。renderer.ts 负责 WebGL 点精灵、视角、动画、画布尺寸与降级。页面隐藏、画布离屏或系统偏好减少动态效果时停止连续绘制。
- sculptures.ts 中的生成器通过 dot(x, y, z, light, size) 输出点。坐标系中心为原点，参考范围 1200 × 900，y 轴向下。随机数采用固定种子。图形用于艺术表达，不代表真实模型数据。
- 添加领域时同步登记英文名、生成器和 public/museum 下的同名 WebP。静态图是 4:3 黑底展品画布截图，在关闭 JavaScript、WebGL 不可用或上下文丢失时显示。重绘展品后应更新对应静态图。
- 首页通过底部领域悬停或点按、左右键、滚轮切换，拖动旋转。减少动态效果时仍可手动操作。验证时可对照 docs/design/museum-gallery.png。

---

> 以下保留早期主题方案与施工记录，当前实现以上文为准。

# 模块与主题架构

目标：把"页面结构"与"视觉风格"完全解耦。页面模块只管**语义与布局**，
主题层统一供**视觉**。换主题 = 换一个 themes/ 目录，页面零改动。

现状问题（为什么抽象）：
- 视觉决策散落在 8 个 `.astro` 的 scoped style 里（约 470 行，六成是视觉）
- 13 处硬编码颜色绕过 token
- 手绘箭头 3 处重复、mini graph 2 处重复、波浪线 3 处变体
- 风格专属命名（`--r-sketch`、Caveat 手写体）贯穿所有页面

---

## 一、站点 = 7 个页面

| 路由 | 页面 | 布局骨架 | 数据来源 |
|---|---|---|---|
| `/` | 落地页 | `pages/index.astro` | works / fields / ahas / notes |
| `/about/` | 介绍页 | `pages/about.astro` | 手写正文 |
| `/works/` | 作品页 | `pages/works/index.astro` | works |
| `/notes/` | 笔记列表 | `pages/notes/index.astro` | notes |
| `/notes/[slug]` | 笔记详情 | `layouts/Note.astro` | notes + markdown |
| `/[field]` | 领域页 | `pages/[field].astro` | fields |
| `/404` | 404 | `pages/404.astro` | 手写正文 |

布局骨架（Base / Note）只负责：html head、导航、main 容器、正文容器宽度。

## 二、页面 → 页面模块

每个页面是"页面模块"的纵向堆叠。命名沿用站内已有语汇。

### 落地页 `/`
| 模块 | 内容 | 备注 |
|---|---|---|
| `SignHero` | 手写签名 + 波浪线 + 站点宣言 h1（含 `Underline`） | 首页专属 |
| `FieldsGrid` | 领域入口卡 × N + 架板装饰线 | 卡片 = `FieldCard` |
| `Cabinet` | 精选作品卡 × N | 卡片 = `WorkCard`（与作品页复用） |
| `Flow` | 最近笔记行 × N | 行 = `NoteRow` |
| `AhaRoom` | 顿悟摘录便签 | 数据 ahas.ts |

### 介绍页 `/about/`
| 模块 | 内容 | 备注 |
|---|---|---|
| `PageHeader` | kicker + h1（含 `Underline`） | 通用 |
| `Prose` | 正文段落 | 通用排版模块 |
| `PeakFigure` | 手绘雪山插画（内容性插图） | 内容资产，颜色走 token |
| `NowList` | 手写标题 + 在写/在攒/找到我 | × 2 |
| `Ps` | 结尾一句话 | |

### 作品页 `/works/`
| 模块 | 内容 |
|---|---|
| `PageHeader` | kicker + h1 |
| `WorkCard` × N | mini graph 徽图 + 标题+箭头 + tagline + meta 行 |

### 笔记列表 `/notes/`
| 模块 | 内容 |
|---|---|
| `PageHeader` | kicker + h1 + sub |
| `YearGroup` × N | 手写年份 + `NoteRow` × n |

### 笔记详情 `/notes/[slug]`
| 模块 | 内容 | 备注 |
|---|---|---|
| `NoteHeader` | kicker + h1 + meta 行 + lede | |
| `Prose` | markdown 正文 | 两套密度：layout-math / layout-code |
| `AhaNote` / `StuckNote` | 正文内顿悟/卡点便签 | markdown 里写 HTML，主题给 `.aha`/`.stuck` 定义样式 |
| `NotePaper` | marginalia 回头看便签（纸胶带） | frontmatter marginalia |
| `PrevLink` | 返回列表 | |

### 领域页 `/[field]`
| 模块 | 内容 | 备注 |
|---|---|---|
| `FieldHero` | kicker + h1 + motto + 大徽记 | |
| `NowNote` | now 便签 | |
| `EntryCard` × N | ready（外链）/ soon（在攒）两种状态 | 领域书架 |

### 404
`BigSay`（大字 + 一句话）+ `GoLink`。

## 三、共享 UI 模块（components/）

跨页面复用的最小语义单元：

| 组件 | 语义 | 现状 |
|---|---|---|
| `StatusBadge` | 状态点（写着呢/读完了/弃坑/在攒） | 已有，样式在 hand.css |
| `Underline` | 词下手绘波浪线 | 已有 |
| `Emblem` | 领域徽记（riemann/nabla/graph/globe/书） | 已有，形状属主题资产 |
| `Scribble` | 手绘装饰线：波浪/箭头/架板 | **新增**，消灭 3 处箭头、3 处波浪线重复 |
| `EntryCard` | 通用条目卡：标题+箭头+tagline+meta+badge | **新增**，收敛 WorkCard/领域书架/作品页三套写法 |
| `FieldCard` | 领域入口卡（含徽记+统计+最新） | 从 index.astro 抽出 |
| `WorkCard` | 作品卡 | 从 index/works 两处合一 |
| `NoteRow` | 笔记行（日期+标题+badge） | 从 flow/列表页抽出 |
| `PageHeader` | kicker + h1 (+ sub) | 从 5 个页面抽出 |
| `SectionHeader` | 手写小标 + 标题 + more 链接 | 从 index/[field] 抽出 |
| `NotePaper` | 便签 | 从 Note.astro/about 抽出 |

组件铁律：**组件内只写布局类样式**（display/gap/padding/尺寸），
颜色、边框风格、圆角、字体、装饰全部引用 token 或主题元素类。

## 四、主题层（themes/）

```
src/themes/<name>/
├── tokens.css      # CSS 变量（契约，见下）
├── elements.css    # 全局元素类：.nav .badge .uline .card .arr .aha .stuck .note-paper
├── prose.css       # 正文排版：.prose h2/h3/blockquote/code/pre/KaTeX/table + 两套密度
├── emblems.ts      # 领域徽记 SVG 集合
├── icons.ts        # 导航图标 + mini graph + 装饰 SVG
└── index.ts        # 主题元信息（name / label）
```

当前手绘风整体迁入 `themes/sketch/`。Base.astro 只 import
`themes/<current>/tokens.css` 等三件套；`<current>` 由 `src/data/site.ts`
（或 astro.config）一个常量决定——**结构支持多主题，但默认只装一套，
不做运行时切换**（静态博客无收益）。

### token 契约（语义化、中性命名）

风格专属命名全部改中性，新主题不被旧风格绑架：

| 现名 | 新名 | 语义 |
|---|---|---|
| `--r-sketch` | `--radius-card` | 卡片圆角（手绘歪圆角/直角/胶囊都行） |
| `--accent` 系列 | 保留 | 主色 |
| `--st-wip/done/dead` | 保留 | 状态色 |
| `--hand` | 保留（语义即"手写注记体"） | 注记字体；新主题可映射到斜体 serif |
| `--max` / `--wide` | 保留 | 阅读宽/宽容器 |
| 新增 `--radius-note` | | 便签圆角 |

13 处硬编码颜色（Emblem×5、about×4、[field]×2、index×1、Note×1）
全部收编为 token 或删去。

### 主题职责边界

- **主题管**：色板、字体、圆角、线条风格、装饰 SVG 形状、便签/徽章/下划线的长相
- **页面模块管**：区块顺序、grid/flex、间距、响应式断点
- **内容管**：markdown 正文、`.aha`/`.stuck` 语义标签、frontmatter
- 插画（雪山）：**形状归内容资产**（about 的表达），描边/填充色引用 token，
  换主题自动变色不变形

## 五、施工记录（2026-12-04 完成，sketch 主题已迁入）

按设计迁移完成，验收结果：

- 9 个页面（首页/关于/作品/笔记列表/4 个领域页/404）与重构前**像素级一致**
  （全页 fullPage 截图 diff ≤ 6 像素，属字体抗锯齿噪声；验证手段：重构前后各截一轮
  1280px fullPage 图，ImageMagick 逐像素比对 + Playwright DOM/computed-style diff）。
- 4 个笔记详情页视觉变化大，根因是**修复了原站 bug**：Astro scoped 样式
  （`.prose p / h2 / blockquote / code / pre`）编译后带 `data-astro-cid` 属性限定，
  而 markdown 渲染输出的元素不带 cid，**笔记正文排版在原站从未生效**
  （一直用 body 裸样式）。排版迁入全局 prose.css 后按设计真正生效：
  衬线正文、波浪 h2 下划线、blockquote 左线、代码块边框背景。

施工中发现的两条硬约束（已写进组件设计）：

1. **Astro scoped 不跨组件边界**：页面 scoped 无法覆盖 PageHeader 等组件输出的
   元素（组件元素不带页面的 cid）。页面级差异一律通过**组件 props 变体**表达
   （如 PageHeader 的 roomy、SectionHeader 的 tight 与可选 hand）。
2. **Scribble/Emblem 用 Fragment set:html 输出裸 svg**：页面 scoped 里选择这些
   svg 的规则会失效，样式必须走主题全局类（.sig-wave/.emblem-svg/.arr/.mini）。

已知妥协：WorkCard 保留 index/page 两个像素变体（历史上两处卡片样式有微小差异，
保真优先未强行统一）；组件 scoped 里仍存少量风格常数（dashed 边框、1.6px 线宽、
sketch hover 形态），换非手绘风格主题时需小调。

## 六、悬而未决

- `--hand` 注记体在无手写风格主题里映射成什么（斜体？小号大写英文？）
  ——留给第一套新主题时再定，token 层不动。
- Emblem 徽记是否换主题就换形状：默认**是**（形状即风格），
  领域语义（数学/物理/编程/地图）通过主题内 emblems.ts 的 key 对应。
- `themes/bare/` 极简验收主题尚未创建：开新主题时先做它，
  用它能一次验证抽象是否闭环。
- 笔记正文排版生效后四个笔记页观感变化（更接近设计本意）；
  若对正文密度/字号不满意，改 themes/sketch/prose.css 即可。
