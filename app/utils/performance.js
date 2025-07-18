import { lazy, Suspense, useRef, useEffect } from 'react';

// 性能监控和优化工具

/**
 * 测量组件渲染性能
 * @param {string} componentName - 组件名称
 * @param {Function} renderFunction - 渲染函数
 */
export const measureRenderPerformance = (componentName, renderFunction) => {
  if (typeof window !== 'undefined' && window.performance) {
    const startTime = performance.now();
    const result = renderFunction();
    const endTime = performance.now();
    
    console.group(`🔍 ${componentName} 性能测量`);
    console.log(`渲染时间: ${(endTime - startTime).toFixed(2)}ms`);
    console.groupEnd();
    
    return result;
  }
  return renderFunction();
};

/**
 * 防抖函数 - 优化频繁调用的函数
 * @param {Function} func - 要防抖的函数
 * @param {number} wait - 等待时间
 * @param {boolean} immediate - 是否立即执行
 */
export const debounce = (func, wait, immediate) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func(...args);
  };
};

/**
 * 节流函数 - 限制函数执行频率
 * @param {Function} func - 要节流的函数
 * @param {number} limit - 时间间隔
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * 懒加载图片优化
 * @param {string} src - 图片源
 * @param {string} placeholder - 占位符
 */
export const createLazyImage = (src, placeholder = '') => {
  return {
    src: placeholder,
    'data-src': src,
    loading: 'lazy',
    onLoad: (e) => {
      if (e.target.getAttribute('data-src')) {
        e.target.src = e.target.getAttribute('data-src');
        e.target.removeAttribute('data-src');
      }
    }
  };
};

/**
 * Web Vitals 性能指标监控
 */
export const initWebVitals = () => {
  if (typeof window !== 'undefined') {
    // 监控 Largest Contentful Paint (LCP)
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('🎯 LCP:', entry.startTime);
        }
      }
    });
    
    try {
      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // 浏览器不支持
    }
    
    // 监控 First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log('⚡ FID:', entry.processingStart - entry.startTime);
      }
    });
    
    try {
      fidObserver.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      // 浏览器不支持
    }
  }
};

/**
 * 内存使用监控
 */
export const monitorMemoryUsage = () => {
  if (typeof window !== 'undefined' && window.performance && window.performance.memory) {
    const memory = window.performance.memory;
    console.group('🧠 内存使用情况');
    console.log(`已使用: ${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`);
    console.log(`总计: ${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`);
    console.log(`限制: ${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`);
    console.groupEnd();
  }
};

/**
 * Bundle 大小分析辅助函数
 */
export const logBundleInfo = () => {
  if (typeof window !== 'undefined') {
    // 获取所有加载的脚本
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    let totalSize = 0;
    
    scripts.forEach((script) => {
      // 这只是一个示例，实际的文件大小需要从网络面板获取
      console.log('📦 Script loaded:', script.src);
    });
    
    console.log('💡 Tip: 使用浏览器开发者工具的网络面板查看实际的包大小');
  }
};

/**
 * 组件懒加载辅助函数
 * @param {Function} importFunc - 动态导入函数
 * @param {Object} fallback - 加载时的后备组件
 */
export const createLazyComponent = (importFunc, fallback = null) => {
  const LazyComponent = lazy(importFunc);
  
  return (props) => (
    <Suspense fallback={fallback}>
      <LazyComponent {...props} />
    </Suspense>
  );
};

/**
 * 图表数据优化 - 减少数据点数量
 * @param {Array} data - 原始数据
 * @param {number} maxPoints - 最大数据点数量
 */
export const optimizeChartData = (data, maxPoints = 100) => {
  if (data.length <= maxPoints) {
    return data;
  }
  
  const step = Math.ceil(data.length / maxPoints);
  return data.filter((_, index) => index % step === 0);
};

/**
 * 缓存管理器
 */
export class PerformanceCache {
  constructor(maxSize = 50) {
    this.cache = new Map();
    this.maxSize = maxSize;
  }
  
  get(key) {
    if (this.cache.has(key)) {
      // 移动到最后（LRU）
      const value = this.cache.get(key);
      this.cache.delete(key);
      this.cache.set(key, value);
      return value;
    }
    return null;
  }
  
  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // 删除最旧的项目
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
  
  clear() {
    this.cache.clear();
  }
  
  size() {
    return this.cache.size;
  }
}

// 全局缓存实例
export const globalCache = new PerformanceCache();

/**
 * React 组件性能分析 Hook
 */
export const usePerformanceProfiler = (componentName) => {
  const renderCount = useRef(0);
  const lastRenderTime = useRef(Date.now());
  
  useEffect(() => {
    renderCount.current += 1;
    const currentTime = Date.now();
    const timeSinceLastRender = currentTime - lastRenderTime.current;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔄 ${componentName} - 渲染次数: ${renderCount.current}, 间隔: ${timeSinceLastRender}ms`);
    }
    
    lastRenderTime.current = currentTime;
  });
  
  return {
    renderCount: renderCount.current,
    reset: () => {
      renderCount.current = 0;
      lastRenderTime.current = Date.now();
    }
  };
};