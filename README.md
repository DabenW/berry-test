# Berry 管理仪表板

一个基于 **React Remix** 和 **Material-UI** 构建的现代化管理仪表板应用，提供美观的用户界面和完整的管理功能。

## ✨ 功能特性

- 🎨 **现代化设计** - 基于 Material-UI 的精美界面设计
- 📊 **数据可视化** - 集成 ApexCharts 图表库，支持多种图表类型
- 🔐 **完整认证系统** - 包含登录、注册功能
- 📱 **响应式布局** - 适配不同设备屏幕尺寸
- 🎭 **动画效果** - 使用 Framer Motion 提供流畅的动画体验
- 🎯 **状态管理** - 基于 Redux 的全局状态管理
- 🛠️ **开发工具** - ESLint、Prettier 代码规范化工具

## 🛠️ 技术栈

### 前端框架
- **Remix** - 全栈 React 框架
- **React 18** - 用户界面库
- **Material-UI (MUI)** - React UI 组件库

### 状态管理
- **Redux** - 状态管理
- **React Redux** - React 绑定

### 图表和动画
- **ApexCharts** - 数据可视化图表库
- **Framer Motion** - React 动画库

### 表单处理
- **Formik** - 表单管理
- **Yup** - 表单验证

### 样式
- **Sass** - CSS 预处理器
- **Emotion** - CSS-in-JS 库

## 🚀 快速开始

### 环境要求

- Node.js >= 14
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

启动开发服务器，支持热重载。应用将在 `http://localhost:3000` 运行。

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

### 其他脚本

```bash
# 类型检查
npm run typecheck

# Sass 监听模式
npm run sass
```

## 📁 项目结构

```
app/
├── components/           # 可复用组件
│   ├── authentication/  # 认证相关组件
│   ├── dashboard/       # 仪表板组件
│   └── ui-component/    # UI 基础组件
├── layout/              # 布局组件
│   ├── MainLayout/      # 主布局
│   └── MinimalLayout/   # 最小布局
├── routes/              # 路由页面
│   ├── dashboard/       # 仪表板页面
│   └── pages/          # 其他页面
├── themes/              # 主题配置
├── store/               # Redux 状态管理
├── styles/              # 样式文件
├── utils/               # 工具函数
├── hooks/               # 自定义 Hooks
├── menu-items/          # 菜单配置
└── assets/              # 静态资源
```

## 🎨 主要功能模块

### 认证系统
- 用户登录 (`/pages/login`)
- 用户注册 (`/pages/register`)
- 认证状态管理

### 仪表板
- 数据总览卡片
- 收入统计图表
- 增长趋势分析
- 订单统计

### UI 组件
- 主要卡片组件
- 二级卡片组件
- 头像组件
- 面包屑导航
- 加载器和骨架屏

## 🎯 主要页面

- **仪表板** (`/dashboard`) - 数据总览和图表展示
- **登录页面** (`/pages/login`) - 用户登录
- **注册页面** (`/pages/register`) - 用户注册
- **示例页面** (`/sample-page`) - 功能演示

## 🔧 开发指南

### 代码规范
项目使用 ESLint 和 Prettier 确保代码质量：

```bash
# 自动格式化会在开发过程中进行
# 代码提交前会自动进行格式检查
```

### 样式开发
- 使用 Sass 进行样式开发
- 支持主题定制
- 响应式设计

### 状态管理
- 使用 Redux 管理全局状态
- 在 `app/store/` 目录下定义 reducers 和 actions

## 📦 部署

### 传统部署
1. 构建项目：`npm run build`
2. 上传 `build/` 和 `public/build/` 目录
3. 启动生产服务器

### 使用模板部署
```bash
cd ..
npx create-remix@latest
cd my-new-remix-app
rm -rf app
cp -R ../berry-test/app app
```

## 📄 许可证

本项目为私有项目，请勿未经授权使用或分发。

## 🤝 贡献

欢迎提交 Issues 和 Pull Requests 来改进项目。

---

如有任何问题，请联系项目维护者。
