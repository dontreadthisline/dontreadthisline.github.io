// 三领域：聚合入口。书/长项目的实体住在各自独立仓库，
// 这里只登记条目和链接。没有实体的条目不编链接，落地页上诚实标"在攒"。
export interface FieldBook {
  title: string;
  tagline: string;
  href?: string;      // 独立仓库的项目页；没有则渲染为"在攒"
  mathBook?: string;  // 可选的本地 Quarto 预览，目录位于 public/math-books/
  date: string;
}

export interface Field {
  key: 'math' | 'physics' | 'code' | (string & {});
  name: string;
  hand: string;       // 手写体英文小标
  motto: string;      // 领域一句话
  now: string;        // 现在在学什么（落地页手写便签）
  books: FieldBook[];
  emblem?: 'riemann' | 'nabla' | 'graph' | 'globe' | 'attn' | 'lambda';   // 落地页徽记；不配则回退为手绘书
}

export const fields: Field[] = [
  {
    key: 'math',
    name: '数学',
    hand: 'math —',
    motto: '给工程问题找数学的根。',
    now: '每个专题十讲，可以从一个问题读起。',
    emblem: 'riemann',
    books: [
      {
        title: '从复数到傅里叶变换',
        tagline: '一声掌声只响一次，怎么会有那么多频率？',
        mathBook: 'complex_to_fft',
        date: '2026',
      },
      {
        title: '微积分的物理地图',
        tagline: '从车轮走过的路，到穿过一张网的水流。',
        mathBook: 'calculus_for_phiysics',
        date: '2026',
      },
      {
        title: '矩阵微分',
        tagline: '算预测时用的矩阵，求梯度时为什么翻了个面？',
        mathBook: 'matrix-differentials',
        date: '2026',
      },
      {
        title: 'Little Math for RL',
        tagline: '强化学习的数学基础。从打烊前的一份饭，讲到策略梯度和优势估计。',
        mathBook: 'little-math-for-rl',
        date: '2026',
      },
    ],
  },
  {
    key: 'physics',
    name: '物理',
    hand: 'physics —',
    motto: '重学一遍，这次按朗道的顺序。',
    now: '在挑第一块硬骨头：从 nabla 算子开始。',
    emblem: 'nabla',
    books: [
      {
        title: 'nabla 算子的深刻理解',
        tagline: '梯度、散度、旋度背后统一的那个东西',
        date: '计划中',
      },
      {
        title: '朗道十卷重学记录',
        tagline: '一卷一卷啃，一卷一卷记',
        date: '计划中',
      },
    ],
  },
  {
    key: 'code',
    name: '系统设计',
    hand: 'systems —',
    motto: '小而能读完的东西。',
    now: '终端、RAG、图桥、数字雨：小东西们排着队。',
    emblem: 'graph',
    books: [
      {
        title: 'mini-term',
        tagline: 'Python + SDL2 的最小终端模拟器：PTY、ANSI 解析、虚拟屏、渲染，约一千一百行，配双语设计之书',
        href: 'https://dontreadthisline.github.io/mini-term/',
        date: '2026',
      },
      {
        title: 'tinyautograd',
        tagline: 'MLX 之上约六百行的自动微分框架，配一本设计之书',
        href: 'https://dontreadthisline.github.io/tinyautograd/',
        date: '2026',
      },
      {
        title: 'vibe-neo-matrix',
        tagline: 'Matrix 数字雨 TUI：Rust + ratatui，还接了 Claude Code 会话',
        href: 'https://dontreadthisline.github.io/vibe-neo-matrix/',
        date: '2026',
      },
      {
        title: 'easy-img-claude',
        tagline: '给看不见图的 LLM 架桥：Claude Code 里的图转文工具',
        href: 'https://dontreadthisline.github.io/easy-img-claude/',
        date: '2026',
      },
      {
        title: 'vibe-vanilla-rag',
        tagline: '不靠框架的极简 RAG：向量 + BM25 + 实体图三路召回，加权融合后重排',
        href: 'https://dontreadthisline.github.io/vibe-vanilla-rag/',
        date: '2026',
      },
    ],
  },
  {
    key: 'map',
    name: '地图',
    hand: 'maps —',
    motto: '从一张街区图开始，看看地图怎样认路。',
    now: '前两册讲空间索引和格网。后面四个项目分别处理路况、寻路、地址和骑行距离。',
    emblem: 'globe',
    books: [
      {
        title: '索引大地',
        tagline: '找最近的十家店，哪些街区可以跳过？从一次邻近查询看四叉树、KD 树和 R 树怎样缩小搜索范围。',
        href: 'https://dontreadthisline.github.io/index-lectures/',
        date: '2026',
      },
      {
        title: '铺满地球',
        tagline: '地图放大一级，屏幕里换了哪些瓦片？沿着一条格网边界，看瓦片编号、Geohash 和 H3 怎样表示相邻的地方。',
        href: 'https://dontreadthisline.github.io/grid-lectures/',
        date: '2026',
      },
      {
        title: 'event-platform',
        tagline: '两位司机先后报了同一处施工。系统怎样合并上报，听取路过司机的反馈，又在什么时候撤下标记？',
        href: 'https://dontreadthisline.github.io/event-platform/',
        date: '2026',
      },
      {
        title: 'py-osr',
        tagline: '北街添了两条禁止机动车通行的步道。往西开的车仍走原路，路由器报出的里程却多了 444 米。用一份小地图复现这次变化。',
        href: 'https://dontreadthisline.github.io/py-osr/',
        date: '2026',
      },
      {
        title: 'rgeo',
        tagline: '从市场天井向东走五米，定位就从书亭变成了市场。到第二十米才碰到墙。把这段路上的地址、距离和得分画在一起。',
        href: 'https://dontreadthisline.github.io/rgeo/',
        date: '2026',
      },
      {
        title: 'isodistance',
        tagline: '从北京一处街口出发，沿路骑三公里。每五度选一个目的地，截出 23 个点。逐街检查，找到 181 个。两份记录可以叠在图上看。',
        href: 'https://dontreadthisline.github.io/isodistance/',
        date: '2026',
      },
    ],
  },
  {
    key: 'llm',
    name: 'LLM',
    hand: 'llm —',
    motto: '理解它，才配得上使唤它。',
    now: '在攒：把用过的模型、工具与工作流写成一本手册。',
    emblem: 'attn',
    books: [
      {
        title: 'ai-project-genesis',
        tagline: '实验驱动的 AI 课程：从概率基础到 Agentic RL（教材 + 实验代码 + Quarto 主题）',
        date: '计划中',
      },
      {
        title: '与模型协作的流水账',
        tagline: 'Claude Code 的上下文编排、工具桥与验证闭环',
        date: '计划中',
      },
    ],
  },
  {
    key: 'fp',
    name: '函数式',
    hand: 'fp —',
    motto: '先把状态赶出去，再谈正确性。',
    now: '在挑第一块硬骨头：λ 演算还是 SICP。',
    emblem: 'lambda',
    books: [
      {
        title: 'λ 演算与组合子',
        tagline: '从三条公理开始的计算模型',
        date: '计划中',
      },
      {
        title: 'SICP 重读',
        tagline: '用函数式的眼光重看一遍抽象',
        date: '计划中',
      },
    ],
  },
];
