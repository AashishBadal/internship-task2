'use client';

import { useEffect } from 'react';
import { Container, Box, Snackbar, Alert } from '@mui/material';
import Header from '@/components/layout/Header';
import ProductFilters from '@/components/products/ProductFilters';
import ProductList from '@/components/products/ProductList';
import ShoppingCart from '@/components/cart/ShoppingCart';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setProducts } from '@/store/slices/productsSlice';
import { hideNotification } from '@/store/slices/uiSlice';
import { mockProducts } from '@/lib/data/products';

/**
 * Home Page - Shopping Platform
 * Demonstrates Redux state management with products and cart
 * Uses custom hooks and memoized selectors
 */
export default function Home() {
    const dispatch = useAppDispatch();
    const notification = useAppSelector((state) => state.ui.notification);

    // Load mock products on mount
    useEffect(() => {
        dispatch(setProducts(mockProducts));
    }, [dispatch]);

    const handleCloseNotification = () => {
        dispatch(hideNotification());
    };

    return (
        <>
            <Header />

            <Container maxWidth="xl" sx={{ py: 4 }}>
                <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
                    {/* Filters Sidebar */}
                    <Box sx={{ width: { xs: '100%', md: '280px' }, flexShrink: 0 }}>
                        <ProductFilters />
                    </Box>

                    {/* Product List */}
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <ProductList />
                    </Box>
                </Box>
            </Container>

            {/* Shopping Cart Drawer */}
            <ShoppingCart />

            {/* Notification Snackbar */}
            <Snackbar
                open={!!notification}
                autoHideDuration={3000}
                onClose={handleCloseNotification}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert
                    onClose={handleCloseNotification}
                    severity={notification?.severity || 'info'}
                    sx={{ width: '100%' }}
                >
                    {notification?.message || ''}
                </Alert>
            </Snackbar>
        </>
    );
}
