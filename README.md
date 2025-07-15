# Berry Dashboard - Remix版本

一个基于 **Remix** 框架构建的现代化 React 仪表板模板，采用 Material-UI 设计系统，提供完整的管理后台解决方案。

![Berry Dashboard](https://img.shields.io/badge/Remix-1.13.0-blue)
![Material-UI](https://img.shields.io/badge/MUI-5.11.11-blue)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node](https://img.shields.io/badge/Node-%3E%3D14-green)

## ✨ 功能特性

- 🎨 **现代化设计** - 基于 Material-UI 5 的精美界面
- 📱 **响应式布局** - 完美适配桌面和移动设备
- 🔐 **完整认证系统** - 登录、注册页面
- 📊 **丰富图表组件** - 集成 ApexCharts 图表库
- 🎯 **模块化架构** - 清晰的项目结构和组件设计
- 🌙 **主题系统** - 支持亮色/暗色主题切换
- 🔄 **状态管理** - 使用 Redux 进行状态管理
- 📝 **表单验证** - 集成 Formik + Yup 表单解决方案
- ⚡ **性能优化** - Remix SSR + 客户端水合
- 🛠️ **开发工具** - ESLint、Prettier 代码规范

## 🚀 技术栈

### 核心框架
- **Remix** - 全栈 React 框架
- **React 18** - 用户界面库
- **Material-UI 5** - React UI 组件库

### 状态管理
- **Redux** - 状态管理
- **React-Redux** - React Redux 绑定

### 图表可视化
- **ApexCharts** - 图表库
- **React-ApexCharts** - React 封装

### 表单处理
- **Formik** - 表单库
- **Yup** - 表单验证

### 样式方案
- **Emotion** - CSS-in-JS 解决方案
- **Sass** - CSS 预处理器

### 动画效果
- **Framer Motion** - 动画库

## 📦 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm 或 yarn

### 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd berry-test

# 安装依赖
npm install
```

### 开发模式

```bash
# 启动开发服务器
npm run dev
```

项目将在 `http://localhost:3000` 启动，支持热重载。

### 构建生产版本

```bash
# 构建项目
npm run build

# 启动生产服务器
npm start
```

## 📁 项目结构

```
berry-test/
├── app/                          # 主应用目录
│   ├── assets/                   # 静态资源
│   │   └── images/              # 图片资源
│   ├── components/              # 可复用组件
│   │   ├── authentication/     # 认证相关组件
│   │   ├── dashboard/          # 仪表板组件
│   │   └── ...
│   ├── hooks/                   # 自定义 Hooks
│   ├── layout/                  # 布局组件
│   │   ├── MainLayout/         # 主布局
│   │   └── MinimalLayout/      # 简化布局
│   ├── menu-items/             # 菜单配置
│   ├── routes/                 # 路由组件
│   │   ├── dashboard/          # 仪表板页面
│   │   ├── pages/              # 其他页面
│   │   └── utils/              # 工具页面
│   ├── store/                  # Redux 状态管理
│   ├── styles/                 # 样式文件
│   ├── themes/                 # 主题配置
│   ├── ui-component/           # UI 组件库
│   └── utils/                  # 工具函数
├── config.js                   # 项目配置
├── package.json               # 项目依赖
└── remix.config.js           # Remix 配置
```

## 🎯 主要页面

### 认证页面
- **登录页面** (`/pages/login`) - 用户登录
- **注册页面** (`/pages/register`) - 用户注册

### 仪表板
- **默认仪表板** (`/dashboard/default`) - 数据概览和图表展示

### 工具页面
- **颜色系统** (`/utils/color`) - 主题色彩展示
- **图标库** (`/utils/icons`) - Material 和 Tabler 图标
- **阴影效果** (`/utils/shadow`) - 阴影样式展示
- **排版系统** (`/utils/typography`) - 字体排版展示

## 🛠️ 开发指南

### 添加新页面

1. 在 `app/routes/` 目录下创建新的路由文件
2. 在 `app/menu-items/` 中配置菜单项
3. 创建对应的页面组件

### 自定义主题

编辑 `app/themes/` 目录下的文件：
- `palette.js` - 色彩配置
- `typography.js` - 字体配置
- `index.js` - 主题入口

### 添加新组件

推荐的组件目录结构：
```
app/components/your-feature/
├── index.js          # 主组件
├── SubComponent.js   # 子组件
└── styles.js         # 样式配置
```

### 状态管理

使用 Redux 进行状态管理：
1. 在 `app/store/` 目录添加新的 reducer
2. 在 `app/store/index.js` 中注册
3. 使用 `useSelector` 和 `useDispatch` 访问状态

## 📝 可用脚本

```bash
# 开发模式（包含 Sass 监听）
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 类型检查
npm run typecheck

# Sass 编译监听
npm run sass
```

## 🚀 部署

### Vercel 部署
```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Docker 部署
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### 其他平台
支持部署到 Netlify、Railway、Fly.io 等平台，详见 [Remix 部署指南](https://remix.run/docs/en/v1/guides/deployment)。

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

该项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 🔗 相关链接

- [Remix 文档](https://remix.run/docs)
- [Material-UI 文档](https://mui.com/)
- [ApexCharts 文档](https://apexcharts.com/)
- [Redux 文档](https://redux.js.org/)

## 📞 支持

如有问题或建议，请：
1. 查看 [Issues](../../issues) 页面
2. 创建新的 Issue
3. 联系维护团队

---

**Berry Dashboard** - 让您的管理后台开发更简单 ✨
