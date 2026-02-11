'use client';

import React, { useState, useMemo } from 'react';
import { Box, Grid, Typography, CircularProgress, Fade } from '@mui/material';
import { useAppSelector } from '@/store/hooks';
import { selectFilteredProducts } from '@/store/slices/productsSlice';
import ProductCard from './ProductCard';
import { useDebounce } from '@/hooks';

/**
 * ProductList Component
 * Displays filtered and sorted products
 * Uses useDebounce for search optimization
 * Uses useMemo for sorting optimization
 */
const ProductList: React.FC = () => {
    const filteredProducts = useAppSelector(selectFilteredProducts);
    const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating'>('rating');

    // Memoized sorted products - only recalculates when filtered products or sort order changes
    const sortedProducts = useMemo(() => {
        const products = [...filteredProducts];

        switch (sortBy) {
            case 'price-asc':
                return products.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return products.sort((a, b) => b.price - a.price);
            case 'rating':
                return products.sort((a, b) => b.rating - a.rating);
            default:
                return products;
        }
    }, [filteredProducts, sortBy]);

    if (!filteredProducts) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (sortedProducts.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h4" color="text.secondary" sx={{ mb: 2, fontSize: '4rem' }}>
                    🔍
                </Typography>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                    No products found
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Try adjusting your filters or search criteria
                </Typography>
            </Box>
        );
    }

    return (
        <Box>
            <Box
                sx={{
                    mb: 4,
                    pb: 2,
                    borderBottom: '2px solid',
                    borderColor: 'divider',
                }}
            >
                <Typography variant="h5" fontWeight={700}>
                    {sortedProducts.length} {sortedProducts.length === 1 ? 'Product' : 'Products'} Found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    Discover amazing products at great prices
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {sortedProducts.map((product, index) => (
                    <Grid
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}
                        key={product.id}
                        sx={{ display: 'flex' }}
                    >
                        <Fade in={true} timeout={300 + index * 50} style={{ width: '100%', display: 'flex' }}>
                            <Box sx={{ width: '100%', display: 'flex' }}>
                                <ProductCard product={product} />
                            </Box>
                        </Fade>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default ProductList;
