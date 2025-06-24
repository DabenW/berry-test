# Berry - Material UI Remix Admin Dashboard

<div align="center">
  <img src="app/assets/images/logo.svg" alt="Berry Logo" width="120" height="120">
  
  <h3>现代化的 React 管理仪表板模板</h3>
  
  [![Node.js](https://img.shields.io/badge/Node.js-14+-green.svg)](https://nodejs.org/)
  [![Remix](https://img.shields.io/badge/Remix-1.13+-blue.svg)](https://remix.run/)
  [![Material-UI](https://img.shields.io/badge/Material--UI-5.11+-blue.svg)](https://mui.com/)
  [![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
</div>

## 📋 项目介绍

Berry 是一个基于 Remix 和 Material-UI 构建的现代化管理仪表板模板。它提供了完整的管理界面组件、认证系统和响应式设计，适用于快速构建管理后台应用。

## ✨ 主要特性

- 🚀 **基于 Remix** - 使用最新的 Remix 全栈框架
- 🎨 **Material-UI 5** - 现代化的 UI 组件库
- 📊 **丰富的图表** - 集成 ApexCharts 图表组件
- 🔐 **完整认证系统** - 登录、注册页面
- 📱 **响应式设计** - 适配移动端和桌面端
- 🎯 **TypeScript 支持** - 类型安全的开发体验
- ⚡ **性能优化** - 服务端渲染和优化加载
- 🎨 **主题定制** - 支持深色/浅色主题切换
- 📦 **组件化架构** - 高度可复用的组件设计

## 🛠️ 技术栈

### 核心框架
- **[Remix](https://remix.run/)** - 全栈 React 框架
- **[React 18](https://reactjs.org/)** - 用户界面构建库
- **[Material-UI 5](https://mui.com/)** - React UI 组件库

### 状态管理
- **[Redux](https://redux.js.org/)** - 状态管理
- **[React Redux](https://react-redux.js.org/)** - React Redux 绑定

### 动画和交互
- **[Framer Motion](https://www.framer.com/motion/)** - 动画库
- **[ApexCharts](https://apexcharts.com/)** - 图表库

### 表单处理
- **[Formik](https://formik.org/)** - 表单构建和验证
- **[Yup](https://github.com/jquense/yup)** - 模式验证

### 样式处理
- **[Emotion](https://emotion.sh/)** - CSS-in-JS 库
- **[Sass](https://sass-lang.com/)** - CSS 预处理器

## 📦 安装和运行

### 环境要求

- Node.js 14.0 或更高版本
- npm 或 yarn 包管理器

### 快速开始

1. **克隆项目**
   ```bash
   git clone https://github.com/your-username/berry-remix-admin.git
   cd berry-remix-admin
   ```

2. **安装依赖**
   ```bash
   npm install
   # 或者
   yarn install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   # 或者
   yarn dev
   ```

4. **打开浏览器**
   
   访问 [http://localhost:3000](http://localhost:3000) 查看应用

### 可用脚本

- `npm run dev` - 启动开发服务器（包含 Sass 监听）
- `npm run build` - 构建生产版本
- `npm start` - 启动生产服务器
- `npm run typecheck` - TypeScript 类型检查
- `npm run sass` - 启动 Sass 监听模式

## 📁 项目结构

```
berry-test/
├── app/                      # 应用源码
│   ├── components/          # React 组件
│   │   ├── authentication/ # 认证相关组件
│   │   ├── dashboard/      # 仪表板组件
│   │   └── ui-component/   # 通用 UI 组件
│   ├── routes/             # Remix 路由
│   │   ├── dashboard/      # 仪表板页面
│   │   ├── pages/         # 其他页面
│   │   └── index.js       # 首页路由
│   ├── layout/            # 布局组件
│   │   ├── MainLayout/    # 主布局
│   │   └── MinimalLayout/ # 最小布局
│   ├── store/             # Redux 状态管理
│   ├── themes/            # 主题配置
│   ├── utils/             # 工具函数
│   └── styles/            # 样式文件
├── public/                # 静态资源
├── config.js             # 应用配置
├── package.json          # 项目依赖
└── remix.config.js       # Remix 配置
```

## 🎨 主要功能模块

### 仪表板
- 收入统计卡片
- 订单趋势图表
- 增长数据可视化
- 热门产品展示

### 认证系统
- 用户登录页面
- 用户注册页面
- 表单验证
- 响应式设计

### 布局系统
- 侧边栏导航
- 顶部导航栏
- 面包屑导航
- 主题切换

## 🚀 生产部署

### 构建应用

```bash
npm run build
```

这将创建以下文件：
- `build/` - 服务器构建文件
- `public/build/` - 客户端静态资源

### 部署选项

#### 1. 自托管部署

```bash
npm start
```

#### 2. 使用 Docker

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### 3. 部署到云平台

支持部署到以下平台：
- Vercel
- Netlify
- Railway
- Fly.io
- AWS/GCP/Azure

## ⚙️ 配置说明

### 应用配置 (`config.js`)

```javascript
const config = {
    basename: '/free',           // 应用基础路径
    defaultPath: '/dashboard/default', // 默认跳转路径
    fontFamily: `'Roboto', sans-serif`, // 字体系列
    borderRadius: 12            // 组件圆角半径
};
```

### 主题定制

在 `app/themes/` 目录下可以自定义：
- 调色板配置
- 字体排版
- 组件样式覆盖

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 支持和反馈

如果您在使用过程中遇到问题或有任何建议，请：

- 提交 [Issue](https://github.com/your-username/berry-remix-admin/issues)
- 发送邮件至：support@example.com
- 访问我们的[官方文档](https://docs.example.com)

## 🙏 致谢

感谢以下开源项目：
- [Remix](https://remix.run/)
- [Material-UI](https://mui.com/)
- [React](https://reactjs.org/)
- [ApexCharts](https://apexcharts.com/)

---

<div align="center">
  <p>用 ❤️ 构建</p>
</div>
