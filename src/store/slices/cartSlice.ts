import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { CartItem, Product } from '@/types';
import { RootState } from '../store';

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.items.find(
                (item) => item.product.id === action.payload.id
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ product: action.payload, quantity: 1 });
            }
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) => item.product.id !== action.payload
            );
        },
        updateQuantity: (
            state,
            action: PayloadAction<{ productId: string; quantity: number }>
        ) => {
            const item = state.items.find(
                (item) => item.product.id === action.payload.productId
            );
            if (item) {
                item.quantity = Math.max(1, action.payload.quantity);
            }
        },
        clearCart: (state) => {
            state.items = [];
        },
        loadCartFromStorage: (state, action: PayloadAction<CartItem[]>) => {
            state.items = action.payload;
        },
    },
});

// Selectors
export const selectCartItems = (state: RootState) => state.cart.items;

// Memoized selector for cart total
export const selectCartTotal = createSelector([selectCartItems], (items) => {
    return items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
});

// Memoized selector for cart item count
export const selectCartItemCount = createSelector([selectCartItems], (items) => {
    return items.reduce((count, item) => count + item.quantity, 0);
});

export const {
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    loadCartFromStorage,
} = cartSlice.actions;

export default cartSlice.reducer;
