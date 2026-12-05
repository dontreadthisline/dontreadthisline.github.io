// terminal 主题 — 长期开着的终端会话（深底磷光绿 + 全站等宽 + CRT）。
// CSS 三件套（tokens / elements / prose）由 layouts/Base.astro 静态引入；
// SVG 资产（emblems / icons）由组件按需引入。
// 换主题：改 Base.astro 的三行 CSS import 与 SVG 资产 import。
export const THEME = 'terminal';

export { emblems } from './emblems';
export type { EmblemKey } from './emblems';
export { navIcons, brandWave, underlineWave, miniGraph, scribbles } from './icons';
