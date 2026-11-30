'use client';

import React from 'react';
import { Grid, Typography, CircularProgress, Box } from '@mui/material';
import { StickerCard } from './StickerCard';

type Sticker = {
  id: string;
  albumId: string;
  number: number;
  name: string;
  imageUrl?: string;
  rarity: 'common' | 'rare' | 'legendary';
};

type StickerStatus = 'have' | 'need' | 'duplicate';

interface Props {
  stickers: Sticker[];
  statuses: Record<string, StickerStatus>;
  onStatusChange: (stickerId: string, status: StickerStatus) => void;
  loading?: boolean;
}

export const StickerGrid: React.FC<Props> = ({
  stickers,
  statuses,
  onStatusChange,
  loading = false,
}) => {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (stickers.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No stickers found for this album
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3}>
      {stickers.map(sticker => (
        <Grid item key={sticker.id} xs={12} sm={6} md={4} lg={3} xl={2}>
          <StickerCard
            sticker={sticker}
            status={statuses[sticker.id] || 'need'}
            onStatusChange={onStatusChange}
          />
        </Grid>
      ))}
    </Grid>
  );
};
