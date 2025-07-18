/** @type {import('@remix-run/dev').AppConfig} */
module.exports = {
  ignoredRouteFiles: ["**/.*"],
  // appDirectory: "app",
  // assetsBuildDirectory: "public/build",
  // serverBuildPath: "build/index.js",
  // publicPath: "/build/",
  
  // 性能优化配置
  future: {
    // 启用 v2 路由约定以获得更好的性能
    v2_routeConvention: true,
    // 启用开发时的实时重载优化
    v2_dev: true,
    // 启用更好的错误边界
    v2_errorBoundary: true,
    // 启用新的 Meta API
    v2_meta: true,
    // 启用标准化的 headers API
    v2_headers: true,
    // 启用新的 normalizeFormMethod API
    v2_normalizeFormMethod: true
  },
  
  // 服务器配置优化
  serverModuleFormat: "esm",
  
  // 构建优化
  serverDependenciesToBundle: [
    // 将某些依赖打包到服务器构建中以提高性能
    /^@mui\/.*/,
    /^@emotion\/.*/,
    "@tabler/icons-react"
  ],
  
  // 开发时配置
  devDependencies: {
    // 排除不需要在开发时监听的文件
    ignoredFileExtensions: ['.map', '.d.ts']
  },
  
  // MDX 支持（如果需要）
  mdx: undefined,
  
  // 监听文件变化配置
  watchPaths: [
    "./app/styles/**/*.scss",
    "./app/themes/**/*.js"
  ]
};
