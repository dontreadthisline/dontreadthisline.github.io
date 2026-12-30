// 作品索引数据。
// 站内作品页：在 src/pages/works/<slug>/ 手写页面，href 填 /works/<slug>/
// 外部作品（如部署在别的仓库 Pages 的项目页）：href 直接填外链。
export interface Work {
  title: string;
  tagline: string;
  lang: string;
  lines: string;
  status: '写着呢' | '读完了' | '弃坑';
  date: string;
  repo?: string;
  href: string;
}

export const works: Work[] = [];
