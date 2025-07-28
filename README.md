# Berry Dashboard - Material-UI Remix Template

一个基于 Remix 框架和 Material-UI 构建的现代化管理仪表板模板，提供完整的认证系统、数据可视化和响应式用户界面。

## ✨ 特性

- 🚀 基于 **Remix** 框架，提供优秀的服务端渲染性能
- 🎨 使用 **Material-UI 5** 设计系统，界面现代美观
- 📊 集成 **ApexCharts** 图表库，支持多种数据可视化
- 🔐 完整的用户认证系统（登录/注册）
- 📱 完全响应式设计，支持移动端和桌面端
- 🎯 TypeScript 支持，提供更好的开发体验
- 🌗 支持明暗主题切换
- 📦 组件化架构，易于扩展和维护

## 🛠️ 技术栈

- **前端框架**: [Remix](https://remix.run/) - 全栈 Web 框架
- **UI 库**: [Material-UI](https://mui.com/) - React 组件库
- **图表库**: [ApexCharts](https://apexcharts.com/) - 现代化图表解决方案
- **状态管理**: Redux - 可预测的状态容器
- **样式处理**: SASS - 强大的 CSS 预处理器
- **表单处理**: Formik + Yup - 表单验证和处理
- **动画**: Framer Motion - 流畅的动画效果

## 📁 项目结构

```
app/
├── components/           # 可复用组件
│   ├── authentication/ # 认证相关组件
│   ├── dashboard/      # 仪表板组件
│   └── ui-component/   # 基础 UI 组件
├── layout/             # 布局组件
│   ├── MainLayout/     # 主布局
│   └── MinimalLayout/  # 简约布局
├── routes/             # 路由页面
│   ├── dashboard/      # 仪表板页面
│   ├── pages/          # 静态页面
│   └── utils/          # 工具页面
├── store/              # Redux 状态管理
├── themes/             # 主题配置
├── styles/             # 样式文件
└── utils/              # 工具函数
```

## 🚀 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

这将启动开发服务器，支持热重载和 SASS 自动编译。访问 `http://localhost:3000` 查看应用。

### 构建生产版本

```bash
npm run build
```

### 运行生产版本

```bash
npm start
```

## 📖 可用脚本

- `npm run dev` - 启动开发服务器（包含 SASS 监听）
- `npm run build` - 构建生产版本
- `npm start` - 运行生产服务器
- `npm run sass` - 监听并编译 SASS 文件
- `npm run typecheck` - TypeScript 类型检查

## 🎨 主要功能

### 仪表板
- 数据统计卡片
- 交互式图表（面积图、柱状图、折线图）
- 收益分析
- 订单趋势分析

### 用户认证
- 用户登录界面
- 用户注册界面
- 表单验证
- 响应式设计

### 主题定制
- 明暗主题切换
- 自定义颜色方案
- 字体和间距调整
- 动画效果配置

## 🚀 部署

### 自主部署

如果您熟悉 Node.js 应用部署，内置的 Remix 应用服务器已准备好用于生产环境。

确保部署以下构建输出：
- `build/` - 服务端代码
- `public/build/` - 客户端资源

### 使用模板部署

您可以选择预配置的托管模板：

```bash
cd ..
# 创建新项目并选择托管方案
npx create-remix@latest
cd my-new-remix-app
# 删除新项目的 app 目录
rm -rf app
# 复制您的应用代码
cp -R ../berry-dashboard/app app
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

本项目采用 MIT 许可证。详情请参阅 [LICENSE](LICENSE) 文件。

## 🔗 相关链接

- [Remix 文档](https://remix.run/docs)
- [Material-UI 文档](https://mui.com/getting-started/overview/)
- [ApexCharts 文档](https://apexcharts.com/docs/)
- [Berry Dashboard 原版](https://github.com/codedthemes/berry-free-react-admin-template)
