import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ThemeMode } from '@/types';

interface UIState {
    theme: ThemeMode;
    sidebarOpen: boolean;
    cartOpen: boolean;
    notification: {
        message: string;
        severity: 'success' | 'error' | 'info' | 'warning';
    } | null;
}

const initialState: UIState = {
    theme: 'light',
    sidebarOpen: false,
    cartOpen: false,
    notification: null,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        setTheme: (state, action: PayloadAction<ThemeMode>) => {
            state.theme = action.payload;
        },
        toggleTheme: (state) => {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen;
        },
        toggleCart: (state) => {
            state.cartOpen = !state.cartOpen;
        },
        setCartOpen: (state, action: PayloadAction<boolean>) => {
            state.cartOpen = action.payload;
        },
        showNotification: (
            state,
            action: PayloadAction<{
                message: string;
                severity: 'success' | 'error' | 'info' | 'warning';
            }>
        ) => {
            state.notification = action.payload;
        },
        hideNotification: (state) => {
            state.notification = null;
        },
    },
});

export const {
    setTheme,
    toggleTheme,
    toggleSidebar,
    toggleCart,
    setCartOpen,
    showNotification,
    hideNotification,
} = uiSlice.actions;

export default uiSlice.reducer;
