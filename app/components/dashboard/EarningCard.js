import { useState, useMemo, useCallback, memo } from 'react';

// material-ui
import { styled, useTheme } from '@mui/material/styles';
import { Avatar, Box, Grid, Menu, MenuItem, Typography } from '@mui/material';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import SkeletonEarningCard from 'ui-component/cards/Skeleton/EarningCard';

// types
import PropTypes from 'prop-types';

// assets
import EarningIcon from 'assets/images/icons/earning.svg';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import GetAppTwoToneIcon from '@mui/icons-material/GetAppOutlined';
import FileCopyTwoToneIcon from '@mui/icons-material/FileCopyOutlined';
import PictureAsPdfTwoToneIcon from '@mui/icons-material/PictureAsPdfOutlined';
import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveOutlined';

// styled components with optimized theme access
const CardWrapper = styled(MainCard)(({ theme }) => ({
    backgroundColor: theme.palette.secondary.dark,
    color: '#fff',
    overflow: 'hidden',
    position: 'relative',
    '&:after': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: theme.palette.secondary[800],
        borderRadius: '50%',
        top: -85,
        right: -95,
        [theme.breakpoints.down('sm')]: {
            top: -105,
            right: -140
        }
    },
    '&:before': {
        content: '""',
        position: 'absolute',
        width: 210,
        height: 210,
        background: theme.palette.secondary[800],
        borderRadius: '50%',
        top: -125,
        right: -15,
        opacity: 0.5,
        [theme.breakpoints.down('sm')]: {
            top: -155,
            right: -70
        }
    }
}));

// 菜单项配置 - 移到组件外部避免重复创建
const MENU_ITEMS = [
    { icon: GetAppTwoToneIcon, text: 'Import Card', action: 'import' },
    { icon: FileCopyTwoToneIcon, text: 'Copy Data', action: 'copy' },
    { icon: PictureAsPdfTwoToneIcon, text: 'Export', action: 'export' },
    { icon: ArchiveTwoToneIcon, text: 'Archive File', action: 'archive' }
];

// ===========================|| DASHBOARD DEFAULT - EARNING CARD ||=========================== //

const EarningCard = memo(({ 
    isLoading = false, 
    amount = '$500.00', 
    title = 'Total Earning',
    onMenuAction
}) => {
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);

    // 使用 useCallback 优化事件处理函数
    const handleClick = useCallback((event) => {
        setAnchorEl(event.currentTarget);
    }, []);

    const handleClose = useCallback(() => {
        setAnchorEl(null);
    }, []);

    const handleMenuAction = useCallback((action) => {
        handleClose();
        onMenuAction?.(action);
    }, [onMenuAction, handleClose]);

    // 使用 useMemo 优化样式计算
    const avatarStyles = useMemo(() => ({
        earning: {
            ...theme.typography.commonAvatar,
            ...theme.typography.largeAvatar,
            backgroundColor: theme.palette.secondary[800],
            mt: 1
        },
        menu: {
            ...theme.typography.commonAvatar,
            ...theme.typography.mediumAvatar,
            backgroundColor: theme.palette.secondary.dark,
            color: theme.palette.secondary[200],
            zIndex: 1
        },
        growth: {
            cursor: 'pointer',
            ...theme.typography.smallAvatar,
            backgroundColor: theme.palette.secondary[200],
            color: theme.palette.secondary.dark
        }
    }), [theme]);

    const textStyles = useMemo(() => ({
        amount: {
            fontSize: '2.125rem', 
            fontWeight: 500, 
            mr: 1, 
            mt: 1.75, 
            mb: 0.75
        },
        title: {
            fontSize: '1rem',
            fontWeight: 500,
            color: theme.palette.secondary[200]
        }
    }), [theme]);

    // 渲染菜单项
    const renderMenuItems = useMemo(() => (
        MENU_ITEMS.map(({ icon: Icon, text, action }) => (
            <MenuItem 
                key={action} 
                onClick={() => handleMenuAction(action)}
                sx={{ minHeight: 48 }}
            >
                <Icon sx={{ mr: 1.75 }} />
                {text}
            </MenuItem>
        ))
    ), [handleMenuAction]);

    // 骨架屏加载状态
    if (isLoading) {
        return <SkeletonEarningCard />;
    }

    return (
        <CardWrapper border={false} content={false}>
            <Box sx={{ p: 2.25 }}>
                <Grid container direction="column">
                    <Grid item>
                        <Grid container justifyContent="space-between">
                            <Grid item>
                                <Avatar
                                    variant="rounded"
                                    sx={avatarStyles.earning}
                                >
                                    <img src={EarningIcon} alt="Earning" />
                                </Avatar>
                            </Grid>
                            <Grid item>
                                <Avatar
                                    variant="rounded"
                                    sx={avatarStyles.menu}
                                    aria-controls="menu-earning-card"
                                    aria-haspopup="true"
                                    onClick={handleClick}
                                >
                                    <MoreHorizIcon fontSize="inherit" />
                                </Avatar>
                                <Menu
                                    id="menu-earning-card"
                                    anchorEl={anchorEl}
                                    keepMounted
                                    open={Boolean(anchorEl)}
                                    onClose={handleClose}
                                    variant="selectedMenu"
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right'
                                    }}
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right'
                                    }}
                                >
                                    {renderMenuItems}
                                </Menu>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item>
                        <Grid container alignItems="center">
                            <Grid item>
                                <Typography sx={textStyles.amount}>
                                    {amount}
                                </Typography>
                            </Grid>
                            <Grid item>
                                <Avatar sx={avatarStyles.growth}>
                                    <ArrowUpwardIcon 
                                        fontSize="inherit" 
                                        sx={{ transform: 'rotate3d(1, 1, 1, 45deg)' }} 
                                    />
                                </Avatar>
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item sx={{ mb: 1.25 }}>
                        <Typography sx={textStyles.title}>
                            {title}
                        </Typography>
                    </Grid>
                </Grid>
            </Box>
        </CardWrapper>
    );
});

EarningCard.propTypes = {
    isLoading: PropTypes.bool,
    amount: PropTypes.string,
    title: PropTypes.string,
    onMenuAction: PropTypes.func
};

EarningCard.displayName = 'EarningCard';

export default EarningCard;
