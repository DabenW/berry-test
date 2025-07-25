# Berry Dashboard - Remix 版本

一个基于 Remix 和 Material-UI 构建的现代化管理后台模板，提供了完整的仪表板解决方案。

## 🚀 功能特性

- ✨ **现代化设计** - 基于 Material Design 规范的精美界面
- 📊 **丰富图表** - 集成 ApexCharts 提供多种图表组件  
- 🔐 **完整认证** - 包含登录、注册页面及表单验证
- 🎨 **主题定制** - 支持浅色/深色主题切换
- 📱 **响应式布局** - 完美适配桌面端和移动端
- 🔧 **组件化开发** - 丰富的可复用 UI 组件库
- ⚡ **高性能** - 基于 Remix 的服务端渲染
- 🎭 **流畅动画** - 集成 Framer Motion 动画效果

## 🛠️ 技术栈

- **前端框架**: [Remix](https://remix.run/) + React 18
- **UI 组件库**: [Material-UI (MUI)](https://mui.com/)
- **图表库**: [ApexCharts](https://apexcharts.com/)
- **状态管理**: Redux + React-Redux
- **表单处理**: Formik + Yup
- **样式方案**: Sass + Emotion
- **动画库**: Framer Motion
- **图标库**: Tabler Icons + Material Icons

## 📦 安装使用

### 环境要求

- Node.js >= 14
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发环境

启动开发服务器：

```bash
npm run dev
```

应用将在 `http://localhost:3000` 启动，支持热重载。

### 生产构建

构建生产版本：

```bash
npm run build
```

启动生产服务器：

```bash
npm start
```

### 其他命令

```bash
# 类型检查
npm run typecheck

# Sass 编译监听
npm run sass
```

## 📁 项目结构

```
app/
├── components/           # 可复用组件
│   ├── authentication/  # 认证相关组件
│   ├── dashboard/       # 仪表板组件
│   └── ui-component/    # 基础 UI 组件
├── layout/              # 布局组件
│   ├── MainLayout/      # 主布局
│   └── MinimalLayout/   # 最小布局
├── routes/              # 路由页面
│   ├── dashboard/       # 仪表板页面
│   └── pages/           # 其他页面
├── store/               # Redux 状态管理
├── themes/              # 主题配置
├── styles/              # 样式文件
└── utils/               # 工具函数
```

## 🎨 主要功能模块

### 仪表板
- 数据概览卡片
- 收益统计图表
- 增长趋势分析
- 订单统计图表

### 认证系统
- 用户登录页面
- 用户注册页面
- 表单验证功能

### UI 组件
- 卡片组件
- 加载组件
- 面包屑导航
- 动画按钮
- 头像组件

### 布局系统
- 响应式侧边栏
- 顶部导航栏
- 通知中心
- 用户档案区

## 🔧 自定义配置

### 主题定制

在 `app/themes/` 目录下可以自定义：
- 调色板 (`palette.js`)
- 字体设置 (`typography.js`)
- 组件样式覆盖 (`compStyleOverride.js`)

### 菜单配置

在 `app/menu-items/` 目录下可以配置侧边栏菜单结构。

### 路由配置

基于 Remix 的文件系统路由，在 `app/routes/` 目录下添加页面。

## 🚀 部署指南

### 自托管部署

应用内置了生产就绪的 Remix 服务器，确保部署以下文件：

- `build/` - 服务端构建文件
- `public/build/` - 客户端资源文件

### 使用模板部署

可以使用 Remix 官方提供的部署模板：

```bash
cd ..
npx create-remix@latest
cd my-new-remix-app
rm -rf app
cp -R ../berry-test/app app
```

## 📖 开发指南

### 添加新页面

1. 在 `app/routes/` 目录下创建新的路由文件
2. 在 `app/menu-items/` 中添加菜单项
3. 根据需要创建对应的组件

### 添加新组件

1. 在相应的组件目录下创建组件文件
2. 遵循现有的组件结构和命名规范
3. 使用 Material-UI 的主题系统

### 样式开发

- 使用 Sass 进行样式开发
- 主题变量定义在 `app/styles/_themes-vars.module.scss`
- 组件样式优先使用 MUI 的 `sx` 属性

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目。

## 📄 许可证

本项目仅供学习和开发使用。

## 🔗 相关链接

- [Remix 官方文档](https://remix.run/docs)
- [Material-UI 文档](https://mui.com/)
- [ApexCharts 文档](https://apexcharts.com/docs/)
- [Framer Motion 文档](https://www.framer.com/motion/)
