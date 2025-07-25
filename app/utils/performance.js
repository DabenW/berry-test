import React from 'react';

/**
 * 性能监控工具集合
 * 用于监控和优化React应用性能
 */

// 性能监控配置
const PERFORMANCE_CONFIG = {
    // 是否启用性能监控
    enabled: process.env.NODE_ENV === 'development' || process.env.ENABLE_PERFORMANCE_MONITORING === 'true',
    // 慢组件渲染阈值 (毫秒)
    slowRenderThreshold: 16,
    // 是否记录详细日志
    verbose: process.env.NODE_ENV === 'development'
};

/**
 * 性能计时器类
 */
class PerformanceTimer {
    constructor(name) {
        this.name = name;
        this.startTime = performance.now();
    }

    end() {
        const endTime = performance.now();
        const duration = endTime - this.startTime;
        
        if (PERFORMANCE_CONFIG.verbose) {
            console.log(`⏱️ ${this.name}: ${duration.toFixed(2)}ms`);
        }
        
        return duration;
    }
}

/**
 * 创建性能计时器
 * @param {string} name - 计时器名称
 * @returns {PerformanceTimer}
 */
export const createTimer = (name) => {
    return PERFORMANCE_CONFIG.enabled ? new PerformanceTimer(name) : {
        end: () => 0
    };
};

/**
 * 测量函数执行时间
 * @param {Function} fn - 要测量的函数
 * @param {string} name - 测量名称
 * @returns {any} 函数执行结果
 */
export const measureFunction = async (fn, name) => {
    if (!PERFORMANCE_CONFIG.enabled) {
        return await fn();
    }

    const timer = createTimer(name);
    try {
        const result = await fn();
        const duration = timer.end();
        
        if (duration > PERFORMANCE_CONFIG.slowRenderThreshold) {
            console.warn(`🐌 Slow function detected: ${name} took ${duration.toFixed(2)}ms`);
        }
        
        return result;
    } catch (error) {
        timer.end();
        throw error;
    }
};

/**
 * React 组件性能监控 HOC
 * @param {React.Component} WrappedComponent - 要监控的组件
 * @param {string} componentName - 组件名称
 */
export const withPerformanceMonitoring = (WrappedComponent, componentName) => {
    if (!PERFORMANCE_CONFIG.enabled) {
        return WrappedComponent;
    }

    const MonitoredComponent = React.forwardRef((props, ref) => {
        const renderTimer = React.useRef(null);
        const componentDisplayName = componentName || WrappedComponent.displayName || WrappedComponent.name;

        // 监控渲染开始
        const onRenderStart = () => {
            renderTimer.current = createTimer(`${componentDisplayName} render`);
        };

        // 监控渲染结束
        const onRenderEnd = () => {
            if (renderTimer.current) {
                const duration = renderTimer.current.end();
                
                if (duration > PERFORMANCE_CONFIG.slowRenderThreshold) {
                    console.warn(`🐌 Slow render detected: ${componentDisplayName} took ${duration.toFixed(2)}ms`);
                }
            }
        };

        React.useLayoutEffect(() => {
            onRenderStart();
            return onRenderEnd;
        });

        return <WrappedComponent {...props} ref={ref} />;
    });

    MonitoredComponent.displayName = `withPerformanceMonitoring(${componentDisplayName})`;
    
    return MonitoredComponent;
};

/**
 * 性能监控 Hook
 * 用于在组件内部监控特定操作的性能
 */
export const usePerformanceMonitoring = (componentName) => {
    const timers = React.useRef(new Map());

    const startTimer = React.useCallback((operationName) => {
        if (!PERFORMANCE_CONFIG.enabled) return;
        
        const timerName = `${componentName}.${operationName}`;
        const timer = createTimer(timerName);
        timers.current.set(operationName, timer);
    }, [componentName]);

    const endTimer = React.useCallback((operationName) => {
        if (!PERFORMANCE_CONFIG.enabled) return 0;
        
        const timer = timers.current.get(operationName);
        if (timer) {
            const duration = timer.end();
            timers.current.delete(operationName);
            return duration;
        }
        return 0;
    }, []);

    const measureOperation = React.useCallback(async (operationName, operation) => {
        startTimer(operationName);
        try {
            const result = await operation();
            return result;
        } finally {
            endTimer(operationName);
        }
    }, [startTimer, endTimer]);

    return { startTimer, endTimer, measureOperation };
};

/**
 * 内存使用监控
 */
export const monitorMemoryUsage = () => {
    if (!PERFORMANCE_CONFIG.enabled || !performance.memory) {
        return null;
    }

    const memInfo = {
        used: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024),
        total: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024),
        limit: Math.round(performance.memory.jsHeapSizeLimit / 1024 / 1024)
    };

    if (PERFORMANCE_CONFIG.verbose) {
        console.log(`💾 Memory Usage: ${memInfo.used}MB / ${memInfo.total}MB (Limit: ${memInfo.limit}MB)`);
    }

    return memInfo;
};

/**
 * 网络性能监控
 */
export const monitorNetworkPerformance = () => {
    if (!PERFORMANCE_CONFIG.enabled || !navigator.connection) {
        return null;
    }

    const connection = navigator.connection;
    const networkInfo = {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt,
        saveData: connection.saveData
    };

    if (PERFORMANCE_CONFIG.verbose) {
        console.log('🌐 Network Info:', networkInfo);
    }

    return networkInfo;
};

/**
 * 页面加载性能监控
 */
export const monitorPageLoad = () => {
    if (!PERFORMANCE_CONFIG.enabled || typeof window === 'undefined') {
        return;
    }

    window.addEventListener('load', () => {
        setTimeout(() => {
            const navigation = performance.getEntriesByType('navigation')[0];
            if (navigation) {
                const loadTime = navigation.loadEventEnd - navigation.fetchStart;
                const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.fetchStart;
                
                console.log(`📊 Page Load Performance:
                    🚀 DOM Content Loaded: ${domContentLoaded.toFixed(2)}ms
                    ✅ Full Load: ${loadTime.toFixed(2)}ms
                    📡 DNS Lookup: ${(navigation.domainLookupEnd - navigation.domainLookupStart).toFixed(2)}ms
                    🔌 Connection: ${(navigation.connectEnd - navigation.connectStart).toFixed(2)}ms
                    📥 Response: ${(navigation.responseEnd - navigation.responseStart).toFixed(2)}ms`);
            }
        }, 0);
    });
};

/**
 * Bundle 分析报告
 */
export const generateBundleReport = () => {
    if (!PERFORMANCE_CONFIG.enabled || typeof window === 'undefined') {
        return;
    }

    // 分析已加载的脚本
    const scripts = Array.from(document.querySelectorAll('script[src]'));
    const totalScripts = scripts.length;
    
    console.log(`📦 Bundle Analysis:
        📄 Script Files: ${totalScripts}
        🎯 Scripts: ${scripts.map(s => s.src.split('/').pop()).join(', ')}`);
};

// 开发环境自动启动监控
if (PERFORMANCE_CONFIG.enabled && typeof window !== 'undefined') {
    monitorPageLoad();
    
    // 定期监控内存使用
    setInterval(() => {
        monitorMemoryUsage();
    }, 30000); // 每30秒检查一次
}

export default {
    createTimer,
    measureFunction,
    withPerformanceMonitoring,
    usePerformanceMonitoring,
    monitorMemoryUsage,
    monitorNetworkPerformance,
    monitorPageLoad,
    generateBundleReport
};