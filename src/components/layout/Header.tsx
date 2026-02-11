'use client';

import React from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Badge,
    Box,
    Container,
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectCartItemCount } from '@/store/slices/cartSlice';
import { setCartOpen } from '@/store/slices/uiSlice';
import ThemeToggle from '../ui/ThemeToggle';

/**
 * Header Component
 * Application header with cart badge and theme toggle
 * Uses Redux selectors to avoid prop drilling
 */
const Header: React.FC = () => {
    const dispatch = useAppDispatch();
    const cartItemCount = useAppSelector(selectCartItemCount);

    const handleCartClick = () => {
        dispatch(setCartOpen(true));
    };

    return (
        <AppBar position="sticky">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <Typography
                        variant="h6"
                        component="div"
                        sx={{
                            flexGrow: 1,
                            fontWeight: 700,
                            background: 'linear-gradient(45deg, #FFF 30%, #90CAF9 90%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        Hooks & State Demo
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                        <ThemeToggle />

                        <Link href="/profile" passHref style={{ color: 'inherit' }}>
                            <IconButton color="inherit" aria-label="user profile">
                                <AccountCircleIcon />
                            </IconButton>
                        </Link>

                        <IconButton color="inherit" onClick={handleCartClick} aria-label="shopping cart">
                            <Badge badgeContent={cartItemCount} color="error">
                                <ShoppingCartIcon />
                            </Badge>
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Header;
