// 按需导入 Material-UI 图标
export {
  Dashboard as DashboardIcon,
  AccountCircle as AccountCircleIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Search as SearchIcon,
  MoreHoriz as MoreHorizIcon,
  GetApp as GetAppIcon,
  FileCopy as FileCopyIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Archive as ArchiveIcon,
  ArrowUpward as ArrowUpwardIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  ChevronRight as ChevronRightIcon,
  LocalMall as LocalMallIcon,
  TableChart as TableChartIcon
} from '@mui/icons-material';

// 按需导入 Tabler 图标
export {
  IconDashboard,
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill,
  IconChevronRight,
  IconLogout,
  IconSearch,
  IconSettings,
  IconUser,
  IconAdjustmentsHorizontal,
  IconX
} from '@tabler/icons-react';

// 图标组件映射，便于动态加载
export const IconMap = {
  // Material-UI 图标
  dashboard: DashboardIcon,
  account: AccountCircleIcon,
  settings: SettingsIcon,
  logout: LogoutIcon,
  search: SearchIcon,
  more: MoreHorizIcon,
  download: GetAppIcon,
  copy: FileCopyIcon,
  pdf: PictureAsPdfIcon,
  archive: ArchiveIcon,
  arrowUp: ArrowUpwardIcon,
  chevronUp: KeyboardArrowUpIcon,
  chevronDown: KeyboardArrowDownIcon,
  chevronRight: ChevronRightIcon,
  shopping: LocalMallIcon,
  table: TableChartIcon,
  
  // Tabler 图标
  'tabler-dashboard': IconDashboard,
  'tabler-typography': IconTypography,
  'tabler-palette': IconPalette,
  'tabler-shadow': IconShadow,
  'tabler-windmill': IconWindmill,
  'tabler-chevron-right': IconChevronRight,
  'tabler-logout': IconLogout,
  'tabler-search': IconSearch,
  'tabler-settings': IconSettings,
  'tabler-user': IconUser,
  'tabler-adjustments': IconAdjustmentsHorizontal,
  'tabler-x': IconX
};

// 获取图标组件的辅助函数
export const getIcon = (iconName, defaultIcon = null) => {
  return IconMap[iconName] || defaultIcon;
};

// 图标尺寸常量
export const IconSizes = {
  small: '1rem',
  medium: '1.3rem',
  large: '1.5rem',
  xlarge: '2rem'
};

// 导出所有图标（保持向后兼容）
export const MaterialIcons = {
  DashboardIcon,
  AccountCircleIcon,
  SettingsIcon,
  LogoutIcon,
  SearchIcon,
  MoreHorizIcon,
  GetAppIcon,
  FileCopyIcon,
  PictureAsPdfIcon,
  ArchiveIcon,
  ArrowUpwardIcon,
  KeyboardArrowUpIcon,
  KeyboardArrowDownIcon,
  ChevronRightIcon,
  LocalMallIcon,
  TableChartIcon
};

export const TablerIcons = {
  IconDashboard,
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill,
  IconChevronRight,
  IconLogout,
  IconSearch,
  IconSettings,
  IconUser,
  IconAdjustmentsHorizontal,
  IconX
};