// 专题目录。仅为已发布的项目提供链接。
export interface FieldBook {
  title: string;
  tagline: string;
  href?: string;      // 独立仓库的项目页
  mathBook?: string;  // 可选的本地 Quarto 预览，目录位于 public/math-books/
  date?: string;
}

export interface Field {
  key: 'math' | 'physics' | 'code' | (string & {});
  name: string;
  hand: string;       // 手写体英文小标
  motto: string;      // 领域一句话
  now: string;        // 书架导读
  books: FieldBook[];
  emblem?: 'riemann' | 'nabla' | 'graph' | 'globe' | 'attn' | 'lambda';   // 落地页徽记；不配则回退为手绘书
}

export const fields: Field[] = [
  {
    key: 'math',
    name: '数学',
    hand: 'math —',
    motto: '信号分析、微积分与机器学习的数学基础。',
    now: '四组讲义，每组十讲，可独立阅读。',
    emblem: 'riemann',
    books: [
      {
        title: '从复数到傅里叶变换',
        tagline: '用复数表示旋转，把一段信号分解成不同频率的波，再用快速傅里叶变换减少计算量。',
        mathBook: 'complex_to_fft',
        date: '2026',
      },
      {
        title: '微积分的物理地图',
        tagline: '用导数刻画速度的变化，用积分计算位移、变力做的功和穿过曲面的通量。',
        mathBook: 'calculus_for_phiysics',
        date: '2026',
      },
      {
        title: '矩阵微分',
        tagline: '以线性回归为例，逐步推导标量损失对矩阵的梯度，说明转置在推导中的由来。',
        mathBook: 'matrix-differentials',
        date: '2026',
      },
      {
        title: 'Little Math for RL',
        tagline: '从马尔可夫决策过程和贝尔曼方程出发，推导策略梯度，比较几种估计优势函数的方法。',
        mathBook: 'little-math-for-rl',
        date: '2026',
      },
    ],
  },
  {
    key: 'physics',
    name: '物理',
    hand: 'physics —',
    motto: '从经典力学到连续场。',
    now: '两组笔记分别按数学工具和教材章节组织。',
    emblem: 'nabla',
    books: [
      {
        title: 'nabla 算子的深刻理解',
        tagline: '同一个微分算子作用于标量场和矢量场，分别得到梯度、散度和旋度。',
      },
      {
        title: '朗道十卷重学记录',
        tagline: '按《理论物理学教程》的卷次整理核心假设、公式推导和习题解法。',
      },
    ],
  },
  {
    key: 'code',
    name: '系统设计',
    hand: 'systems —',
    motto: '从源码理解系统设计。',
    now: '一个终端模拟器，一个自动微分框架。',
    emblem: 'graph',
    books: [
      {
        title: 'mini-term',
        tagline: '用 Python 和 SDL2 实现终端模拟器。按键经伪终端送到 Shell，返回的字节流经解析后逐格绘制到窗口。',
        href: 'https://dontreadthisline.github.io/mini-term/',
        date: '2026',
      },
      {
        title: 'tinyautograd',
        tagline: '在 MLX 上实现反向自动微分。计算图记录张量之间的依赖，反向遍历时累加各条路径传回的梯度。',
        href: 'https://dontreadthisline.github.io/tinyautograd/',
        date: '2026',
      },
    ],
  },
  {
    key: 'map',
    name: '地图',
    hand: 'maps —',
    motto: '地图上的位置、距离与路径。',
    now: '前两册介绍空间索引和格网，后四个项目分别讨论交通事件、路径规划、反向地理编码和等距线。',
    emblem: 'globe',
    books: [
      {
        title: '索引大地',
        tagline: '以范围查询和最近邻搜索为例，比较四叉树、KD 树和 R 树划分空间与排除候选的方式。',
        href: 'https://dontreadthisline.github.io/index-lectures/',
        date: '2026',
      },
      {
        title: '铺满地球',
        tagline: '比较地图瓦片、Geohash 和 H3 的网格划分，解释位置编码、层级关系和邻格查找。',
        href: 'https://dontreadthisline.github.io/grid-lectures/',
        date: '2026',
      },
      {
        title: 'event-platform',
        tagline: '交通事件的上报与核实。按时间和位置合并重复报告，结合途经司机的反馈，筛选沿途仍然有效的事件。',
        href: 'https://dontreadthisline.github.io/event-platform/',
        date: '2026',
      },
      {
        title: 'go-osr',
        tagline: '用 Go 实现路网寻路。将起终点匹配到道路，比较最短距离与最低时间成本两种路线，再从路口分支生成导航信息。',
        href: 'https://dontreadthisline.github.io/go-osr/',
        date: '2026',
      },
      {
        title: 'rgeo',
        tagline: '把经纬度转换为地名和地址。用空间索引查找附近的道路、建筑和商户，再结合距离与包含关系排列候选。',
        href: 'https://dontreadthisline.github.io/rgeo/',
        date: '2026',
      },
      {
        title: 'isodistance',
        tagline: '给定出发点和骑行里程，沿路网求出恰好到达里程上限的位置，比较按方向采样和逐条道路搜索的漏点情况。',
        href: 'https://dontreadthisline.github.io/isodistance/',
        date: '2026',
      },
    ],
  },
  {
    key: 'llm',
    name: 'LLM',
    hand: 'llm —',
    motto: '语言模型的原理与应用。',
    now: '课程实验与编程实践。',
    emblem: 'attn',
    books: [
      {
        title: 'ai-project-genesis',
        tagline: '用可复现的实验串起概率模型、语言模型训练和智能体的强化学习。',
      },
      {
        title: '与模型协作的流水账',
        tagline: '记录在 Claude Code 中组织项目上下文、接入工具和核验代码改动的方法。',
      },
    ],
  },
  {
    key: 'fp',
    name: '函数式',
    hand: 'fp —',
    motto: '用函数描述计算。',
    now: '计算模型与程序设计。',
    emblem: 'lambda',
    books: [
      {
        title: 'λ 演算与组合子',
        tagline: '从变量、函数抽象和应用三种表达式出发，推演替换与归约，再用组合子表达同样的计算。',
      },
      {
        title: 'SICP 重读',
        tagline: '重读《计算机程序的构造和解释》，比较过程抽象、数据抽象和解释器对同一程序的不同描述。',
      },
    ],
  },
];
