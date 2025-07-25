/**
 * 应用全局配置
 * @typedef {Object} AppConfig
 * @property {string} basename - 应用基础路径
 * @property {string} defaultPath - 默认路由路径
 * @property {string} fontFamily - 默认字体族
 * @property {number} borderRadius - 默认圆角半径
 * @property {string} version - 应用版本
 * @property {Object} api - API相关配置
 * @property {Object} theme - 主题相关配置
 */

const config = {
    // 基础路径配置 - 构建时设置，面包屑导航不要在末尾添加 '/'
    // 示例: '/berry-material-react/react/default'
    basename: process.env.NODE_ENV === 'production' ? '/free' : '/',
    
    // 默认路由路径
    defaultPath: '/dashboard/default',
    
    // 字体配置
    fontFamily: `'Roboto', 'Inter', 'Helvetica Neue', Arial, sans-serif`,
    
    // UI配置
    borderRadius: 12,
    
    // 应用信息
    version: '1.1.0',
    appName: 'Berry Dashboard',
    
    // API配置
    api: {
        baseUrl: process.env.API_BASE_URL || 'https://api.example.com',
        timeout: 10000,
        retryAttempts: 3
    },
    
    // 主题配置
    theme: {
        mode: 'light', // 'light' | 'dark' | 'auto'
        primaryColor: '#2196f3',
        secondaryColor: '#673ab7'
    },
    
    // 功能开关
    features: {
        authentication: true,
        notifications: true,
        analytics: process.env.NODE_ENV === 'production'
    }
};

export default config;
