import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// site 占位，部署前改成你的真实域名（GitHub Pages 就是 https://<user>.github.io）
export default defineConfig({
  // Keep the bottom gallery navigation reachable in the mobile preview.
  devToolbar: { enabled: false },
  site: 'https://dontreadthisline.github.io',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      // 双主题：浅色主题用 light 字面值，深色主题用 --shiki-dark 变量覆盖
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
