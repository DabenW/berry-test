# Berry Free - Material React Remix Dashboard Template 🚀

一个基于 [Remix](https://remix.run/) 框架和 [Material-UI](https://mui.com/) 构建的现代化仪表板模板。提供了完整的认证系统、响应式设计和丰富的组件库。

## ✨ 特性

- **🎨 现代化设计**: 基于 Material Design 设计语言
- **⚡ 高性能**: 使用 Remix 框架实现服务端渲染和优化
- **📱 响应式布局**: 适配桌面、平板和移动设备
- **🔐 完整认证系统**: 登录、注册和用户管理
- **📊 丰富图表组件**: 集成 ApexCharts 提供多种图表类型
- **🎭 主题定制**: 支持亮色/暗色主题切换
- **🔧 组件化架构**: 高度可复用的 UI 组件
- **🌐 国际化支持**: 易于扩展多语言功能
- **📦 TypeScript 就绪**: 包含完整的类型定义

## 🛠️ 技术栈

- **前端框架**: [Remix](https://remix.run/)
- **UI 库**: [Material-UI v5](https://mui.com/)
- **状态管理**: [Redux](https://redux.js.org/)
- **图表库**: [ApexCharts](https://apexcharts.com/)
- **表单处理**: [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **样式**: [Sass](https://sass-lang.com/)
- **图标**: [Tabler Icons](https://tabler-icons.io/)

## 🚀 快速开始

### 系统要求

- Node.js >= 14.0.0
- npm 或 yarn

### 安装

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd berry-test
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **打开浏览器**
   
   访问 [http://localhost:3000](http://localhost:3000) 查看应用

### 可用脚本

```bash
# 开发模式
npm run dev

# 生产构建
npm run build

# 启动生产服务器
npm start

# 类型检查
npm run typecheck

# 编译 Sass 样式
npm run sass
```

## 📁 项目结构

```
app/
├── assets/              # 静态资源文件
│   └── images/         # 图片资源
├── components/         # 页面组件
│   ├── authentication/ # 认证相关组件
│   └── dashboard/      # 仪表板组件
├── error/              # 错误页面
├── hooks/              # 自定义 React Hooks
├── layout/             # 布局组件
│   ├── MainLayout/     # 主布局
│   └── MinimalLayout/  # 简化布局
├── menu-items/         # 菜单配置
├── routes/             # 路由页面
├── store/              # Redux 状态管理
├── styles/             # 全局样式
├── themes/             # 主题配置
├── ui-component/       # 通用 UI 组件
└── utils/              # 工具函数
```

## 🎨 主要功能

### 仪表板
- **数据概览**: 关键指标卡片展示
- **图表分析**: 多种图表类型（折线图、柱状图、面积图等）
- **实时数据**: 动态数据更新和展示

### 认证系统
- **用户登录**: 表单验证和错误处理
- **用户注册**: 完整的注册流程
- **用户管理**: 个人资料和设置

### 布局系统
- **侧边栏导航**: 可折叠的导航菜单
- **顶部导航**: 搜索、通知和用户菜单
- **响应式设计**: 自适应移动端显示

### 主题定制
- **颜色主题**: 支持多种主题色彩
- **布局选项**: 不同的布局模式
- **组件样式**: 可定制的组件外观

## 🔧 配置

### 主题配置
主题配置文件位于 `app/themes/` 目录下：

- `palette.js` - 颜色配置
- `typography.js` - 字体配置
- `index.js` - 主题入口

### 菜单配置
菜单配置文件位于 `app/menu-items/` 目录下，可以自定义导航菜单结构。

### 路由配置
路由配置遵循 Remix 的文件系统路由，页面文件位于 `app/routes/` 目录下。

## 🚢 部署

### 构建生产版本

```bash
npm run build
```

### 启动生产服务器

```bash
npm start
```

### 部署选项

- **Vercel**: 推荐用于 Remix 应用部署
- **Netlify**: 支持静态站点和服务端渲染
- **传统服务器**: 支持 Node.js 环境的任何服务器

详细部署指南请参考 [Remix 部署文档](https://remix.run/docs/en/v1/guides/deployment)。

## 📚 文档链接

- [Remix 官方文档](https://remix.run/docs)
- [Material-UI 文档](https://mui.com/getting-started/installation/)
- [ApexCharts 文档](https://apexcharts.com/docs/)
- [Redux 文档](https://redux.js.org/introduction/getting-started)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进项目！

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 💡 支持

如果这个项目对您有帮助，请给它一个 ⭐！

---

**Built with ❤️ using Remix and Material-UI**
