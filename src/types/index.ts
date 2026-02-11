// Core type definitions for the application

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    image: string;
    inStock: boolean;
    rating: number;
}

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    isAuthenticated: boolean;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Filters {
    category: string;
    minPrice: number;
    maxPrice: number;
    searchQuery: string;
    inStockOnly: boolean;
}

export type ThemeMode = 'light' | 'dark';

export interface UIState {
    theme: ThemeMode;
    sidebarOpen: boolean;
    notification: {
        message: string;
        severity: 'success' | 'error' | 'info' | 'warning';
    } | null;
}
