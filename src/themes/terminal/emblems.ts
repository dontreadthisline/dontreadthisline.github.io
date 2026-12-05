// terminal 主题 — 领域徽记 SVG 资产。
// 物种语汇：ncurses 字符画 —— 方块点阵（曲线/轮廓/航线）+ 细直线 + dashed 框。
// 换主题时整文件替换（sketch = 手绘抖动，journal = 规整几何，terminal = 点阵）。
// 上色类名（emb-*）定义在主题 elements.css；注意本主题中
// emb-curve / emb-nabla / emb-globe / emb-route / emb-lambda / emb-lines 是 fill 语义（点阵方块）。
export type EmblemKey = 'riemann' | 'nabla' | 'graph' | 'globe' | 'attn' | 'lambda' | 'book';

export const emblems: Record<EmblemKey, string> = {
  // 黎曼和：点阵钟形曲线下的矩形列
  riemann: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="30" y="72" width="24" height="52" class="emb-bar" />
    <rect x="54" y="46" width="24" height="78" class="emb-bar" />
    <rect x="78" y="32" width="24" height="92" class="emb-bar" />
    <rect x="102" y="28" width="24" height="96" class="emb-bar" />
    <rect x="126" y="34" width="24" height="90" class="emb-bar" />
    <rect x="150" y="52" width="24" height="72" class="emb-bar" />
    <rect x="174" y="78" width="24" height="46" class="emb-bar" />
    <path d="M18 124 L 212 124" class="emb-axis" />
    <rect x="13" y="109" width="10" height="10" class="emb-curve" />
    <rect x="25" y="97" width="10" height="10" class="emb-curve" />
    <rect x="37" y="85" width="10" height="10" class="emb-curve" />
    <rect x="49" y="73" width="10" height="10" class="emb-curve" />
    <rect x="61" y="61" width="10" height="10" class="emb-curve" />
    <rect x="73" y="49" width="10" height="10" class="emb-curve" />
    <rect x="85" y="37" width="10" height="10" class="emb-curve" />
    <rect x="97" y="25" width="10" height="10" class="emb-curve" />
    <rect x="109" y="25" width="10" height="10" class="emb-curve" />
    <rect x="121" y="13" width="10" height="10" class="emb-curve" />
    <rect x="133" y="13" width="10" height="10" class="emb-curve" />
    <rect x="145" y="25" width="10" height="10" class="emb-curve" />
    <rect x="157" y="25" width="10" height="10" class="emb-curve" />
    <rect x="169" y="37" width="10" height="10" class="emb-curve" />
    <rect x="181" y="49" width="10" height="10" class="emb-curve" />
    <rect x="193" y="61" width="10" height="10" class="emb-curve" />
    <rect x="205" y="73" width="10" height="10" class="emb-curve" />
    <rect x="217" y="85" width="10" height="10" class="emb-curve" />
    <rect x="217" y="97" width="10" height="10" class="emb-curve" />
  </svg>`,

  // nabla 算子：点阵三角轮廓 + 短散射箭头
  nabla: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="121" y="37" width="10" height="10" class="emb-nabla" />
    <rect x="109" y="49" width="10" height="10" class="emb-nabla" />
    <rect x="133" y="49" width="10" height="10" class="emb-nabla" />
    <rect x="97" y="61" width="10" height="10" class="emb-nabla" />
    <rect x="145" y="61" width="10" height="10" class="emb-nabla" />
    <rect x="85" y="73" width="10" height="10" class="emb-nabla" />
    <rect x="157" y="73" width="10" height="10" class="emb-nabla" />
    <rect x="73" y="85" width="10" height="10" class="emb-nabla" />
    <rect x="169" y="85" width="10" height="10" class="emb-nabla" />
    <rect x="61" y="97" width="10" height="10" class="emb-nabla" />
    <rect x="181" y="97" width="10" height="10" class="emb-nabla" />
    <path d="M50 112 L 192 112" class="emb-axis" />
    <path d="M120 34 L120 14 M115 20 L120 13 L125 20" class="emb-flux" />
    <path d="M78 100 L48 114 M54 107 L47 115 L56 118" class="emb-flux" />
    <path d="M162 100 L192 114 M186 107 L193 115 L184 118" class="emb-flux" />
    <path d="M100 118 L90 140 M90 132 L89 141 L97 138" class="emb-flux" />
    <path d="M140 118 L150 140 M143 138 L151 141 L150 132" class="emb-flux" />
  </svg>`,

  // 计算图：方块节点 + 直线 + dashed 框圈注
  graph: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="35" y="45" width="14" height="14" class="emb-node" />
    <rect x="35" y="103" width="14" height="14" class="emb-node" />
    <rect x="115" y="51" width="14" height="14" class="emb-node" />
    <rect x="115" y="97" width="14" height="14" class="emb-node acc" />
    <rect x="191" y="71" width="18" height="18" class="emb-node out" />
    <path d="M49 55 L115 58 M49 107 L115 104" class="emb-edge" />
    <path d="M129 61 L191 78 M129 101 L191 84" class="emb-edge" />
    <rect x="96" y="78" width="52" height="52" class="emb-ring" />
    <text x="122" y="158" text-anchor="middle" class="emb-hand-note">bwd</text>
  </svg>`,

  // 点阵经纬球 + 航线点链
  globe: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="177" y="75" width="10" height="10" class="emb-globe" />
    <rect x="172" y="99" width="10" height="10" class="emb-globe" />
    <rect x="159" y="119" width="10" height="10" class="emb-globe" />
    <rect x="139" y="132" width="10" height="10" class="emb-globe" />
    <rect x="115" y="137" width="10" height="10" class="emb-globe" />
    <rect x="91" y="132" width="10" height="10" class="emb-globe" />
    <rect x="71" y="119" width="10" height="10" class="emb-globe" />
    <rect x="58" y="99" width="10" height="10" class="emb-globe" />
    <rect x="53" y="75" width="10" height="10" class="emb-globe" />
    <rect x="58" y="51" width="10" height="10" class="emb-globe" />
    <rect x="71" y="31" width="10" height="10" class="emb-globe" />
    <rect x="91" y="18" width="10" height="10" class="emb-globe" />
    <rect x="115" y="13" width="10" height="10" class="emb-globe" />
    <rect x="139" y="18" width="10" height="10" class="emb-globe" />
    <rect x="159" y="31" width="10" height="10" class="emb-globe" />
    <rect x="172" y="51" width="10" height="10" class="emb-globe" />
    <ellipse cx="120" cy="80" rx="62" ry="20" class="emb-lat" />
    <path d="M76 54 A 44 13 0 0 1 164 54" class="emb-lat" />
    <path d="M76 106 A 44 13 0 0 0 164 106" class="emb-lat" />
    <path d="M120 18 L120 142" class="emb-lon" />
    <rect x="67" y="100" width="8" height="8" class="emb-pin" />
    <rect x="74" y="93" width="8" height="8" class="emb-route" />
    <rect x="98" y="80" width="8" height="8" class="emb-route" />
    <rect x="122" y="66" width="8" height="8" class="emb-route" />
    <rect x="146" y="53" width="8" height="8" class="emb-route" />
    <rect x="169" y="42" width="8" height="8" class="emb-route" />
    <rect x="173" y="44" width="8" height="8" class="emb-pin" />
  </svg>`,

  // 自注意力：token 矩阵 + 直连线
  attn: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="28" y="118" width="26" height="26" class="emb-token" />
    <rect x="62" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="118" width="26" height="26" class="emb-token hit" />
    <rect x="130" y="118" width="26" height="26" class="emb-token" />
    <rect x="164" y="118" width="26" height="26" class="emb-token" />
    <rect x="96" y="26" width="26" height="26" class="emb-token q" />
    <path d="M109 52 L44 118 M109 52 L76 118 M109 52 L174 118" class="emb-link" />
    <path d="M109 52 L109 118" class="emb-link strong" />
    <path d="M109 52 L141 118" class="emb-link" />
  </svg>`,

  // 粗笔 λ（fill 厚条）+ 归约注记
  lambda: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <rect x="142" y="16" width="12" height="46" class="emb-lambda" />
    <polygon points="148,54 160,54 104,142 90,142" class="emb-lambda" />
    <polygon points="154,54 166,54 178,142 164,142" class="emb-lambda" />
    <text x="36" y="42" class="emb-hand-note">λx.x</text>
  </svg>`,

  // 像素书（默认徽记）：细线外框 + 方块页行
  book: `<svg class="emblem-svg" viewBox="0 0 240 160" fill="none" aria-hidden="true">
    <path d="M120 44 C 96 28, 60 26, 34 34 L 34 122 C 60 114, 96 116, 120 130 C 144 116, 180 114, 206 122 L 206 34 C 180 26, 144 28, 120 44 Z M120 44 L 120 130" class="emb-book" />
    <rect x="52" y="54" width="9" height="9" class="emb-lines" /><rect x="65" y="54" width="9" height="9" class="emb-lines" /><rect x="78" y="54" width="9" height="9" class="emb-lines" /><rect x="91" y="54" width="9" height="9" class="emb-lines" />
    <rect x="52" y="70" width="9" height="9" class="emb-lines" /><rect x="65" y="70" width="9" height="9" class="emb-lines" /><rect x="78" y="70" width="9" height="9" class="emb-lines" />
    <rect x="52" y="86" width="9" height="9" class="emb-lines" /><rect x="65" y="86" width="9" height="9" class="emb-lines" />
    <rect x="139" y="54" width="9" height="9" class="emb-lines" /><rect x="152" y="54" width="9" height="9" class="emb-lines" /><rect x="165" y="54" width="9" height="9" class="emb-lines" /><rect x="178" y="54" width="9" height="9" class="emb-lines" />
    <rect x="139" y="70" width="9" height="9" class="emb-lines" /><rect x="152" y="70" width="9" height="9" class="emb-lines" /><rect x="165" y="70" width="9" height="9" class="emb-lines" />
    <rect x="139" y="86" width="9" height="9" class="emb-lines" /><rect x="152" y="86" width="9" height="9" class="emb-lines" />
  </svg>`,
};
