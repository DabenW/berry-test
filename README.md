# Berry Test Dashboard

一个基于 Remix 构建的现代化仪表板应用，提供完整的用户认证、数据可视化和主题定制功能。

## ✨ 主要特性

- 🔐 **完整认证系统** - 登录/注册功能
- 📊 **数据可视化** - 多种图表组件（柱状图、折线图、面积图）
- 🎨 **主题定制** - 支持深色/浅色主题切换
- 📱 **响应式设计** - 适配各种屏幕尺寸
- 🚀 **现代化技术栈** - Remix + React + Material-UI
- 📈 **仪表板组件** - 收益卡片、订单统计、增长分析

## 🛠️ 技术栈

- **前端框架**: Remix + React
- **样式系统**: SCSS + Material-UI
- **图表库**: Chart.js / Recharts
- **图标**: Material Icons + Tabler Icons
- **状态管理**: Redux
- **路由**: Remix 路由系统

## 📁 项目结构

```
app/
├── components/           # 可复用组件
│   ├── authentication/ # 认证相关组件
│   ├── dashboard/      # 仪表板组件
│   └── ui-component/   # UI基础组件
├── layout/             # 布局组件
│   ├── MainLayout/     # 主布局
│   └── MinimalLayout/  # 简约布局
├── routes/             # 路由页面
├── themes/             # 主题配置
├── store/              # 状态管理
└── styles/             # 样式文件
```

## 🚀 快速开始

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

应用将在 http://localhost:3000 启动，支持热重载。

### 生产构建

```bash
npm run build
```

### 启动生产服务

```bash
npm start
```

## 📋 功能模块

### 🔐 认证模块
- 用户登录/注册
- 密码强度验证
- 认证状态管理

### 📊 仪表板
- **收益卡片**: 显示收益统计和趋势
- **订单分析**: 月度和年度订单数据可视化
- **增长图表**: 业务增长趋势分析
- **热门数据**: 热门商品/服务统计

### 🎨 主题系统
- 明暗主题切换
- 自定义调色板
- 响应式布局适配

### 🧩 组件库
- **卡片组件**: MainCard, SubCard, AuthCard
- **加载组件**: Skeleton, Loader
- **导航组件**: Sidebar, Header, Breadcrumbs
- **动画组件**: AnimateButton, Transitions

## 🔧 配置说明

### 主题配置
主题相关配置位于 `app/themes/` 目录：
- `palette.js` - 调色板配置
- `typography.js` - 字体配置
- `compStyleOverride.js` - 组件样式覆盖

### 路由配置
路由配置位于 `app/routes/` 目录，使用 Remix 文件系统路由。

### 状态管理
使用 Redux 进行状态管理，配置文件在 `app/store/` 目录。

## 📱 页面展示

- **仪表板** (`/dashboard`) - 主要数据展示页面
- **登录页** (`/pages/login`) - 用户登录
- **注册页** (`/pages/register`) - 用户注册
- **示例页** (`/sample-page`) - 功能展示页面

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🔗 相关链接

- [Remix 文档](https://remix.run/docs)
- [React 文档](https://reactjs.org/docs)
- [Material-UI 文档](https://mui.com/)

## 📞 联系方式

如有问题或建议，欢迎通过以下方式联系：
- 提交 Issue
- 发起 Pull Request
- 邮件联系
