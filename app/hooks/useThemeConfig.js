import { useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';

/**
 * 优化的主题配置 Hook
 * 提供预计算的样式对象，减少重复计算
 */
export const useThemeConfig = () => {
    const theme = useTheme();
    const customization = useSelector((state) => state.customization);

    // 缓存常用的样式配置
    const themeConfig = useMemo(() => ({
        // 头像样式配置
        avatars: {
            common: {
                ...theme.typography.commonAvatar,
                color: theme.palette.primary.main
            },
            small: {
                ...theme.typography.commonAvatar,
                ...theme.typography.smallAvatar
            },
            medium: {
                ...theme.typography.commonAvatar,
                ...theme.typography.mediumAvatar
            },
            large: {
                ...theme.typography.commonAvatar,
                ...theme.typography.largeAvatar
            }
        },

        // 卡片样式配置
        cards: {
            main: {
                border: customization.isOpen ? '1px solid' : 'none',
                borderColor: theme.palette.primary.light,
                backgroundColor: theme.palette.background.paper
            },
            secondary: {
                backgroundColor: theme.palette.secondary.light,
                color: theme.palette.secondary.dark
            }
        },

        // 布局配置
        layout: {
            header: {
                height: 88,
                backgroundColor: theme.palette.background.default
            },
            sidebar: {
                width: 260,
                backgroundColor: theme.palette.background.paper
            },
            content: {
                marginTop: 88,
                marginLeft: customization.isOpen ? 260 : 0,
                padding: theme.spacing(3)
            }
        },

        // 颜色配置
        colors: {
            primary: theme.palette.primary,
            secondary: theme.palette.secondary,
            error: theme.palette.error,
            warning: theme.palette.warning,
            info: theme.palette.info,
            success: theme.palette.success,
            grey: theme.palette.grey
        },

        // 间距配置
        spacing: {
            xs: theme.spacing(0.5),
            sm: theme.spacing(1),
            md: theme.spacing(2),
            lg: theme.spacing(3),
            xl: theme.spacing(4),
            xxl: theme.spacing(6)
        },

        // 断点配置
        breakpoints: theme.breakpoints,

        // 过渡动画配置
        transitions: {
            duration: theme.transitions.duration,
            easing: theme.transitions.easing,
            create: theme.transitions.create
        },

        // 阴影配置
        shadows: {
            card: theme.shadows[1],
            hover: theme.shadows[4],
            modal: theme.shadows[24]
        }
    }), [theme, customization]);

    return themeConfig;
};

/**
 * 响应式设计 Hook
 * 提供常用的媒体查询状态
 */
export const useResponsive = () => {
    const theme = useTheme();

    return useMemo(() => ({
        isMobile: theme.breakpoints.down('sm'),
        isTablet: theme.breakpoints.between('sm', 'md'),
        isDesktop: theme.breakpoints.up('md'),
        isLargeScreen: theme.breakpoints.up('lg')
    }), [theme]);
};

/**
 * 动画配置 Hook
 * 提供标准化的动画配置
 */
export const useAnimations = () => {
    const theme = useTheme();

    return useMemo(() => ({
        // 淡入动画
        fadeIn: {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.3 }
        },

        // 滑入动画
        slideIn: {
            initial: { x: -100, opacity: 0 },
            animate: { x: 0, opacity: 1 },
            exit: { x: -100, opacity: 0 },
            transition: { duration: 0.3 }
        },

        // 缩放动画
        scale: {
            initial: { scale: 0.8, opacity: 0 },
            animate: { scale: 1, opacity: 1 },
            exit: { scale: 0.8, opacity: 0 },
            transition: { duration: 0.2 }
        },

        // 悬浮效果
        hover: {
            scale: 1.05,
            transition: { duration: 0.2 }
        },

        // 点击效果
        tap: {
            scale: 0.95,
            transition: { duration: 0.1 }
        }
    }), [theme]);
};

export default useThemeConfig;