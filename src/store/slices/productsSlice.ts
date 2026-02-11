import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { Product, Filters } from '@/types';
import { RootState } from '../store';

interface ProductsState {
    items: Product[];
    filters: Filters;
    loading: boolean;
}

const initialState: ProductsState = {
    items: [],
    filters: {
        category: 'all',
        minPrice: 0,
        maxPrice: 1000,
        searchQuery: '',
        inStockOnly: false,
    },
    loading: false,
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setProducts: (state, action: PayloadAction<Product[]>) => {
            state.items = action.payload;
        },
        setCategory: (state, action: PayloadAction<string>) => {
            state.filters.category = action.payload;
        },
        setPriceRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
            state.filters.minPrice = action.payload.min;
            state.filters.maxPrice = action.payload.max;
        },
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.filters.searchQuery = action.payload;
        },
        toggleInStockOnly: (state) => {
            state.filters.inStockOnly = !state.filters.inStockOnly;
        },
        resetFilters: (state) => {
            state.filters = initialState.filters;
        },
    },
});

// Memoized selectors for performance optimization
export const selectProducts = (state: RootState) => state.products.items;
export const selectFilters = (state: RootState) => state.products.filters;

// Memoized filtered products selector - only recalculates when products or filters change
export const selectFilteredProducts = createSelector(
    [selectProducts, selectFilters],
    (products, filters) => {
        return products.filter((product) => {
            // Category filter
            if (filters.category !== 'all' && product.category !== filters.category) {
                return false;
            }

            // Price range filter
            if (product.price < filters.minPrice || product.price > filters.maxPrice) {
                return false;
            }

            // Search query filter
            if (filters.searchQuery) {
                const query = filters.searchQuery.toLowerCase();
                const matchesName = product.name.toLowerCase().includes(query);
                const matchesDescription = product.description.toLowerCase().includes(query);
                if (!matchesName && !matchesDescription) {
                    return false;
                }
            }

            // In stock filter
            if (filters.inStockOnly && !product.inStock) {
                return false;
            }

            return true;
        });
    }
);

// Get unique categories from products
export const selectCategories = createSelector([selectProducts], (products) => {
    const categories = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(categories)];
});

export const {
    setProducts,
    setCategory,
    setPriceRange,
    setSearchQuery,
    toggleInStockOnly,
    resetFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
