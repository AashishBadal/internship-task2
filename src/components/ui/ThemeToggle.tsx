'use client';

import React, { useEffect } from 'react';
import { IconButton, Tooltip } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleTheme } from '@/store/slices/uiSlice';

/**
 * ThemeToggle Component
 * Toggles between light and dark mode
 * Persists theme preference to localStorage
 */
const ThemeToggle: React.FC = () => {
    const dispatch = useAppDispatch();
    const theme = useAppSelector((state) => state.ui.theme);

    // Persist theme to localStorage whenever it changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('theme', theme);
        }
    }, [theme]);

    const handleToggle = () => {
        dispatch(toggleTheme());
    };

    return (
        <Tooltip title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={handleToggle} color="inherit">
                {theme === 'light' ? <Brightness4Icon /> : <Brightness7Icon />}
            </IconButton>
        </Tooltip>
    );
};

export default ThemeToggle;
