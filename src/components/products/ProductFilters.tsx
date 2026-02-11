'use client';

import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Slider,
    FormControlLabel,
    Checkbox,
    Button,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
    setCategory,
    setPriceRange,
    setSearchQuery,
    toggleInStockOnly,
    resetFilters,
    selectFilters,
    selectCategories,
} from '@/store/slices/productsSlice';
import { useDebounce } from '@/hooks';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

/**
 * ProductFilters Component
 * Provides filtering controls for products
 * Uses useDebounce for search input optimization
 */
const ProductFilters: React.FC = () => {
    const dispatch = useAppDispatch();
    const filters = useAppSelector(selectFilters);
    const categories = useAppSelector(selectCategories);

    // Local state for search input (to be debounced)
    const [searchInput, setSearchInput] = useState(filters.searchQuery);

    // Debounce search query - only updates Redux after user stops typing
    const debouncedSearch = useDebounce(searchInput, 300);

    // Update Redux when debounced value changes
    React.useEffect(() => {
        dispatch(setSearchQuery(debouncedSearch));
    }, [debouncedSearch, dispatch]);

    const handlePriceChange = (_event: Event, newValue: number | number[]) => {
        const [min, max] = newValue as number[];
        dispatch(setPriceRange({ min, max }));
    };

    return (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <FilterListIcon sx={{ mr: 1 }} />
                <Typography variant="h6">Filters</Typography>
            </Box>

            {/* Search */}
            <TextField
                fullWidth
                label="Search Products"
                variant="outlined"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                sx={{ mb: 3 }}
                InputProps={{
                    startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
                placeholder="Search by name or description..."
            />

            {/* Category Filter */}
            <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Category</InputLabel>
                <Select
                    value={filters.category}
                    label="Category"
                    onChange={(e) => dispatch(setCategory(e.target.value))}
                >
                    {categories.map((category) => (
                        <MenuItem key={category} value={category}>
                            {category === 'all' ? 'All Categories' : category}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            {/* Price Range Filter */}
            <Box sx={{ mb: 3 }}>
                <Typography gutterBottom>
                    Price Range: ${filters.minPrice} - ${filters.maxPrice}
                </Typography>
                <Slider
                    value={[filters.minPrice, filters.maxPrice]}
                    onChange={handlePriceChange}
                    valueLabelDisplay="auto"
                    min={0}
                    max={1000}
                    sx={{ mt: 2 }}
                />
            </Box>

            {/* In Stock Only */}
            <FormControlLabel
                control={
                    <Checkbox
                        checked={filters.inStockOnly}
                        onChange={() => dispatch(toggleInStockOnly())}
                    />
                }
                label="In Stock Only"
                sx={{ mb: 2 }}
            />

            {/* Reset Filters */}
            <Button
                fullWidth
                variant="outlined"
                onClick={() => {
                    dispatch(resetFilters());
                    setSearchInput('');
                }}
            >
                Reset Filters
            </Button>
        </Paper>
    );
};

export default ProductFilters;
