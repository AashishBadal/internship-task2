'use client';

import React, { useCallback } from 'react';
import {
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    IconButton,
    Box,
    Typography,
    TextField,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { CartItem as CartItemType } from '@/types';
import { useAppDispatch } from '@/store/hooks';
import { removeFromCart, updateQuantity } from '@/store/slices/cartSlice';

interface CartItemProps {
    item: CartItemType;
}

/**
 * CartItem Component
 * Individual cart item with quantity controls
 * Uses useCallback for optimized handlers
 */
const CartItemComponent: React.FC<CartItemProps> = ({ item }) => {
    const dispatch = useAppDispatch();

    const handleRemove = useCallback(() => {
        dispatch(removeFromCart(item.product.id));
    }, [dispatch, item.product.id]);

    const handleIncrement = useCallback(() => {
        dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }));
    }, [dispatch, item.product.id, item.quantity]);

    const handleDecrement = useCallback(() => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }));
        }
    }, [dispatch, item.product.id, item.quantity]);

    const subtotal = item.product.price * item.quantity;

    return (
        <ListItem
            sx={{
                py: 2,
                alignItems: 'flex-start',
            }}
        >
            <ListItemAvatar>
                <Avatar
                    variant="rounded"
                    sx={{ width: 64, height: 64, bgcolor: 'grey.200' }}
                />
            </ListItemAvatar>

            <ListItemText
                primary={
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {item.product.name}
                    </Typography>
                }
                secondary={
                    <Box sx={{ mt: 1 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                            ${item.product.price.toFixed(2)} each
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                            <IconButton
                                size="small"
                                onClick={handleDecrement}
                                disabled={item.quantity <= 1}
                            >
                                <RemoveIcon fontSize="small" />
                            </IconButton>

                            <TextField
                                value={item.quantity}
                                size="small"
                                sx={{ width: 60 }}
                                inputProps={{
                                    style: { textAlign: 'center' },
                                    readOnly: true,
                                }}
                            />

                            <IconButton size="small" onClick={handleIncrement}>
                                <AddIcon fontSize="small" />
                            </IconButton>

                            <Typography variant="body2" sx={{ ml: 1, fontWeight: 500 }}>
                                ${subtotal.toFixed(2)}
                            </Typography>
                        </Box>
                    </Box>
                }
            />

            <IconButton
                edge="end"
                onClick={handleRemove}
                sx={{ mt: 1 }}
                color="error"
            >
                <DeleteIcon />
            </IconButton>
        </ListItem>
    );
};

export default CartItemComponent;
