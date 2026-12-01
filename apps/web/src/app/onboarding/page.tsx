'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Select,
  MenuItem,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { addStickerToUserCollection } from '@/services/api';

interface OnboardingState {
  stickerNumber: number;
  stickerName: string;
  rarity: 'common' | 'rare' | 'legendary';
  showError: boolean;
  errorMessage: string;
  isSubmitting: boolean;
}

const rarityOptions = [
  { value: 'common' as const, label: 'Common' },
  { value: 'rare' as const, label: 'Rare' },
  { value: 'legendary' as const, label: 'Legendary' },
];

export default function OnboardingPage() {
  const [state, setState] = useState<OnboardingState>({
    stickerNumber: 1,
    stickerName: '',
    rarity: 'common',
    showError: false,
    errorMessage: '',
    isSubmitting: false,
  });
  const { user } = useAuth();
  const router = useRouter();

  // Check if onboarding should be shown (new user with no collection items)
  useEffect(() => {
    if (!user) return;

    // Fetch user's collection to check if this is their first sticker
    // We'll check if collection is empty after login
  }, [user]);

  const handleChange = useCallback((field: keyof OnboardingState, value: any) => {
    setState(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();

      if (!state.stickerName.trim()) {
        setState({ ...state, showError: true, errorMessage: 'Sticker name is required' });
        return;
      }

      setState({ ...state, isSubmitting: true, showError: false });

      try {
        await addStickerToUserCollection(
          user!.id,
          state.stickerNumber,
          state.stickerName,
          state.rarity
        );

        // Onboarding complete - redirect to dashboard
        router.push('/dashboard');
      } catch (error: any) {
        setState({
          ...state,
          showError: true,
          errorMessage: error.response?.data?.message || 'Failed to add sticker',
          isSubmitting: false,
        });
      }
    },
    [state, user, router]
  );

  // If user already has stickers in collection, skip onboarding
  useEffect(() => {
    if (!user) return;
    // In a real app, we'd check the user's collection size
    // For now, we'll always show onboarding for new users
  }, [user]);

  return (
    <Container maxWidth="sm" sx={{ mt: 4, p: 4 }}>
      <Box sx={{ pt: 2 }}>
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
          Welcome to Album Facilito!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Let&apos;s add your first sticker to your album
        </Typography>

        {state.showError && (
          <Dialog
            open={state.showError}
            onClose={() => setState(prev => ({ ...prev, showError: false }))}
          >
            <DialogTitle>Error</DialogTitle>
            <DialogContent>
              <DialogContentText>{state.errorMessage}</DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button
                variant="outlined"
                onClick={() => setState(prev => ({ ...prev, showError: false }))}
              >
                OK
              </Button>
            </DialogActions>
          </Dialog>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
          <TextField
            label="Sticker Number"
            type="number"
            fullWidth
            value={state.stickerNumber}
            onChange={event => handleChange('stickerNumber', Number(event.target.value))}
            margin="normal"
            required
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Sticker Name"
            fullWidth
            value={state.stickerName}
            onChange={event => handleChange('stickerName', event.target.value)}
            margin="normal"
            required
            variant="outlined"
          />
          <Select
            label="Rarity"
            fullWidth
            value={state.rarity}
            onChange={event =>
              handleChange('rarity', event.target.value as 'common' | 'rare' | 'legendary')
            }
            id="rarity-select"
          >
            {rarityOptions.map(option => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={state.isSubmitting}
            sx={{ mt: 2 }}
          >
            {state.isSubmitting ? 'Adding...' : 'Add to Album'}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          <Button
            variant="text"
            disabled={!state.stickerName.trim()}
            onClick={() => router.push('/dashboard')}
          >
            Skip onboarding
          </Button>
        </Typography>
      </Box>
    </Container>
  );
}
