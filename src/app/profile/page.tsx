'use client';

import { Container, Box, Typography, Button } from '@mui/material';
import Header from '@/components/layout/Header';
import UserProfile from '@/components/user/UserProfile';
import ShoppingCart from '@/components/cart/ShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from 'next/navigation';

/**
 * Profile Page
 * Demonstrates useReducer and useLocalStorage hooks
 */
export default function ProfilePage() {
    const router = useRouter();

    return (
        <>
            <Header />

            <Container maxWidth="md" sx={{ py: 4 }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => router.push('/')}
                    sx={{ mb: 3 }}
                >
                    Back to Shop
                </Button>

                <Box sx={{ mb: 4 }}>
                    <Typography variant="h4" gutterBottom>
                        Profile Settings
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        This page demonstrates useReducer for complex form state and useLocalStorage for persistence.
                    </Typography>
                </Box>

                <UserProfile />
            </Container>

            <ShoppingCart />
        </>
    );
}
