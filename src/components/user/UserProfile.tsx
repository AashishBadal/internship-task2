'use client';

import React, { useReducer } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Avatar,
    Grid,
    Alert,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { updateProfile, loginSuccess } from '@/store/slices/userSlice';
import { useLocalStorage } from '@/hooks';
import PersonIcon from '@mui/icons-material/Person';

// useReducer example for complex local form state
interface FormState {
    name: string;
    email: string;
    bio: string;
    errors: Record<string, string>;
}

type FormAction =
    | { type: 'SET_FIELD'; field: keyof FormState; value: string }
    | { type: 'SET_ERROR'; field: string; error: string }
    | { type: 'CLEAR_ERRORS' }
    | { type: 'RESET'; payload: FormState };

const formReducer = (state: FormState, action: FormAction): FormState => {
    switch (action.type) {
        case 'SET_FIELD':
            return { ...state, [action.field]: action.value };
        case 'SET_ERROR':
            return {
                ...state,
                errors: { ...state.errors, [action.field]: action.error },
            };
        case 'CLEAR_ERRORS':
            return { ...state, errors: {} };
        case 'RESET':
            return action.payload;
        default:
            return state;
    }
};

/**
 * UserProfile Component
 * Demonstrates useReducer for complex form state
 * Uses useLocalStorage for profile persistence
 */
const UserProfile: React.FC = () => {
    const dispatch = useAppDispatch();
    const currentUser = useAppSelector((state) => state.user.currentUser);

    // Local storage for profile persistence
    const [savedProfile, setSavedProfile] = useLocalStorage('userProfile', {
        name: '',
        email: '',
        bio: '',
    });

    // useReducer for complex form state management
    const [formState, formDispatch] = useReducer(formReducer, {
        name: currentUser?.name || savedProfile.name || '',
        email: currentUser?.email || savedProfile.email || '',
        bio: savedProfile.bio || '',
        errors: {},
    });

    const [saveSuccess, setSaveSuccess] = React.useState(false);

    const validateForm = (): boolean => {
        formDispatch({ type: 'CLEAR_ERRORS' });
        let isValid = true;

        if (!formState.name.trim()) {
            formDispatch({ type: 'SET_ERROR', field: 'name', error: 'Name is required' });
            isValid = false;
        }

        if (!formState.email.trim()) {
            formDispatch({ type: 'SET_ERROR', field: 'email', error: 'Email is required' });
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
            formDispatch({ type: 'SET_ERROR', field: 'email', error: 'Invalid email format' });
            isValid = false;
        }

        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        // Save to localStorage
        setSavedProfile({
            name: formState.name,
            email: formState.email,
            bio: formState.bio,
        });

        // Update Redux state
        if (currentUser) {
            dispatch(
                updateProfile({
                    name: formState.name,
                    email: formState.email,
                })
            );
        } else {
            // Create user if not logged in
            dispatch(
                loginSuccess({
                    id: '1',
                    name: formState.name,
                    email: formState.email,
                    isAuthenticated: true,
                })
            );
        }

        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
    };

    return (
        <Paper sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                <Avatar sx={{ width: 80, height: 80, mr: 2, bgcolor: 'primary.main' }}>
                    <PersonIcon sx={{ fontSize: 48 }} />
                </Avatar>
                <Box>
                    <Typography variant="h5">User Profile</Typography>
                    <Typography variant="body2" color="text.secondary">
                        Demonstrating useReducer and useLocalStorage
                    </Typography>
                </Box>
            </Box>

            {saveSuccess && (
                <Alert severity="success" sx={{ mb: 3 }}>
                    Profile saved successfully!
                </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            label="Name"
                            value={formState.name}
                            onChange={(e) =>
                                formDispatch({ type: 'SET_FIELD', field: 'name', value: e.target.value })
                            }
                            error={!!formState.errors.name}
                            helperText={formState.errors.name}
                        />
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            label="Email"
                            type="email"
                            value={formState.email}
                            onChange={(e) =>
                                formDispatch({ type: 'SET_FIELD', field: 'email', value: e.target.value })
                            }
                            error={!!formState.errors.email}
                            helperText={formState.errors.email}
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField
                            fullWidth
                            label="Bio"
                            multiline
                            rows={4}
                            value={formState.bio}
                            onChange={(e) =>
                                formDispatch({ type: 'SET_FIELD', field: 'bio', value: e.target.value })
                            }
                            placeholder="Tell us about yourself..."
                        />
                    </Grid>
                    <Grid item xs={12}>
                        <Button type="submit" variant="contained" size="large">
                            Save Profile
                        </Button>
                    </Grid>
                </Grid>
            </Box>
        </Paper>
    );
};

export default UserProfile;
