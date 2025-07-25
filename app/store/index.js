import { configureStore } from '@reduxjs/toolkit';
import { 
    persistStore, 
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import reducer from './reducer';

// Redux persist 配置
const persistConfig = {
    key: 'berry-dashboard',
    version: 1,
    storage,
    // 只持久化customization状态
    whitelist: ['customization']
};

const persistedReducer = persistReducer(persistConfig, reducer);

// ==============================|| REDUX TOOLKIT - MAIN STORE ||============================== //

const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
            },
            // 开发环境下启用更多中间件
            immutableCheck: process.env.NODE_ENV !== 'production',
            thunk: true
        }),
    devTools: process.env.NODE_ENV !== 'production',
    // 预加载状态
    preloadedState: {}
});

const persister = persistStore(store);

// 类型定义 (如果使用 TypeScript)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export { store, persister };
