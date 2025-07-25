import React from 'react';
import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';
import { Box, Button, Typography, Paper, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import RefreshIcon from '@mui/icons-material/Refresh';
import BugReportIcon from '@mui/icons-material/BugReport';
import PropTypes from 'prop-types';

// 样式化组件
const ErrorContainer = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(4),
    textAlign: 'center',
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.spacing(2),
    boxShadow: theme.shadows[3],
    margin: theme.spacing(2)
}));

const ErrorIcon = styled(BugReportIcon)(({ theme }) => ({
    fontSize: 64,
    color: theme.palette.error.main,
    marginBottom: theme.spacing(2)
}));

// 错误回退组件
const ErrorFallback = ({ error, resetErrorBoundary }) => {
    const handleReport = () => {
        // 这里可以集成错误报告服务，如 Sentry
        console.error('Error reported:', error);
        
        // 发送错误报告到服务器
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'exception', {
                description: error.toString(),
                fatal: false
            });
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <ErrorContainer elevation={3}>
                <ErrorIcon />
                <Typography variant="h4" gutterBottom color="error">
                    哎呀！出现了错误
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                    应用遇到了意外错误。我们已经记录了这个问题，正在努力修复。
                </Typography>
                
                {process.env.NODE_ENV === 'development' && (
                    <Box sx={{ my: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                        <Typography variant="caption" component="pre" sx={{ textAlign: 'left' }}>
                            {error.message}
                            {'\n'}
                            {error.stack}
                        </Typography>
                    </Box>
                )}

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 3 }}>
                    <Button
                        variant="contained"
                        startIcon={<RefreshIcon />}
                        onClick={resetErrorBoundary}
                        sx={{ minWidth: 120 }}
                    >
                        重新加载
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={handleReport}
                        sx={{ minWidth: 120 }}
                    >
                        报告问题
                    </Button>
                </Box>
            </ErrorContainer>
        </Container>
    );
};

ErrorFallback.propTypes = {
    error: PropTypes.object.isRequired,
    resetErrorBoundary: PropTypes.func.isRequired
};

// 错误日志函数
const logError = (error, errorInfo) => {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // 发送到错误监控服务
    if (typeof window !== 'undefined') {
        // 可以集成 Sentry、LogRocket 等服务
        if (window.Sentry) {
            window.Sentry.captureException(error, {
                contexts: { errorInfo }
            });
        }
    }
};

// 主错误边界组件
const ErrorBoundary = ({ 
    children, 
    fallback: CustomFallback,
    onError,
    isolate = false 
}) => {
    const handleError = (error, errorInfo) => {
        logError(error, errorInfo);
        onError?.(error, errorInfo);
    };

    const handleReset = () => {
        // 清除错误状态，可以添加其他重置逻辑
        if (typeof window !== 'undefined') {
            window.location.reload();
        }
    };

    return (
        <ReactErrorBoundary
            FallbackComponent={CustomFallback || ErrorFallback}
            onError={handleError}
            onReset={handleReset}
            isolate={isolate}
        >
            {children}
        </ReactErrorBoundary>
    );
};

ErrorBoundary.propTypes = {
    children: PropTypes.node.isRequired,
    fallback: PropTypes.elementType,
    onError: PropTypes.func,
    isolate: PropTypes.bool
};

// 高阶组件：为组件添加错误边界
export const withErrorBoundary = (Component, errorBoundaryConfig = {}) => {
    const WrappedComponent = (props) => (
        <ErrorBoundary {...errorBoundaryConfig}>
            <Component {...props} />
        </ErrorBoundary>
    );
    
    WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
    
    return WrappedComponent;
};

// 错误边界 Hook
export const useErrorHandler = () => {
    const [error, setError] = React.useState(null);

    const resetError = React.useCallback(() => {
        setError(null);
    }, []);

    const captureError = React.useCallback((error) => {
        console.error('Error captured by useErrorHandler:', error);
        setError(error);
    }, []);

    React.useEffect(() => {
        if (error) {
            throw error;
        }
    }, [error]);

    return { captureError, resetError };
};

export default ErrorBoundary;