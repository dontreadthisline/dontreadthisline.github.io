// journal 主题 — 小型 SVG 资产：导航图标、装饰线、徽图。
// 形状即风格，换主题时整文件替换。
// journal 语汇：规整直线、正交端点、细等宽线；装饰线是尺规线/刻度线。
// 上色类（.arr/.mini .n 等）定义在主题 elements.css。

// ---------- 导航徽记（16px，与 nav.ts 的 icon 字段对应） ----------
export const navIcons: Record<string, string> = {
  // 陈列柜：矩形 + 中横线 + 两个圆点把手
  cabinet: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="11" height="11" stroke="currentColor" stroke-width="1.5"/>
    <path d="M3 8.5 H14" stroke="currentColor" stroke-width="1.4"/>
    <circle cx="6" cy="5.8" r="0.9" fill="currentColor"/>
    <circle cx="10.8" cy="11" r="0.9" fill="currentColor"/>
  </svg>`,
  // 笔记：纸 + 折角 + 三行字
  journal: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 2.5 H10.5 L13.5 5.5 V13.5 H3.5 Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
    <path d="M10.5 2.5 V5.5 H13.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="miter"/>
    <path d="M5.6 8 H10.4 M5.6 10 H9.4 M5.6 12 H8.2" stroke="currentColor" stroke-width="1.3"/>
  </svg>`,
  // 山：折线主峰 + 小旗（about 页 by foot 的呼应）
  peak: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1.8 13 L6.4 4.8 L9 8.6 L11 5.8 L14.6 13" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
    <path d="M6.4 4.8 V2.6 L8.4 3.2" stroke="currentColor" stroke-width="1.3"/>
  </svg>`,
  // 书：打开的书（备用）
  book: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 4.2 C6.4 3, 4 3, 2.4 3.6 V12.4 C4 11.8 6.4 11.8 8 13 C9.6 11.8 12 11.8 13.6 12.4 V3.6 C12 3 9.6 3 8 4.2 Z M8 4.2 V13" stroke="currentColor" stroke-width="1.4" stroke-linejoin="miter"/>
  </svg>`,
};

// ---------- 品牌底线（导航 logo 下）：双细线 ----------
export const brandWave = `<svg width="118" height="7" viewBox="0 0 118 7" fill="none" aria-hidden="true">
  <path d="M0 2 H118 M0 5.5 H62" stroke="currentColor" stroke-width="1.3"/>
</svg>`;

// ---------- 词下标记线（Underline 组件）：细实线 ----------
export const underlineWave = `<svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
  <path d="M2 7 H118" fill="none" stroke="currentColor" stroke-width="2"/>
</svg>`;

// ---------- 作品卡徽图：计算图四节点（规整直线版） ----------
export const miniGraph = `<svg class="mini" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <circle cx="10" cy="24" r="5" class="n" />
  <circle cx="24" cy="10" r="5" class="n" />
  <circle cx="24" cy="38" r="5" class="n" />
  <circle cx="40" cy="24" r="5" class="n acc" />
  <path d="M14.5 21.5 L20.5 12.5 M14.5 26.5 L20.5 35.5 M28.5 12.5 L35.5 21.5 M28.5 35.5 L35.5 26.5" class="e" />
</svg>`;

// ---------- 装饰笔画（Scribble 组件的形状库，key 契约不变） ----------
export const scribbles: Record<string, string> = {
  // 首页签名下的尺规线（150x8）
  sigWave: `<svg class="sig-wave" width="150" height="8" viewBox="0 0 150 8" fill="none" aria-hidden="true">
    <path d="M2 4 H148 M2 1 V7 M148 1 V7" stroke="currentColor" stroke-width="1.4"/>
  </svg>`,
  // 领域入口卡"最新"小箭头（24x11）
  arr24: `<svg class="arr" width="24" height="11" viewBox="0 0 24 11" fill="none" aria-hidden="true">
    <path d="M1 5.5 H21 M17 1.5 L21.5 5.5 L17 9.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
  </svg>`,
  // 首页作品卡标题箭头（26x12）
  arr26: `<svg class="arr" width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
    <path d="M1 6 H23 M18.5 1.5 L23.5 6 L18.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
  </svg>`,
  // 领域书架条目箭头（28x12）
  arr28: `<svg class="arr" width="28" height="12" viewBox="0 0 28 12" fill="none" aria-hidden="true">
    <path d="M1 6 H25 M20.5 1.5 L25.5 6 L20.5 10.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
  </svg>`,
  // 作品页条目箭头（30x13）
  arr30: `<svg class="arr" width="30" height="13" viewBox="0 0 30 13" fill="none" aria-hidden="true">
    <path d="M1 6.5 H27 M22.5 1.5 L27.5 6.5 L22.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"/>
  </svg>`,
  // 外链小图标（13x13，领域书架 ready 卡 meta 行）
  ext: `<svg class="ext" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
    <path d="M5 2 H2.5 V10.5 H11 V8 M8.5 2 H11.5 V4.5 M11.2 2.2 L 5.6 7.8" stroke="currentColor" stroke-width="1.4"/>
  </svg>`,
  // 首页领域区底装饰线：通栏尺线（1000x10）
  board: `<svg class="board" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
    <path d="M2 5 H998 M2 1 V9 M998 1 V9 M250 2.5 V7.5 M500 2.5 V7.5 M750 2.5 V7.5" stroke="currentColor" stroke-width="1.6"/>
  </svg>`,
};
