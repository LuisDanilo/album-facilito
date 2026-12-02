'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Skeleton,
  Typography,
} from '@mui/material';
import { getTopStickers, TopSticker } from '@/services/api';

interface RarityStyle {
  borderColor: string;
  chipColor: 'default' | 'info' | 'warning';
  label: string;
}

const rarityStyles: Record<TopSticker['rarity'], RarityStyle> = {
  common: { borderColor: 'grey.500', chipColor: 'default', label: 'Common' },
  rare: { borderColor: '#9c27b0', chipColor: 'info', label: 'Rare' },
  legendary: { borderColor: 'warning.main', chipColor: 'warning', label: 'Legendary' },
};

function StickerCard({ sticker }: { sticker: TopSticker }) {
  const rarity = rarityStyles[sticker.rarity] ?? rarityStyles.common;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        border: 2,
        borderColor: rarity.borderColor,
      }}
    >
      {sticker.imageUrl ? (
        <CardMedia
          component="img"
          image={sticker.imageUrl}
          alt={`Sticker #${sticker.number}: ${sticker.name}`}
          sx={{ height: 140, objectFit: 'cover' }}
        />
      ) : (
        <Box
          sx={{
            height: 140,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'action.hover',
          }}
          aria-hidden="true"
        >
          <Typography variant="h2" color="text.secondary">
            {sticker.number}
          </Typography>
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" component="h3" gutterBottom noWrap>
          #{sticker.number} {sticker.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Chip label={rarity.label} color={rarity.chipColor} size="small" />
          <Typography variant="caption" color="text.secondary">
            Collected {sticker.timesCollected}×
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

function TopStickersSkeleton() {
  return (
    <Grid container spacing={3} aria-busy="true" aria-label="Loading top stickers">
      {Array.from({ length: 4 }).map((_, index) => (
        <Grid item key={index} xs={6} md={3}>
          <Card sx={{ height: '100%' }} aria-hidden="true">
            <Skeleton variant="rectangular" height={140} />
            <CardContent>
              <Skeleton variant="text" height={28} />
              <Skeleton variant="text" width="60%" />
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export function TopStickersSection() {
  const [stickers, setStickers] = useState<TopSticker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await getTopStickers(5, 'week');
        if (!cancelled) {
          setStickers(data);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [retryToken]);

  const handleRetry = () => setRetryToken(token => token + 1);

  return (
    <Box component="section" sx={{ py: 4 }} aria-labelledby="top-stickers-heading">
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Box>
          <Typography id="top-stickers-heading" variant="h4" component="h2" gutterBottom>
            Top Stickers This Week
          </Typography>
          <Typography variant="body1" color="text.secondary">
            The most collected stickers by our community
          </Typography>
        </Box>
        <Button component={Link} href="/albums/stickers" variant="outlined">
          View all
        </Button>
      </Box>

      {loading && <TopStickersSkeleton />}

      {!loading && error && (
        <Box sx={{ textAlign: 'center', py: 4 }} role="alert">
          <Typography variant="body1" color="error" gutterBottom>
            Unable to load top stickers, try again
          </Typography>
          <Button variant="outlined" onClick={handleRetry}>
            Retry
          </Button>
        </Box>
      )}

      {!loading && !error && stickers.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body1" color="text.secondary">
            No top stickers yet
          </Typography>
        </Box>
      )}

      {!loading && !error && stickers.length > 0 && (
        <Grid container spacing={3}>
          {stickers.map(sticker => (
            <Grid item key={sticker.id} xs={6} md={3}>
              <StickerCard sticker={sticker} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
