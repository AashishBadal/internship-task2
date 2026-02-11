'use client';

import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';
import { loadCartFromStorage } from './slices/cartSlice';
import { setTheme } from './slices/uiSlice';

export function StoreProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Load cart from localStorage on mount
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                const cartData = JSON.parse(savedCart);
                store.dispatch(loadCartFromStorage(cartData));
            } catch (error) {
                console.error('Failed to load cart from storage:', error);
            }
        }

        // Load theme preference from localStorage
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        if (savedTheme) {
            store.dispatch(setTheme(savedTheme));
        }
    }, []);

    return <Provider store={store}>{children}</Provider>;
}
