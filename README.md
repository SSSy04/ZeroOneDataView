# ZeroOneDataView - 零壹数据可视化大屏

![Vue](https://img.shields.io/badge/Vue-3.x-42b883?logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-6.x-3178c6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.x-646cff?logo=vite)
![ECharts](https://img.shields.io/badge/ECharts-5.x-aa344d?logo=echarts)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-06b6d4?logo=tailwindcss)

<p align="center">
  <img src="./example.png" alt="项目主视觉大屏" width="80%">
</p>

## 项目简介

ZeroOneDataView（零壹数据可视化大屏）是一款面向数据可视化场景的现代化前端大屏项目。项目基于 **Vite + Vue 3 (Composition API) + TypeScript + ECharts 5 + Tailwind CSS** 技术栈构建，致力于打造高性能、可扩展、易维护的数据可视化解决方案。

项目采用**渐进式开发策略**：前期使用 Mock 数据完成可视化组件与交互逻辑的搭建，同时预留标准 API 接口层，支持后续无缝对接真实后端服务。内置完善的**自适应缩放系统**，确保大屏在不同分辨率与尺寸的屏幕上均能保持最佳展示效果。

## 核心特性

| 特性                   | 说明                                                         |
| :--------------------- | :----------------------------------------------------------- |
| 📐**自适应缩放** | 基于 ResizeObserver + 自适应 Hook 实现，自动适配容器尺寸变化 |
| 🧩**模块化规范** | 组件按业务域拆分，图表、视图、服务、工具函数分层清晰         |
| 🔌**渐进式开发** | 预留 API 接口层，前期 Mock 驱动，后期平滑切换真实接口        |
| 📝**日志系统**   | 内置统一 Logger 插件，支持生命周期、接口请求、异常捕获日志   |
| 🧪**测试系统**   | 集成 Vitest + Vue Test Utils，保障核心逻辑与工具函数稳定性   |
| 🎨**主题定制**   | 统一的配色、字体、圆角、阴影设计规范，支持暗色科技风主题     |

## 目录结构

```
ZeroOneDataView/
├── index.html                  # 应用入口 HTML
├── package.json                # 项目依赖与脚本配置
├── vite.config.ts              # Vite 构建配置
├── tsconfig.json               # TypeScript 根配置
├── eslint.config.ts            # ESLint 代码规范
├── src/
│   ├── main.ts                 # 应用主入口
│   ├── App.vue                 # 根组件
│   ├── styles.css              # 全局样式（Tailwind + 自定义）
│   ├── assets/                 # 静态资源（图片、字体、SVG 等）
│   ├── components/             # 全局公共组件
│   │   └── PanelCard.vue       # 大屏卡片容器组件
│   ├── views/                  # 页面视图
│   │   └── DataView/
│   │       ├── index.vue       # 数据视图主页面
│   │       └── sub-charts/     # 子图表组件
│   │           ├── PieChart.vue      # 环形图
│   │           ├── BarChart.vue      # 柱状图
│   │           ├── LineChart.vue     # 折线图
│   │           └── RadarChart.vue    # 雷达图
│   ├── plugins/                # 插件系统
│   │   └── logger.ts           # 统一日志插件
│   ├── router/                 # 路由配置
│   │   └── index.ts
│   ├── services/               # 数据服务层（API 接口 + Mock 数据）
│   │   ├── api.ts              # API 请求封装
│   │   └── mock.ts             # Mock 数据
│   ├── store/                  # 状态管理（Pinia）
│   │   └── index.ts
│   ├── types/                  # TypeScript 类型定义
│   │   └── dashboard.ts
│   ├── utils/                  # 工具函数库
│   │   ├── autoscale.ts        # 自适应缩放工具
│   │   ├── debounce.ts         # 防抖工具
│   │   └── format.ts           # 数据格式化工具
│   └── tests/                  # 单元测试与 E2E 测试
│       └── utils/
│           └── autoscale.test.ts
└── dist/                       # 构建产物目录
```

## 如何运行

### 环境要求

- Node.js >= 18.x
- npm >= 9.x 或 pnpm >= 8.x

### 克隆项目

```bash
git clone https://github.com/your-org/ZeroOneDataView.git
cd ZeroOneDataView
```

### 安装依赖

```bash
npm install
```

### 本地开发

```bash
npm run dev
```

浏览器自动打开 `http://localhost:5173`，即可预览大屏效果。

### 构建生产版本

```bash
npm run build
```

构建产物将输出至 `dist/` 目录，可部署至任意静态服务器。

### 其他命令

| 命令                   | 说明                   |
| :--------------------- | :--------------------- |
| `npm run lint`       | 执行 ESLint 代码检查   |
| `npm run test`       | 执行单元测试（Vitest） |
| `npm run test:watch` | 监听模式运行测试       |
| `npm run preview`    | 本地预览构建产物       |

## 技术栈

- **构建工具**：Vite 8.x
- **前端框架**：Vue 3.5+（Composition API / `<script setup>`）
- **开发语言**：TypeScript 6.x
- **可视化引擎**：ECharts 5.6
- **样式方案**：Tailwind CSS 4.x
- **状态管理**：Pinia 3.x
- **路由管理**：Vue Router 4.x
- **HTTP 客户端**：Axios 1.x
- **测试框架**：Vitest + Vue Test Utils
- **代码规范**：ESLint + Prettier

## 许可证

MIT
