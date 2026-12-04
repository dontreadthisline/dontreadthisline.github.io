// sketch 主题 — 手绘墨蓝风格（本站初始主题）。
// CSS 三件套（tokens / elements / prose）由 layouts/Base.astro 静态引入；
// SVG 资产（emblems / icons）由组件按需引入。
// 换主题：复制本目录改写五件套，再改 Base.astro 的三行 CSS import。
export const THEME = 'sketch';

export { emblems } from './emblems';
export type { EmblemKey } from './emblems';
export { navIcons, brandWave, underlineWave, miniGraph, scribbles } from './icons';
