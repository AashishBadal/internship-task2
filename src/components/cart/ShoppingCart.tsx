'use client';

import React, { useCallback, useEffect } from 'react';
import {
    Drawer,
    Box,
    Typography,
    IconButton,
    List,
    ListItem,
    Button,
    Divider,
    Badge,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectCartItems, selectCartTotal, selectCartItemCount } from '@/store/slices/cartSlice';
import { setCartOpen } from '@/store/slices/uiSlice';
import CartItem from './CartItem';

/**
 * ShoppingCart Component
 * Displays cart items with total calculation
 * Uses useCallback for optimized event handlers
 * Syncs cart to localStorage
 */
const ShoppingCart: React.FC = () => {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector(selectCartItems);
    const cartTotal = useAppSelector(selectCartTotal);
    const cartItemCount = useAppSelector(selectCartItemCount);
    const isOpen = useAppSelector((state) => state.ui.cartOpen);

    // Memoized close handler
    const handleClose = useCallback(() => {
        dispatch(setCartOpen(false));
    }, [dispatch]);

    // Persist cart to localStorage whenever it changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('cart', JSON.stringify(cartItems));
        }
    }, [cartItems]);

    return (
        <Drawer
            anchor="right"
            open={isOpen}
            onClose={handleClose}
            PaperProps={{
                sx: { width: { xs: '100%', sm: 400 } },
            }}
        >
            <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Badge badgeContent={cartItemCount} color="primary" sx={{ mr: 2 }}>
                        <ShoppingCartIcon />
                    </Badge>
                    <Typography variant="h6">Shopping Cart</Typography>
                </Box>
                <IconButton onClick={handleClose}>
                    <CloseIcon />
                </IconButton>
            </Box>

            <Divider />

            {cartItems.length === 0 ? (
                <Box sx={{ p: 4, textAlign: 'center' }}>
                    <ShoppingCartIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">
                        Your cart is empty
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        Add some products to get started!
                    </Typography>
                </Box>
            ) : (
                <>
                    <List sx={{ flexGrow: 1, overflow: 'auto' }}>
                        {cartItems.map((item, index) => (
                            <React.Fragment key={item.product.id}>
                                <CartItem item={item} />
                                {index < cartItems.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>

                    <Box sx={{ p: 2 }}>
                        <Divider sx={{ mb: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                            <Typography variant="h6">Total:</Typography>
                            <Typography variant="h6" color="primary">
                                ${cartTotal.toFixed(2)}
                            </Typography>
                        </Box>
                        <Button variant="contained" fullWidth size="large">
                            Checkout
                        </Button>
                    </Box>
                </>
            )}
        </Drawer>
    );
};

export default ShoppingCart;
