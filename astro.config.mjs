import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// site 占位，部署前改成你的真实域名（GitHub Pages 就是 https://<user>.github.io）
export default defineConfig({
  site: 'https://dontreadthisline.github.io',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      // 双主题：浅色主题用 light 字面值，深色主题用 --shiki-dark 变量覆盖
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
