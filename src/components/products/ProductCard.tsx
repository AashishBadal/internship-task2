'use client';

import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Chip, Box, CardActionArea } from '@mui/material';
import { Product } from '@/types';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { showNotification } from '@/store/slices/uiSlice';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

interface ProductCardProps {
    product: Product;
}

/**
 * ProductCard Component
 * Compact, uniform-sized product cards
 * All cards have identical dimensions
 */
const ProductCard: React.FC<ProductCardProps> = React.memo(({ product }) => {
    const dispatch = useAppDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart(product));
        dispatch(
            showNotification({
                message: `${product.name} added to cart!`,
                severity: 'success',
            })
        );
    };

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 1.5,
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                border: '1px solid',
                borderColor: 'divider',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: (theme) =>
                        theme.palette.mode === 'dark'
                            ? '0 8px 24px rgba(0,0,0,0.4)'
                            : '0 8px 24px rgba(0,0,0,0.12)',
                    borderColor: 'primary.main',
                    '& .product-image': {
                        transform: 'scale(1.05)',
                    },
                },
            }}
        >
            {/* Image Section - Smaller */}
            <CardActionArea>
                <Box
                    sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        bgcolor: 'grey.100',
                    }}
                >
                    <CardMedia
                        component="div"
                        className="product-image"
                        sx={{
                            pt: '75%', // Reduced from 100% to make smaller
                            background: (theme) =>
                                `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.secondary.light} 100%)`,
                            transition: 'transform 0.3s ease',
                            position: 'relative',
                        }}
                    >
                        {/* Product placeholder icon - smaller */}
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                fontSize: '2.5rem',
                                color: 'white',
                                opacity: 0.7,
                            }}
                        >
                            📦
                        </Box>
                    </CardMedia>

                    {/* Overlay badges - smaller */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            right: 8,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                        }}
                    >
                        <Chip
                            icon={<LocalOfferIcon sx={{ fontSize: '0.9rem' }} />}
                            label={product.category}
                            size="small"
                            sx={{
                                bgcolor: 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(10px)',
                                fontWeight: 600,
                                textTransform: 'capitalize',
                                fontSize: '0.7rem',
                                height: '20px',
                            }}
                        />
                        {!product.inStock && (
                            <Chip
                                label="Out of Stock"
                                color="error"
                                size="small"
                                sx={{
                                    bgcolor: 'rgba(211, 47, 47, 0.95)',
                                    color: 'white',
                                    fontWeight: 600,
                                    fontSize: '0.7rem',
                                    height: '20px',
                                }}
                            />
                        )}
                    </Box>

                    {/* Rating badge - smaller */}
                    <Box
                        sx={{
                            position: 'absolute',
                            bottom: 8,
                            right: 8,
                            bgcolor: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(10px)',
                            borderRadius: 1,
                            px: 1,
                            py: 0.25,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.3,
                        }}
                    >
                        <Typography variant="caption" fontWeight={700} color="text.primary" sx={{ fontSize: '0.7rem' }}>
                            {product.rating.toFixed(1)}
                        </Typography>
                        <Typography variant="caption" color="warning.main" sx={{ fontSize: '0.7rem' }}>
                            ★
                        </Typography>
                    </Box>
                </Box>
            </CardActionArea>

            {/* Content Section - Compact */}
            <CardContent
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    p: 1.5,
                    height: '160px', // Reduced from 240px
                }}
            >
                {/* Product Name - Fixed 2 lines, smaller text */}
                <Typography
                    variant="body1"
                    component="h2"
                    sx={{
                        fontWeight: 600,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        height: '2.8em',
                        mb: 0.75,
                        lineHeight: 1.4,
                        fontSize: '0.9rem',
                    }}
                >
                    {product.name}
                </Typography>

                {/* Description - Fixed 1 line only */}
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        height: '1.4em',
                        lineHeight: 1.4,
                        mb: 1,
                        fontSize: '0.75rem',
                    }}
                >
                    {product.description}
                </Typography>

                {/* Spacer */}
                <Box sx={{ flexGrow: 1 }} />

                {/* Price Section - Smaller */}
                <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 1 }}>
                    <Typography
                        variant="h5"
                        color="primary"
                        fontWeight={700}
                    >
                        ${product.price.toFixed(0)}
                    </Typography>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ ml: 0.3 }}
                    >
                        .{(product.price % 1).toFixed(2).substring(2)}
                    </Typography>
                </Box>

                {/* Button Section - Compact */}
                <Button
                    variant="contained"
                    fullWidth
                    size="small"
                    startIcon={<AddShoppingCartIcon sx={{ fontSize: '1rem' }} />}
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    sx={{
                        borderRadius: 1,
                        py: 0.75,
                        fontWeight: 600,
                        textTransform: 'none',
                        fontSize: '0.8rem',
                        boxShadow: 1,
                        '&:hover': {
                            boxShadow: 2,
                        },
                    }}
                >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
            </CardContent>
        </Card>
    );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;
