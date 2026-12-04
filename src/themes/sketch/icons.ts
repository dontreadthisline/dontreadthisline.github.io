// sketch 主题 — 小型 SVG 资产：导航图标、装饰笔画、徽图。
// 形状即风格，换主题时整文件替换。
// 上色类（.arr/.mini .n 等）定义在主题 elements.css。

// ---------- 导航徽记（16px，与 nav.ts 的 icon 字段对应） ----------
export const navIcons: Record<string, string> = {
  // 陈列柜：歪矩形 + 中横线 + 两个把手
  cabinet: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 3.8 L14 3.2 L14.5 13.2 L3.4 13.6 Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M3.2 8.7 L14.3 8.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="6.2" cy="6.2" r="0.9" fill="currentColor"/>
    <circle cx="11.2" cy="10.6" r="0.9" fill="currentColor"/>
  </svg>`,
  // 笔记：纸 + 折角 + 三行字
  journal: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.6 2.6 H10.4 L13.2 5.4 V13.4 H3.6 Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M10.4 2.6 V5.4 H13.2" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M5.6 8 H10.6 M5.6 10 H9.4 M5.6 12 H8.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`,
  // 山：折线主峰 + 小旗（about 页 by foot 的呼应）
  peak: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1.8 13 L6.4 4.8 L9 8.6 L11 5.8 L14.6 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6.4 4.8 V2.6 L8.4 3.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
  </svg>`,
  // 书：打开的书（备用）
  book: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M8 4.2 C6.4 3 4 3 2.4 3.6 V12.4 C4 11.8 6.4 11.8 8 13 C9.6 11.8 12 11.8 13.6 12.4 V3.6 C12 3 9.6 3 8 4.2 Z M8 4.2 V13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

// ---------- 品牌波浪（导航 logo 下） ----------
export const brandWave = `<svg width="118" height="7" viewBox="0 0 118 7" fill="none" aria-hidden="true">
  <path d="M2 4 C 24 1, 48 7, 64 4 S 96 2, 116 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

// ---------- 词下波浪（Underline 组件） ----------
export const underlineWave = `<svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true">
  <path d="M2 8 C 20 2, 40 12, 60 7 S 100 3, 118 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
</svg>`;

// ---------- 作品卡徽图：计算图四节点 ----------
export const miniGraph = `<svg class="mini" viewBox="0 0 48 48" fill="none" aria-hidden="true">
  <circle cx="10" cy="24" r="5" class="n" />
  <circle cx="24" cy="10" r="5" class="n" />
  <circle cx="24" cy="38" r="5" class="n" />
  <circle cx="40" cy="24" r="5" class="n acc" />
  <path d="M14 21 C 18 16, 19 14, 21 12 M14 27 C 18 32, 19 34, 21 36 M28 12 C 33 15, 35 18, 37 21 M28 36 C 33 33, 35 30, 37 27" class="e" />
</svg>`;

// ---------- 手绘装饰笔画（Scribble 组件的形状库） ----------
// 变体按原用途保留各自的 viewBox 与 stroke-width，像素保真。
export const scribbles: Record<string, string> = {
  // 首页签名下的波浪线（150x8）；class 供主题上色（.sig-wave）
  sigWave: `<svg class="sig-wave" width="150" height="8" viewBox="0 0 150 8" fill="none" aria-hidden="true">
    <path d="M2 5 C 30 1, 60 8, 90 4 S 130 2, 148 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  // 领域入口卡"最新"小箭头（24x11）
  arr24: `<svg class="arr" width="24" height="11" viewBox="0 0 24 11" fill="none" aria-hidden="true">
    <path d="M1 6 C 7 3, 15 8, 21 5 M17 2 L22 5 L17 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,
  // 首页作品卡标题箭头（26x12）
  arr26: `<svg class="arr" width="26" height="12" viewBox="0 0 26 12" fill="none" aria-hidden="true">
    <path d="M1 6 C 8 3, 16 9, 23 6 M19 2 L24 6 L19 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,
  // 领域书架条目箭头（28x12）
  arr28: `<svg class="arr" width="28" height="12" viewBox="0 0 28 12" fill="none" aria-hidden="true">
    <path d="M1 6 C 9 3, 18 9, 25 6 M21 2 L26 6 L21 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,
  // 作品页条目箭头（30x13）
  arr30: `<svg class="arr" width="30" height="13" viewBox="0 0 30 13" fill="none" aria-hidden="true">
    <path d="M1 7 C 9 3, 19 10, 27 6 M22 2 L28 6 L22 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </svg>`,
  // 外链小图标（13x13，领域书架 ready 卡 meta 行）
  ext: `<svg class="ext" width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
    <path d="M5 2 H2.6 V10.4 H11 V8 M8.6 2 H11.2 V4.6 M11 2 L 5.6 7.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  // 首页领域区架板装饰线（1000x10）
  board: `<svg class="board" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
    <path d="M4 5 C 160 1, 340 9, 520 5 S 840 2, 996 5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`,
};
