import { lazy, Suspense } from 'react';
import { CircularProgress, Box } from '@mui/material';

// 懒加载图表组件，只有在需要时才加载
const ApexChart = lazy(() => import('react-apexcharts'));

// 图表加载状态组件
const ChartLoader = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight={200}
  >
    <CircularProgress size={40} />
  </Box>
);

// 优化的图表包装器组件
const LazyChart = ({ 
  chartData, 
  isLoading = false, 
  fallback = <ChartLoader />,
  ...props 
}) => {
  // 如果正在加载数据，显示加载状态
  if (isLoading) {
    return fallback;
  }

  return (
    <Suspense fallback={fallback}>
      <ApexChart {...chartData} {...props} />
    </Suspense>
  );
};

export default LazyChart;