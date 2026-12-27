// 每本书添加一个 PDF 地址。书名取文件名，可用 { title, href } 自定。
export const books: (string | { title: string; href: string })[] = [];

export function volume(item: (typeof books)[number]) {
  const href = typeof item === 'string' ? item : item.href;
  const url = new URL(href, 'https://dontreadthisline.github.io');
  if (!['https:', 'http:'].includes(url.protocol) || !href.trim())
    throw new Error('书籍链接需要使用 HTTP(S) 或站内路径');
  const filename = decodeURIComponent(url.pathname.split('/').pop() || '');
  const title = typeof item === 'string' ? filename.replace(/\.pdf$/i, '') : item.title;
  return { title: title || 'PDF', href: url.href };
}
