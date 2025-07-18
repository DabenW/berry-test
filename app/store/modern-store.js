import { configureStore, createSlice } from '@reduxjs/toolkit';

// 定义主题定制的 slice
const customizationSlice = createSlice({
  name: 'customization',
  initialState: {
    isOpen: [], // for active default menu
    defaultId: 'default',
    fontFamily: `'Roboto', sans-serif`,
    borderRadius: 12,
    outlinedFilled: true,
    navType: 'light', // light, dark
    presetColor: 'default', // default, theme1, theme2, theme3, theme4, theme5, theme6
    locale: 'en', // 'en' - English, 'fr' - French, 'ro' - Romanian, 'zh' - Chinese
    rtlLayout: false,
    opened: true
  },
  reducers: {
    menuOpen: (state, action) => {
      const { id } = action.payload;
      state.isOpen = [id];
    },
    setMenu: (state, action) => {
      state.opened = action.payload.opened;
    },
    setBorderRadius: (state, action) => {
      state.borderRadius = action.payload.borderRadius;
    },
    setFontFamily: (state, action) => {
      state.fontFamily = action.payload.fontFamily;
    },
    setNavType: (state, action) => {
      state.navType = action.payload.navType;
    },
    setPresetColor: (state, action) => {
      state.presetColor = action.payload.presetColor;
    },
    setLocale: (state, action) => {
      state.locale = action.payload.locale;
    },
    setRtlLayout: (state, action) => {
      state.rtlLayout = action.payload.rtlLayout;
    }
  }
});

// 导出 actions
export const {
  menuOpen,
  setMenu,
  setBorderRadius,
  setFontFamily,
  setNavType,
  setPresetColor,
  setLocale,
  setRtlLayout
} = customizationSlice.actions;

// 配置现代化的 store
export const modernStore = configureStore({
  reducer: {
    customization: customizationSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST']
      }
    }),
  devTools: process.env.NODE_ENV !== 'production'
});

export type RootState = ReturnType<typeof modernStore.getState>;
export type AppDispatch = typeof modernStore.dispatch;

// 导出 store 用于向后兼容
export { modernStore as store };
export const persister = 'Modern';