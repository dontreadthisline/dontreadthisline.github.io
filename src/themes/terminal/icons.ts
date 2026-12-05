// terminal 主题 — 小型 SVG 资产：导航图标、装饰线、徽图。
// 物种语汇：像素点阵图标（8x8 网格、方块无描边）、直线箭头、dashed 分隔。
// 换主题时整文件替换。上色类（.arr/.mini .n 等）定义在主题 elements.css。

// ---------- 导航徽记（16px 像素图标，与 nav.ts 的 icon 字段对应） ----------
export const navIcons: Record<string, string> = {
  // 陈列柜：像素柜 + 中横层 + 两个点
  cabinet: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="0" y="0" width="16" height="2" />
    <rect x="0" y="14" width="16" height="2" />
    <rect x="0" y="2" width="2" height="12" />
    <rect x="14" y="2" width="2" height="12" />
    <rect x="2" y="8" width="12" height="2" />
    <rect x="4" y="4" width="2" height="2" />
    <rect x="10" y="11" width="2" height="2" />
  </svg>`,
  // 笔记：像素纸 + 折角 + 三行字
  journal: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="2" y="0" width="10" height="2" />
    <rect x="2" y="14" width="10" height="2" />
    <rect x="2" y="2" width="2" height="12" />
    <rect x="12" y="4" width="2" height="10" />
    <rect x="10" y="0" width="2" height="2" />
    <rect x="12" y="2" width="2" height="2" />
    <rect x="4" y="5" width="6" height="2" />
    <rect x="4" y="8" width="4" height="2" />
    <rect x="4" y="11" width="2" height="2" />
  </svg>`,
  // 山：阶梯像素峰 + 峰旗
  peak: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="0" y="14" width="16" height="2" />
    <rect x="2" y="12" width="12" height="2" />
    <rect x="4" y="10" width="8" height="2" />
    <rect x="5" y="8" width="6" height="2" />
    <rect x="6" y="6" width="4" height="2" />
    <rect x="7" y="4" width="2" height="2" />
    <rect x="7" y="2" width="4" height="2" />
  </svg>`,
  // 书：像素双页 + 中缝
  book: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <rect x="7" y="2" width="2" height="12" />
    <rect x="1" y="2" width="6" height="2" />
    <rect x="1" y="12" width="6" height="2" />
    <rect x="1" y="4" width="2" height="8" />
    <rect x="5" y="4" width="2" height="8" />
    <rect x="9" y="2" width="6" height="2" />
    <rect x="9" y="12" width="6" height="2" />
    <rect x="9" y="4" width="2" height="8" />
    <rect x="13" y="4" width="2" height="8" />
    <rect x="3" y="7" width="2" height="2" />
    <rect x="11" y="7" width="2" height="2" />
  </svg>`,
};

// ---------- 品牌底线（masthead 中隐藏，tmux 栏不需要） ----------
export const brandWave = `<svg width="118" height="7" viewBox="0 0 118 7" fill="none" aria-hidden="true">
  <path d="M0 2 H118" stroke="currentColor" stroke-width="1.3"/>
</svg>`;

// ---------- 词下标记线（Underline 组件）：像素底线 ----------
export const underlineWave = `<svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
  <path d="M2 7 H118" fill="none" stroke="currentColor" stroke-width="2.2"/>
</svg>`;

// ---------- 作品卡徽图：像素计算图四节点 ----------
export const miniGraph = `<svg class="mini" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <rect x="6" y="20" width="8" height="8" class="n" />
  <rect x="20" y="6" width="8" height="8" class="n" />
  <rect x="20" y="34" width="8" height="8" class="n" />
  <rect x="36" y="20" width="8" height="8" class="n acc" />
  <rect x="6" y="13" width="3" height="7" class="e" />
  <rect x="6" y="13" width="14" height="3" class="e" />
  <rect x="6" y="28" width="3" height="7" class="e" />
  <rect x="6" y="32" width="14" height="3" class="e" />
  <rect x="28" y="6" width="8" height="3" class="e" />
  <rect x="33" y="6" width="3" height="14" class="e" />
  <rect x="28" y="34" width="8" height="3" class="e" />
  <rect x="33" y="25" width="3" height="12" class="e" />
</svg>`;

// ---------- 装饰笔画（Scribble 组件的形状库，key 契约不变） ----------
export const scribbles: Record<string, string> = {
  // 首页签名下的线（CSS 中隐藏，资产保契约）
  sigWave: `<svg class="sig-wave" width="150" height="8" viewBox="0 0 150 8" fill="none" aria-hidden="true">
    <path d="M2 4 H148" stroke="currentColor" stroke-width="1.4"/>
  </svg>`,
  // 领域入口卡"最新"小箭头（24x11）
  arr24: `<svg class="arr" width="24" height="11" viewBox="0 0 24 11" fill="none" aria-hidden="true">
    <path d="M1 5.5 H21 M17 1.5 L21.5 5.5 L17 9.5" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  // 首页作品卡标题箭头（26x12）
  arr26: `<svg class="arr" width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
    <path d="M1 6 H23 M18.5 1.5 L23.5 6 L18.5 10.5" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  // 领域书架条目箭头（28x12）
  arr28: `<svg class="arr" width="28" height="12" viewBox="0 0 28 12" fill="none" aria-hidden="true">
    <path d="M1 6 H25 M20.5 1.5 L25.5 6 L20.5 10.5" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  // 作品页条目箭头（30x13）
  arr30: `<svg class="arr" width="30" height="13" viewBox="0 0 30 13" fill="none" aria-hidden="true">
    <path d="M1 6.5 H27 M22.5 1.5 L27.5 6.5 L22.5 11.5" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  // 外链小图标（13x13）
  ext: `<svg class="ext" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
    <path d="M5 2 H2.5 V10.5 H11 V8 M8.5 2 H11.5 V4.5 M11.2 2.2 L 5.6 7.8" stroke="currentColor" stroke-width="1.4"/>
  </svg>`,
  // 首页领域区底装饰线：dashed 分隔（1000x10）
  board: `<svg class="board" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 5 H998" stroke="currentColor" stroke-width="1.4" stroke-dasharray="6 5"/>
  </svg>`,
};
