// sketch 主题 — 领域徽记 SVG 资产。
// 形状与描边即风格本体，换主题时整文件替换。
// 上色类名（emb-*）定义在主题 elements.css。
export type EmblemKey = 'riemann' | 'nabla' | 'graph' | 'globe' | 'attn' | 'lambda' | 'book';

export const emblems: Record<EmblemKey, string> = {
  // 黎曼和：曲线下的一排矩形
  riemann: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="30" y="72" width="24" height="52" class="emb-bar" />
    <rect x="54" y="46" width="24" height="78" class="emb-bar" />
    <rect x="78" y="32" width="24" height="92" class="emb-bar" />
    <rect x="102" y="28" width="24" height="96" class="emb-bar" />
    <rect x="126" y="34" width="24" height="90" class="emb-bar" />
    <rect x="150" y="52" width="24" height="72" class="emb-bar" />
    <rect x="174" y="78" width="24" height="46" class="emb-bar" />
    <path d="M18 124 L 212 124" class="emb-axis" />
    <path d="M24 96 C 70 92, 88 30, 140 26 C 176 23, 196 56, 216 40" class="emb-curve" />
  </svg>`,

  // nabla 算子 + 发散场线
  nabla: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M120 34 L 96 88 L 144 88 Z" class="emb-nabla" />
    <path d="M120 60 C 90 58, 62 66, 40 82 M46 76 L 40 83 L 48 84" class="emb-flux" />
    <path d="M120 60 C 150 58, 178 66, 200 82 M194 76 L 200 83 L 192 84" class="emb-flux" />
    <path d="M108 72 C 96 96, 96 118, 104 138 M98 132 L 104 139 L 110 133" class="emb-flux" />
    <path d="M132 72 C 144 96, 144 118, 136 138 M142 132 L 136 139 L 130 133" class="emb-flux" />
    <path d="M120 66 L 120 26 M115 32 L 120 25 L 125 32" class="emb-flux" />
  </svg>`,

  // 计算图：两入一出，一个节点被手绘圈注
  graph: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <circle cx="42" cy="52" r="13" class="emb-node" />
    <circle cx="42" cy="110" r="13" class="emb-node" />
    <circle cx="122" cy="58" r="13" class="emb-node" />
    <circle cx="122" cy="104" r="13" class="emb-node acc" />
    <circle cx="200" cy="80" r="13" class="emb-node out" />
    <path d="M56 56 C 82 54, 94 56, 108 57" class="emb-edge" />
    <path d="M56 106 C 82 106, 94 105, 108 104" class="emb-edge" />
    <path d="M134 60 C 164 62, 172 70, 186 75" class="emb-edge" />
    <path d="M134 102 C 164 100, 172 92, 186 86" class="emb-edge" />
    <path d="M121 91 C 106 104, 108 126, 128 130 C 146 134, 160 122, 154 106 C 150 94, 136 89, 121 91" class="emb-ring" />
    <text x="128" y="158" text-anchor="middle" class="emb-hand-note">bwd</text>
  </svg>`,

  // 经纬网格球 + 手绘大圆航线
  globe: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <circle cx="120" cy="80" r="62" class="emb-globe" />
    <ellipse cx="120" cy="80" rx="62" ry="20" class="emb-lat" />
    <path d="M76 54 A 44 13 0 0 1 164 54" class="emb-lat" />
    <path d="M76 106 A 44 13 0 0 0 164 106" class="emb-lat" />
    <path d="M120 18 L120 142" class="emb-lon" />
    <path d="M120 18 A 42 62 0 0 0 120 142" class="emb-lon" />
    <path d="M120 18 A 42 62 0 0 1 120 142" class="emb-lon" />
    <path d="M68 104 C 92 60, 150 64, 174 46" class="emb-route" />
    <circle cx="68" cy="104" r="5.5" class="emb-pin" />
    <circle cx="174" cy="46" r="5.5" class="emb-pin" />
  </svg>`,

  // 自注意力：query token 与序列的连线
  attn: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="28" y="118" width="26" height="26" class="emb-token" />
    <rect x="62" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="118" width="26" height="26" class="emb-token hit" />
    <rect x="130" y="118" width="26" height="26" class="emb-token" />
    <rect x="164" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="26" width="26" height="26" class="emb-token q" />
    <path d="M109 52 C 82 76, 58 94, 44 118" class="emb-link" />
    <path d="M109 52 C 100 76, 80 94, 76 118" class="emb-link" />
    <path d="M109 52 L 109 118" class="emb-link strong" />
    <path d="M109 52 C 122 76, 140 94, 141 118" class="emb-link" />
    <path d="M109 52 C 136 76, 162 94, 174 118" class="emb-link" />
  </svg>`,

  // 手绘 λ + 归约注记
  lambda: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M148 20 C 143 40, 136 56, 130 68" class="emb-lambda" />
    <path d="M130 68 C 118 94, 102 120, 88 142" class="emb-lambda" />
    <path d="M130 68 C 134 70, 138 76, 141 84 C 149 104, 156 124, 160 142" class="emb-lambda" />
    <text x="52" y="40" class="emb-hand-note">λx.x</text>
  </svg>`,

  // 打开的书（默认徽记）
  book: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M120 44 C 96 28, 60 26, 34 34 L 34 122 C 60 114, 96 116, 120 130 C 144 116, 180 114, 206 122 L 206 34 C 180 26, 144 28, 120 44 Z M120 44 L 120 130" class="emb-book" />
    <path d="M52 52 C 72 48, 96 50, 110 58 M52 68 C 72 64, 96 66, 110 74 M52 84 C 68 81, 88 82, 102 88 M130 58 C 144 50, 168 48, 188 52 M130 74 C 144 66, 168 64, 188 68 M130 88 C 142 82, 160 81, 176 85" class="emb-lines" />
  </svg>`,
};
