// journal 主题 — 领域徽记 SVG 资产。
// 形状与描边即风格本体，换主题时整文件替换。
// journal 语汇：规整几何、对称、等宽细线，无手绘抖动。
// 上色类名（emb-*）定义在主题 elements.css。
export type EmblemKey = 'riemann' | 'nabla' | 'graph' | 'globe' | 'attn' | 'lambda' | 'book';

export const emblems: Record<EmblemKey, string> = {
  // 黎曼和：钟形曲线下的等宽矩形列（对称版式）
  riemann: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="30" y="72" width="24" height="52" class="emb-bar" />
    <rect x="54" y="46" width="24" height="78" class="emb-bar" />
    <rect x="78" y="32" width="24" height="92" class="emb-bar" />
    <rect x="102" y="28" width="24" height="96" class="emb-bar" />
    <rect x="126" y="34" width="24" height="90" class="emb-bar" />
    <rect x="150" y="52" width="24" height="72" class="emb-bar" />
    <rect x="174" y="78" width="24" height="46" class="emb-bar" />
    <path d="M18 124 L 212 124" class="emb-axis" />
    <path d="M24 100 C 58 98, 84 28, 120 26 C 156 28, 182 98, 216 100" class="emb-curve" />
  </svg>`,

  // nabla 算子 + 对称发散场线
  nabla: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M120 34 L 96 88 L 144 88 Z" class="emb-nabla" />
    <path d="M120 60 L 44 82 M48 76 L 44 82 L 50 84" class="emb-flux" />
    <path d="M120 60 L 196 82 M192 76 L 196 82 L 190 84" class="emb-flux" />
    <path d="M108 72 L 104 136 M100 130 L 104 136 L 110 132" class="emb-flux" />
    <path d="M132 72 L 136 136 M132 132 L 136 136 L 140 130" class="emb-flux" />
    <path d="M120 66 L 120 26 M115 32 L 120 26 L 125 32" class="emb-flux" />
  </svg>`,

  // 计算图：两入一出，规整直线连接，圈注节点
  graph: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <circle cx="42" cy="52" r="13" class="emb-node" />
    <circle cx="42" cy="110" r="13" class="emb-node" />
    <circle cx="122" cy="58" r="13" class="emb-node" />
    <circle cx="122" cy="104" r="13" class="emb-node acc" />
    <circle cx="200" cy="80" r="13" class="emb-node out" />
    <path d="M55 55 L 109 58" class="emb-edge" />
    <path d="M55 107 L 109 104" class="emb-edge" />
    <path d="M135 61 L 187 76" class="emb-edge" />
    <path d="M135 101 L 187 85" class="emb-edge" />
    <circle cx="122" cy="104" r="27" class="emb-ring" />
    <text x="122" y="158" text-anchor="middle" class="emb-hand-note">bwd</text>
  </svg>`,

  // 经纬网格球 + 大圆航线
  globe: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <circle cx="120" cy="80" r="62" class="emb-globe" />
    <ellipse cx="120" cy="80" rx="62" ry="20" class="emb-lat" />
    <path d="M76 54 A 44 13 0 0 1 164 54" class="emb-lat" />
    <path d="M76 106 A 44 13 0 0 0 164 106" class="emb-lat" />
    <path d="M120 18 L120 142" class="emb-lon" />
    <path d="M120 18 A 42 62 0 0 0 120 142" class="emb-lon" />
    <path d="M120 18 A 42 62 0 0 1 120 142" class="emb-lon" />
    <path d="M68 104 A 78 78 0 0 1 174 46" class="emb-route" />
    <circle cx="68" cy="104" r="5" class="emb-pin" />
    <circle cx="174" cy="46" r="5" class="emb-pin" />
  </svg>`,

  // 自注意力：query token 与序列的连线（直线）
  attn: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="28" y="118" width="26" height="26" class="emb-token" />
    <rect x="62" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="118" width="26" height="26" class="emb-token hit" />
    <rect x="130" y="118" width="26" height="26" class="emb-token" />
    <rect x="164" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="26" width="26" height="26" class="emb-token q" />
    <path d="M109 52 L 44 118" class="emb-link" />
    <path d="M109 52 L 76 118" class="emb-link" />
    <path d="M109 52 L 109 118" class="emb-link strong" />
    <path d="M109 52 L 141 118" class="emb-link" />
    <path d="M109 52 L 174 118" class="emb-link" />
  </svg>`,

  // 规整 λ + 归约注记
  lambda: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M148 22 L 136 62" class="emb-lambda" />
    <path d="M136 62 L 94 140" class="emb-lambda" />
    <path d="M136 62 L 142 78 L 162 140" class="emb-lambda" />
    <text x="40" y="42" class="emb-hand-note">λx.x</text>
  </svg>`,

  // 打开的书（默认徽记，规整直线版）
  book: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M120 44 C 96 28, 60 26, 34 34 L 34 122 C 60 114, 96 116, 120 130 C 144 116, 180 114, 206 122 L 206 34 C 180 26, 144 28, 120 44 Z M120 44 L 120 130" class="emb-book" />
    <path d="M52 54 L 110 58 M52 70 L 110 74 M52 86 L 102 89 M130 58 L 188 54 M130 74 L 188 70 M130 89 L 176 86" class="emb-lines" />
  </svg>`,
};
